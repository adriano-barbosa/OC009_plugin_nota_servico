/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../../../dao/cnabReturnFileDAO", "../../../lib/cnabUtilsLib", "../../../lib/cnabBankSlipLib", "../../../lib/datetimeLib", "../../../entity/transactionEntity", "../../../enum/transactionCustomTypesEnum", "../../../lib/cnabLogLib", "../../../translator/translator", "../../../const/translationKeys", "N/log", "../../../entity/fileProcessingRequestEntity", "../../../types/cnabReturnFileStatus", "../../../types/expenseReport", "../../../entrypoints/spa/constants", "../../../types/returnOccurrenceStatus", "../../../types/cnabDeliveryFile", "../../../lib/arrayLib", "../../../types/cnabStandard", "../../../entity/cnabReturnOccurrenceCodeEntity", "../../../types/cnabReturnOccurrenceCodeAction"], function (require, exports, tslib_1, cnabReturnFileDAO_1, cnabUtilsLib_1, cnabBankSlipLib_1, datetimeLib_1, transactionEntity_1, transactionCustomTypesEnum_1, cnabLogLib_1, translator_1, translationKeys_1, log, fileProcessingRequestEntity_1, cnabReturnFileStatus_1, expenseReport_1, constants_1, returnOccurrenceStatus_1, cnabDeliveryFile_1, arrayLib_1, cnabStandard_1, cnabReturnOccurrenceCodeEntity_1, cnabReturnOccurrenceCodeAction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Cnab240ReturnPluginTemplate = void 0;
    var Cnab240ReturnPluginTemplate = /** @class */ (function () {
        function Cnab240ReturnPluginTemplate() {
        }
        Cnab240ReturnPluginTemplate.prototype.beforeImportFailure = function (context) {
            (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(Number(context.sourceRecordId), cnabReturnFileStatus_1.CnabReturnFileStatusList.Failed);
        };
        Cnab240ReturnPluginTemplate.prototype.beforeImport = function (importFileRows) {
            if (importFileRows.length > 0) {
                (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(Number(importFileRows[0].recordId), cnabReturnFileStatus_1.CnabReturnFileStatusList.Processing);
            }
        };
        Cnab240ReturnPluginTemplate.prototype.processImportRow = function (parsedRow, importFileRow) {
            if (parsedRow) {
                var billingDocumentIdentification = parsedRow.billingDocumentIdentification.trim().split("-");
                var currentRowOccurrenceCodes = parsedRow.returnOccurrenceCode.trim();
                var importContext = {
                    transactionId: billingDocumentIdentification[0],
                    installmentNumber: billingDocumentIdentification[1],
                    amount: (0, cnabUtilsLib_1.formatAmount)(parsedRow.amount.trim()),
                    fineInterestAmount: parsedRow.fineInterestAmount ? (0, cnabUtilsLib_1.formatAmount)(parsedRow.fineInterestAmount.trim()) : null,
                    returnFileParameters: {
                        transactionId: Number(billingDocumentIdentification[0]),
                        installmentNumber: Number(billingDocumentIdentification[1]),
                        cnabReturnFileId: Number(importFileRow.recordId),
                        rowNumber: importFileRow.rowNumber,
                        occurrenceCode: null
                    },
                    paymentFileStatus: null,
                    returnOccurrenceStatus: null,
                    wasPaymentCreated: false,
                    parsedRow: parsedRow,
                    shouldCreateOccurrence: true,
                    occurrenceCodes: (0, arrayLib_1.removeDuplicates)((0, arrayLib_1.splitStringIntoChunks)(currentRowOccurrenceCodes, 2))
                };
                this.proccessOccurrenceCodes(importContext);
            }
        };
        Cnab240ReturnPluginTemplate.prototype.proccessOccurrenceCodes = function (importContext) {
            var _this = this;
            var bankReturnOccurrenceCodes = (0, cnabReturnOccurrenceCodeEntity_1.getCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId)(cnabStandard_1.CnabStandardValues.CNAB240, this.getBankExternalId());
            importContext.occurrenceCodes.forEach(function (currentRowOccurrenceCode, index) {
                importContext.shouldCreateOccurrence = true;
                var occurrenceCode = bankReturnOccurrenceCodes[currentRowOccurrenceCode];
                if (!occurrenceCode) {
                    occurrenceCode = {
                        id: null,
                        bankExternalId: _this.getBankExternalId(),
                        cnabStandard: cnabStandard_1.CnabStandardValues.CNAB240,
                        code: currentRowOccurrenceCode,
                        description: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_NOT_FOUND),
                        action: cnabReturnOccurrenceCodeAction_1.CNABReturnOccurrenceCodeActionsEnum.RejectPayment
                    };
                }
                importContext.returnFileParameters.occurrenceCode = occurrenceCode.code;
                importContext.returnFileParameters.occurrenceDetails = occurrenceCode.description;
                if (occurrenceCode.action == cnabReturnOccurrenceCodeAction_1.CNABReturnOccurrenceCodeActionsEnum.MakePayment && !importContext.wasPaymentCreated) {
                    _this.processPaymentCreation(importContext);
                }
                else if (occurrenceCode.action == cnabReturnOccurrenceCodeAction_1.CNABReturnOccurrenceCodeActionsEnum.RegisterPayment) {
                    importContext.paymentFileStatus = cnabDeliveryFile_1.PaymentFileStatusEnum.Registered;
                    importContext.returnOccurrenceStatus = returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered;
                }
                else if (occurrenceCode.action == cnabReturnOccurrenceCodeAction_1.CNABReturnOccurrenceCodeActionsEnum.RejectPayment) {
                    importContext.paymentFileStatus = cnabDeliveryFile_1.PaymentFileStatusEnum.Rejected;
                    importContext.returnOccurrenceStatus = returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Rejected;
                }
                if (importContext.shouldCreateOccurrence) {
                    if (index === 0) {
                        (0, cnabBankSlipLib_1.updateInstallmentPaymentFileStatus)(importContext.returnFileParameters.transactionId, importContext.returnFileParameters.installmentNumber, importContext.paymentFileStatus);
                    }
                    (0, cnabBankSlipLib_1.createReturnFileOccurrence)(tslib_1.__assign(tslib_1.__assign({}, importContext.returnFileParameters), { status: importContext.returnOccurrenceStatus }));
                }
            });
        };
        Cnab240ReturnPluginTemplate.prototype.processPaymentCreation = function (importContext) {
            importContext.paymentFileStatus = cnabDeliveryFile_1.PaymentFileStatusEnum.Paid;
            importContext.returnOccurrenceStatus = returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid;
            var date = (0, datetimeLib_1.parseDDMMYYYYToDate)(importContext.parsedRow.date.trim());
            var transactionRecordType = (0, transactionEntity_1.getTransactionRecordType)(Number(importContext.transactionId));
            if (transactionRecordType === expenseReport_1.ExpenseReportRecordType) {
                (0, cnabBankSlipLib_1.createEmployeePayment)(tslib_1.__assign(tslib_1.__assign({}, importContext.returnFileParameters), { paymentValue: importContext.amount, creditDate: date }));
                importContext.shouldCreateOccurrence = false;
                importContext.wasPaymentCreated = true;
            }
            else if (transactionRecordType === constants_1.VendorBillRecordType || transactionRecordType.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE) > -1) {
                (0, cnabBankSlipLib_1.createVendorPayment)(tslib_1.__assign(tslib_1.__assign({}, importContext.returnFileParameters), { fineInterestValue: importContext.fineInterestAmount, paymentValue: importContext.amount, paymentDate: date, creditDate: date }));
                importContext.shouldCreateOccurrence = false;
                importContext.wasPaymentCreated = true;
            }
        };
        Cnab240ReturnPluginTemplate.prototype.processImportRowFailure = function (importFileRow, errorMessage) {
            (0, cnabLogLib_1.createReturnFileLogRecord)({
                cnabFileId: Number(importFileRow.recordId),
                row: importFileRow.rowNumber,
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_ROW_IMPORT_FAIL_ERROR_MSG, [errorMessage])
            });
            log.error("ERROR ON processImportRow", "error: ".concat(errorMessage, "; row: ").concat(JSON.stringify(importFileRow)));
        };
        Cnab240ReturnPluginTemplate.prototype.afterImport = function (requestId) {
            var sourceRecordId = (0, fileProcessingRequestEntity_1.getSourceRecordIdByFileProcessingRequest)(Number(requestId));
            if (sourceRecordId) {
                (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(sourceRecordId, cnabReturnFileStatus_1.CnabReturnFileStatusList.Processed);
            }
        };
        Cnab240ReturnPluginTemplate.prototype.getBankExternalId = function () {
            return null;
        };
        return Cnab240ReturnPluginTemplate;
    }());
    exports.Cnab240ReturnPluginTemplate = Cnab240ReturnPluginTemplate;
});
