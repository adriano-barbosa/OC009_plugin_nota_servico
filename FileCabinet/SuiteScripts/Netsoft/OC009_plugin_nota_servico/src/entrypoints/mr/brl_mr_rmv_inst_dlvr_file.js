/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * Fetches and processes pending CNAB delivery file requests
 *
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "N/log", "N/record", "../../const/constants", "../../const/translationKeys", "../../dao/cnabDeliveryFileDAO", "../../entity/paymentFileStatusEntity", "../../entity/cnabDeliveryFileEntity", "../../lib/cnabUtilsServerLib", "../../lib/arrayLib", "../../lib/cnabLogLib", "../../translator/translator", "../../entity/transactionEntity", "../../runtime/runtime", "../../types/transaction", "../../lib/roundingLib", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard", "../../types/installment", "../spa/constants"], function (require, exports, log, record, constants_1, translationKeys_1, cnabDeliveryFileDAO_1, paymentFileStatusEntity_1, cnabDeliveryFileEntity_1, cnabUtilsServerLib_1, arrayLib_1, cnabLogLib_1, translator_1, transactionEntity_1, runtime_1, transaction_1, roundingLib_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, cnabStandard_1, installment_1, constants_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transactionHasInstallments = exports.getCnabTermData = exports.updateInstallmentsListAndAmountInCnabFile = exports.writeDataToSummaryStage = exports.queueNextProcessing = exports.getProcessingCnabDeliveryFilesIds = exports.updateInstallmentFields = exports.summarize = exports.reduce = exports.map = exports.getInputData = void 0;
    var ContextKeysEnum;
    (function (ContextKeysEnum) {
        ContextKeysEnum["CNAB_DELIVERY_FILE_ID"] = "cnabFileId";
    })(ContextKeysEnum || (ContextKeysEnum = {}));
    var getInputData = function (_context) {
        var inputData = [];
        try {
            var removingInstallmentsCnabDeliveryFiles = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFilesByStatus)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile);
            log.debug("getInputData stage: pendingCnabDeliveryFiles", removingInstallmentsCnabDeliveryFiles);
            inputData = (0, arrayLib_1.convertArrayItemsToJsonString)(removingInstallmentsCnabDeliveryFiles);
        }
        catch (e) {
            log.error("Error on getInputData stage", JSON.stringify(e));
        }
        log.debug("Remaining governance at the end of getInputData stage", runtime_1.Runtime.getRemainingUsage());
        return inputData;
    };
    exports.getInputData = getInputData;
    var map = function (context) {
        var cnabDeliveryFile = JSON.parse(context.value);
        var is240Standard = cnabDeliveryFile.cnabStandard === cnabStandard_1.CnabStandardValues.CNAB240;
        if (is240Standard) {
            Object.keys(cnabDeliveryFile.removedInstallmentAndTransactionIds).forEach(function (transactionId) {
                cnabDeliveryFile.removedInstallmentAndTransactionIds[transactionId].forEach(function (installmentNumber) {
                    context.write("".concat(transactionId, "-").concat(installmentNumber), {
                        transaction: { id: transactionId },
                        cnabStandard: cnabDeliveryFile.cnabStandard,
                        cnabDeliveryFile: cnabDeliveryFile,
                        installment: { installmentNumber: installmentNumber }
                    });
                });
            });
        }
        log.debug("Remaining governance at the end of map stage", runtime_1.Runtime.getRemainingUsage());
    };
    exports.map = map;
    var reduce = function (context) {
        var _a, _b;
        var cnabFileDataSource = JSON.parse(context.values[0]);
        log.debug("reduce stage: cnabFileDataSource", cnabFileDataSource);
        try {
            (0, exports.writeDataToSummaryStage)(context, cnabFileDataSource);
            cnabFileDataSource.term = (0, exports.getCnabTermData)(Number(cnabFileDataSource.transaction.id));
            var removedInstallmentAmount = (0, exports.updateInstallmentFields)(cnabFileDataSource);
            (0, exports.updateInstallmentsListAndAmountInCnabFile)(cnabFileDataSource, removedInstallmentAmount);
            log.debug("Remaining governance at the end of reduce stage", runtime_1.Runtime.getRemainingUsage());
        }
        catch (e) {
            if (e.name == constants_1.Constants.RCRD_HAS_BEEN_CHANGED_ERROR) {
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: (_a = cnabFileDataSource.cnabDeliveryFile) === null || _a === void 0 ? void 0 : _a.id,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_RCRD_HAS_BEEN_CHANGED_ERROR_MSG),
                    installment: cnabFileDataSource.installment.installmentNumber,
                    invoice: cnabFileDataSource.transaction.id
                });
            }
            else {
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: (_b = cnabFileDataSource.cnabDeliveryFile) === null || _b === void 0 ? void 0 : _b.id,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_UNEXPECTED_ERROR_MSG, [e])
                });
            }
            log.error("Error on reduce stage", JSON.stringify(e));
        }
    };
    exports.reduce = reduce;
    var summarize = function (context) {
        var cnabFileIds = (0, exports.getProcessingCnabDeliveryFilesIds)(context.output);
        for (var _i = 0, cnabFileIds_1 = cnabFileIds; _i < cnabFileIds_1.length; _i++) {
            var cnabFileId = cnabFileIds_1[_i];
            (0, cnabDeliveryFileEntity_1.submitCnabDeliveryFields)(cnabFileId, [{ id: cnabDeliveryFile_1.CnabDeliveryFileFields.RemovedInstallmentAndTransactionIds, value: "" }]);
            (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(cnabFileId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain);
        }
        (0, exports.queueNextProcessing)();
    };
    exports.summarize = summarize;
    var updateInstallmentFields = function (cnabFileDataSource) {
        var removedInstallmentAmount = 0;
        for (var i = 0; i < constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS; i++) {
            try {
                log.debug("Update transaction ".concat(cnabFileDataSource.transaction.id, " installment ").concat(cnabFileDataSource.installment.installmentNumber, " fields attempt"), i + 1);
                var transactionRecordType = (0, transactionEntity_1.getTransactionRecordType)(cnabFileDataSource.transaction.id);
                if ((0, exports.transactionHasInstallments)(transactionRecordType, cnabFileDataSource.term)) {
                    var transaction = record.load({ type: transactionRecordType, id: cnabFileDataSource.transaction.id });
                    var installmentAmount = transaction.getSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.Amount,
                        line: cnabFileDataSource.installment.installmentNumber - 1
                    });
                    var installmentFineAmount = transaction.getSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.FineAmount,
                        line: cnabFileDataSource.installment.installmentNumber - 1
                    });
                    var installmentInterestAmount = transaction.getSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.InterestAmount,
                        line: cnabFileDataSource.installment.installmentNumber - 1
                    });
                    removedInstallmentAmount = (0, roundingLib_1.sum)(installmentAmount, installmentFineAmount, installmentInterestAmount);
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.CnabDeliveryFile,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: ""
                    });
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration).id
                    });
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.FineAmount,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: 0
                    });
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.InterestAmount,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: 0
                    });
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.Fine,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: 0
                    });
                    transaction.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.DailyInterest,
                        line: cnabFileDataSource.installment.installmentNumber - 1,
                        value: 0
                    });
                    transaction.save();
                    break;
                }
                else {
                    removedInstallmentAmount = (0, transactionEntity_1.getTransactionAmountRemaining)(cnabFileDataSource.transaction.id);
                    (0, transactionEntity_1.updateCnabPaymentFields)(cnabFileDataSource.transaction.id, [
                        {
                            id: transaction_1.TransactionCnabPaymentFields.PaymentFileStatus,
                            value: (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration).id
                        },
                        { id: transaction_1.TransactionCnabPaymentFields.DeliveryFile, value: "" }
                    ]);
                    break;
                }
            }
            catch (e) {
                if (shouldThrowError(i, e.name)) {
                    log.error("Error on updateInstallmentFields", JSON.stringify(e));
                    throw e;
                }
            }
        }
        return removedInstallmentAmount;
    };
    exports.updateInstallmentFields = updateInstallmentFields;
    function shouldThrowError(i, exceptionName) {
        return i + 1 === constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS || exceptionName !== constants_1.Constants.RCRD_HAS_BEEN_CHANGED_ERROR;
    }
    var getProcessingCnabDeliveryFilesIds = function (output) {
        var processingCnabDeliveryFilesIds = [];
        output.iterator().each(function (key, value) {
            if (key === ContextKeysEnum.CNAB_DELIVERY_FILE_ID) {
                if (processingCnabDeliveryFilesIds.indexOf(value) < 0) {
                    processingCnabDeliveryFilesIds.push(value);
                }
            }
            return true;
        });
        return processingCnabDeliveryFilesIds;
    };
    exports.getProcessingCnabDeliveryFilesIds = getProcessingCnabDeliveryFilesIds;
    var queueNextProcessing = function () {
        var pendingCnabDeliveryFiles = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFilesByStatus)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile);
        if (pendingCnabDeliveryFiles.length > 0) {
            log.audit("summarize", "number of requests for next run: " + pendingCnabDeliveryFiles.length);
            (0, cnabUtilsServerLib_1.queueCnabRemoveInstallmentsFromFileProcessing)();
        }
    };
    exports.queueNextProcessing = queueNextProcessing;
    var writeDataToSummaryStage = function (context, cnabFileDataSource) {
        if (cnabFileDataSource.cnabDeliveryFile) {
            var id = cnabFileDataSource.cnabDeliveryFile.id;
            context.write(ContextKeysEnum.CNAB_DELIVERY_FILE_ID, String(id));
        }
    };
    exports.writeDataToSummaryStage = writeDataToSummaryStage;
    var updateInstallmentsListAndAmountInCnabFile = function (cnabDataSource, removedInstallmentAmount) {
        var transactionId = cnabDataSource.transaction.id;
        var installmentNumber = cnabDataSource.installment.installmentNumber;
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(String(cnabDataSource.cnabDeliveryFile.id));
        var updatedTransactionAndInstallmentsList = cnabDeliveryFile.installmentAndTransactionIds;
        var installmentIndex = updatedTransactionAndInstallmentsList[transactionId].indexOf(installmentNumber);
        updatedTransactionAndInstallmentsList[transactionId].splice(installmentIndex, 1);
        if (updatedTransactionAndInstallmentsList[transactionId].length < 1) {
            delete updatedTransactionAndInstallmentsList[transactionId];
        }
        var remainingInstallmentAndTransactionIds = (0, cnabDeliveryFileDAO_1.stringifyInstallmentAndTransactionIds)(updatedTransactionAndInstallmentsList);
        (0, cnabDeliveryFileEntity_1.submitCnabDeliveryFields)(String(cnabDataSource.cnabDeliveryFile.id), [
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds,
                value: remainingInstallmentAndTransactionIds
            },
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount,
                value: (0, roundingLib_1.minus)(cnabDeliveryFile.totalAmount, removedInstallmentAmount)
            }
        ]);
    };
    exports.updateInstallmentsListAndAmountInCnabFile = updateInstallmentsListAndAmountInCnabFile;
    var getCnabTermData = function (transactionId) {
        return (0, transactionEntity_1.getTermByTransactionId)(transactionId);
    };
    exports.getCnabTermData = getCnabTermData;
    var transactionHasInstallments = function (transactionType, term) {
        return transactionType.toLowerCase() == transaction_1.InvoiceRecordType || (transactionType.toLowerCase() == constants_2.VendorBillRecordType && term.installment);
    };
    exports.transactionHasInstallments = transactionHasInstallments;
});
