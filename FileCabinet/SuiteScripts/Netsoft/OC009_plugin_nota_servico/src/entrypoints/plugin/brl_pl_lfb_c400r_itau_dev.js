/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../dao/cnabReturnFileDAO", "../../entity/fileProcessingRequestEntity", "../../lib/cnabBankSlipLib", "../../lib/datetimeLib", "../../lib/cnabLogLib", "../../translator/translator", "../../const/translationKeys", "../../lib/cnabUtilsLib", "../../types/cnabDeliveryFile", "../../types/cnabReturnFileStatus", "../../types/returnOccurrenceStatus", "../../types/cnabStandard"], function (require, exports, tslib_1, log, cnabReturnFileDAO_1, fileProcessingRequestEntity_1, cnabBankSlipLib_1, datetimeLib_1, cnabLogLib_1, translator_1, translationKeys_1, cnabUtilsLib_1, cnabDeliveryFile_1, cnabReturnFileStatus_1, returnOccurrenceStatus_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.mapReturnFileStatusEnumToPaymentFileStatusEnum = exports.mapOccurrenceCodeToReturnFileStatusEnum = exports.afterImport = exports.processImportRowFailure = exports.processImportRow = exports.beforeImportFailure = exports.beforeImport = exports.OccurrenceCode = void 0;
    var OccurrenceCode;
    (function (OccurrenceCode) {
        OccurrenceCode["Confirmed"] = "02";
        OccurrenceCode["Rejected"] = "03";
        OccurrenceCode["DataChanged"] = "04";
        OccurrenceCode["Paid"] = "06";
        OccurrenceCode["WrittenOff"] = "09";
        OccurrenceCode["ChangeDueDate"] = "14";
    })(OccurrenceCode = exports.OccurrenceCode || (exports.OccurrenceCode = {}));
    function beforeImport(importFileRows) {
        if (importFileRows.length > 0) {
            (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(Number(importFileRows[0].recordId), cnabReturnFileStatus_1.CnabReturnFileStatusList.Processing);
        }
    }
    exports.beforeImport = beforeImport;
    function beforeImportFailure(context) {
        (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(Number(context.sourceRecordId), cnabReturnFileStatus_1.CnabReturnFileStatusList.Failed);
    }
    exports.beforeImportFailure = beforeImportFailure;
    function processImportRow(parsedRow, importFileRow) {
        if (parsedRow) {
            var billingDocumentIdentification = parsedRow.billingDocumentIdentification.trim().split("-");
            var transactionId = billingDocumentIdentification[0];
            var installmentNumber = billingDocumentIdentification[1];
            var amount = (0, cnabUtilsLib_1.formatAmount)(parsedRow.amount.trim());
            var fineValue = (0, cnabUtilsLib_1.formatAmount)(parsedRow.fineValue.trim());
            var occurrenceCode = parsedRow.returnOccurrenceCode.trim();
            var cnabReturnFileId = Number(importFileRow.recordId);
            var returnFileParameters = {
                transactionId: Number(transactionId),
                installmentNumber: Number(installmentNumber),
                occurrenceCode: occurrenceCode,
                occurrenceDetails: parsedRow.message.trim(),
                cnabReturnFileId: cnabReturnFileId,
                rowNumber: importFileRow.rowNumber
            };
            if (occurrenceCode == OccurrenceCode.Paid) {
                var creditDate = (0, datetimeLib_1.parseDDMMYYToDate)(parsedRow.creditDate.trim());
                var occurrenceDate = (0, datetimeLib_1.parseDDMMYYToDate)(parsedRow.occurrenceDate.trim());
                (0, cnabBankSlipLib_1.createCustomerPayment)(tslib_1.__assign(tslib_1.__assign({}, returnFileParameters), { paymentValue: amount, fineInterestValue: fineValue, paymentDate: occurrenceDate, creditDate: creditDate, cnabStandard: cnabStandard_1.CnabStandardValues.CNAB400 }));
            }
            else if (occurrenceCode === OccurrenceCode.Confirmed) {
                (0, cnabBankSlipLib_1.createReturnFileOccurrence)(tslib_1.__assign(tslib_1.__assign({}, returnFileParameters), { status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered }));
                (0, cnabBankSlipLib_1.updateInstallmentPaymentFileStatusToRegistered)(returnFileParameters.transactionId, returnFileParameters.installmentNumber, cnabReturnFileId);
            }
            else if (occurrenceCode === OccurrenceCode.ChangeDueDate || occurrenceCode === OccurrenceCode.DataChanged) {
                (0, cnabBankSlipLib_1.processChangeDueDateRequest)(parsedRow.dueDate.trim(), returnFileParameters);
            }
            else {
                var status_1 = (0, exports.mapOccurrenceCodeToReturnFileStatusEnum)(occurrenceCode);
                (0, cnabBankSlipLib_1.createReturnFileOccurrence)(tslib_1.__assign(tslib_1.__assign({}, returnFileParameters), { status: status_1 }));
                (0, cnabBankSlipLib_1.updateInstallmentPaymentFileStatus)(returnFileParameters.transactionId, returnFileParameters.installmentNumber, (0, exports.mapReturnFileStatusEnumToPaymentFileStatusEnum)(status_1));
            }
        }
    }
    exports.processImportRow = processImportRow;
    function processImportRowFailure(importFileRow, errorMessage) {
        (0, cnabLogLib_1.createReturnFileLogRecord)({
            cnabFileId: Number(importFileRow.recordId),
            row: importFileRow.rowNumber,
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_ROW_IMPORT_FAIL_ERROR_MSG, [errorMessage])
        });
        log.error("Itaú CNAB 400 Return - ERROR ON processImportRow", "error: ".concat(errorMessage, "; row: ").concat(JSON.stringify(importFileRow)));
    }
    exports.processImportRowFailure = processImportRowFailure;
    function afterImport(requestId) {
        var sourceRecordId = (0, fileProcessingRequestEntity_1.getSourceRecordIdByFileProcessingRequest)(Number(requestId));
        if (sourceRecordId) {
            (0, cnabReturnFileDAO_1.updateCnabReturnFileWithStatus)(sourceRecordId, cnabReturnFileStatus_1.CnabReturnFileStatusList.Processed);
        }
    }
    exports.afterImport = afterImport;
    var mapOccurrenceCodeToReturnFileStatusEnum = function (code) {
        switch (code) {
            case OccurrenceCode.Confirmed:
            case OccurrenceCode.ChangeDueDate:
                return returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered;
            case OccurrenceCode.Rejected:
                return returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Rejected;
            case OccurrenceCode.Paid:
                return returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid;
            case OccurrenceCode.WrittenOff:
                return returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.WrittenOff;
            default:
                return null;
        }
    };
    exports.mapOccurrenceCodeToReturnFileStatusEnum = mapOccurrenceCodeToReturnFileStatusEnum;
    var mapReturnFileStatusEnumToPaymentFileStatusEnum = function (status) {
        switch (status) {
            case returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered:
                return cnabDeliveryFile_1.PaymentFileStatusEnum.Registered;
            case returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Rejected:
                return cnabDeliveryFile_1.PaymentFileStatusEnum.Rejected;
            case returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid:
                return cnabDeliveryFile_1.PaymentFileStatusEnum.Paid;
            case returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.WrittenOff:
                return cnabDeliveryFile_1.PaymentFileStatusEnum.WrittenOff;
            default:
                return null;
        }
    };
    exports.mapReturnFileStatusEnumToPaymentFileStatusEnum = mapReturnFileStatusEnumToPaymentFileStatusEnum;
});
