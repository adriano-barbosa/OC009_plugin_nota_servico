/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "../dao/dao", "../lib/taskLib", "../const/translationKeys", "../translator/translator", "../dao/fineInterestCreationRequestDAO", "../enum/fineAndInterestRequestStatusEnum", "./fineInterestEntity", "../types/fineInterestCreationRequest"], function (require, exports, log, dao_1, taskLib_1, translationKeys_1, translator_1, fineInterestCreationRequestDAO_1, fineAndInterestRequestStatusEnum_1, fineInterestEntity_1, fineInterestCreationRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFineInterestBatchProcessingResults = exports.getPendingFineInterestCreationRequest = exports.createFineInterestCreationRequestRecord = exports.updateFailedPendingCreateRequest = exports.updateCompletedPendingRequest = exports.updateCreationRequestFields = exports.queueFineInterestBatchProcessing = void 0;
    var queueFineInterestBatchProcessing = function () {
        try {
            var result = (0, taskLib_1.queueMapReduceScript)(fineInterestCreationRequest_1.FineInterestBatchProcessingMapReduceScriptId, fineInterestCreationRequest_1.FineInterestBatchProcessingMapReduceScriptDeploymentId);
            log.debug("queueMapReduceScript result", result);
        }
        catch (e) {
            if (e.name === "MAP_REDUCE_ALREADY_RUNNING") {
                log.audit("restartBatchProcessing", "It was attempted to restart the map/reduce script ".concat(fineInterestCreationRequest_1.FineInterestBatchProcessingMapReduceScriptId, " with deployment ").concat(fineInterestCreationRequest_1.FineInterestBatchProcessingMapReduceScriptDeploymentId, " but it is already running."));
            }
            else {
                log.error("error", e);
            }
        }
    };
    exports.queueFineInterestBatchProcessing = queueFineInterestBatchProcessing;
    var updateCreationRequestFields = function (recordId, status, resultMessage) {
        var updatedFields = [
            {
                id: fineInterestCreationRequest_1.FineInterestCreationRequestFields.Status,
                value: (0, fineAndInterestRequestStatusEnum_1.getFineAndInterestRequestStatusIdByScriptId)(status)
            }
        ];
        if (resultMessage) {
            updatedFields.push({
                id: fineInterestCreationRequest_1.FineInterestCreationRequestFields.ResultMessage,
                value: resultMessage
            });
        }
        var creationRequestWrapper = new dao_1.RecordWrapper(fineInterestCreationRequest_1.FineInterestCreationRequestRecordType);
        creationRequestWrapper.submitFields(recordId, updatedFields);
    };
    exports.updateCreationRequestFields = updateCreationRequestFields;
    var updateCompletedPendingRequest = function (requestId, totalRecordsCreated) {
        var resultMessage = (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINE_INTEREST_BATCH_PROCESSING_SUCCESS, [totalRecordsCreated.toString()]);
        (0, exports.updateCreationRequestFields)(requestId, fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Completed, resultMessage);
    };
    exports.updateCompletedPendingRequest = updateCompletedPendingRequest;
    var updateFailedPendingCreateRequest = function (requestId, e) {
        var resultMessage = e.name === fineInterestEntity_1.ERR_INVALID_ACCOUNT ? e.message : (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINE_INTEREST_BATCH_PROCESSING_ERROR, [e]);
        (0, exports.updateCreationRequestFields)(requestId, fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Failed, resultMessage);
    };
    exports.updateFailedPendingCreateRequest = updateFailedPendingCreateRequest;
    var createFineInterestCreationRequestRecord = function (requestParameters) {
        var fineInterestWrapper = new dao_1.RecordWrapper(fineInterestCreationRequest_1.FineInterestCreationRequestRecordType);
        fineInterestWrapper.create([
            { id: fineInterestCreationRequest_1.FineInterestCreationRequestFields.Status, value: (0, fineAndInterestRequestStatusEnum_1.getFineAndInterestRequestStatusIdByScriptId)(fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Pending) },
            { id: fineInterestCreationRequest_1.FineInterestCreationRequestFields.ResultMessage, value: "" },
            { id: fineInterestCreationRequest_1.FineInterestCreationRequestFields.RequestParameters, value: JSON.stringify(requestParameters) }
        ], false, false);
        var requestId = fineInterestWrapper.recordObj.save();
        (0, exports.queueFineInterestBatchProcessing)();
        return requestId;
    };
    exports.createFineInterestCreationRequestRecord = createFineInterestCreationRequestRecord;
    var getPendingFineInterestCreationRequest = function () {
        return (0, fineInterestCreationRequestDAO_1.queryPendingFineInterestCreationRequest)();
    };
    exports.getPendingFineInterestCreationRequest = getPendingFineInterestCreationRequest;
    var getFineInterestBatchProcessingResults = function () {
        return (0, fineInterestCreationRequestDAO_1.queryFineInterestBatchProcessingResults)();
    };
    exports.getFineInterestBatchProcessingResults = getFineInterestBatchProcessingResults;
});
