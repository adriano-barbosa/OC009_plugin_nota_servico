/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/numberVoidingProcessDAO", "../dao/dao", "../enum/certifiedEDocumentStatusEnum", "../translator/translator", "../const/translationKeys", "../lib/datetimeLib", "../dao/numberVoidingRequestDAO", "../types/numberVoidingProcess"], function (require, exports, numberVoidingProcessDAO_1, dao_1, certifiedEDocumentStatusEnum_1, translator_1, translationKeys_1, datetimeLib_1, numberVoidingRequestDAO_1, numberVoidingProcess_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getNumberVoidingProcessCustomDataSourceFields = exports.updateNumberVoidingProcessStatus = exports.createNumberVoidingProcess = exports.getVoidedNumbers = exports.hasNumberVoidingProcess = void 0;
    function hasNumberVoidingProcess(requestId) {
        return (0, numberVoidingProcessDAO_1.queryHasNumberVoidingProcessByRequestId)(requestId);
    }
    exports.hasNumberVoidingProcess = hasNumberVoidingProcess;
    function getVoidedNumbers(options) {
        return (0, numberVoidingProcessDAO_1.queryVoidedNumbers)(options);
    }
    exports.getVoidedNumbers = getVoidedNumbers;
    function createNumberVoidingProcess(numberVoidingProcess) {
        var numberVoidingProcessWrapper = new dao_1.RecordWrapper(numberVoidingProcess_1.NumberVoidingProcessRecordType);
        var status = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionId)(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
        var fields = [
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, value: numberVoidingProcess.numberVoidingRequest },
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentNumber, value: String(numberVoidingProcess.eDocumentNumber) },
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.EDocumentSeries, value: numberVoidingProcess.eDocumentSeries },
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.Justification, value: numberVoidingProcess.justification },
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.Status, value: status },
            { id: numberVoidingProcess_1.NumberVoidingProcessFields.ReturnMessage, value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG) }
        ];
        if (numberVoidingProcess.transaction) {
            fields.push({ id: numberVoidingProcess_1.NumberVoidingProcessFields.Transaction, value: numberVoidingProcess.transaction });
        }
        numberVoidingProcessWrapper.create(fields, false, false);
        return numberVoidingProcessWrapper.recordObj.save();
    }
    exports.createNumberVoidingProcess = createNumberVoidingProcess;
    function updateNumberVoidingProcessStatus(context) {
        var setTransactionContext = {
            recordId: context.recordId,
            recordType: context.recordType,
            status: context.status,
            returnedInfo: {
                message: context.returnedInfo.message,
                ecsReturnRecordUrl: context.returnedInfo.ecsReturnRecordUrl,
                certificationDate: (0, datetimeLib_1.parseISODatetime)(context.returnedInfo.certificationDate)
            }
        };
        if (setTransactionContext.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided) {
            (0, numberVoidingProcessDAO_1.setVoidedNumberVoidingProcessStatusFields)(setTransactionContext);
            (0, numberVoidingProcessDAO_1.setTransactionEDocumentStatusToVoided)(context.recordId, context.returnedInfo.ecsReturnRecordUrl);
        }
        else {
            (0, numberVoidingProcessDAO_1.setDefaultNumberVoidingProcessFields)(setTransactionContext);
        }
        if (setTransactionContext.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided || setTransactionContext.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected) {
            (0, numberVoidingRequestDAO_1.setNumberVoidingRequestStatusAsCompleted)(context.recordId);
        }
    }
    exports.updateNumberVoidingProcessStatus = updateNumberVoidingProcessStatus;
    function getNumberVoidingProcessCustomDataSourceFields(numberVoidingProcessId) {
        return (0, numberVoidingProcessDAO_1.queryNumberVoidingProcessCustomDataSourceFields)(numberVoidingProcessId);
    }
    exports.getNumberVoidingProcessCustomDataSourceFields = getNumberVoidingProcessCustomDataSourceFields;
});
