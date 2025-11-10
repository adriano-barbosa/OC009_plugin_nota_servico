/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../entity/inventoryNumberEntity", "../../dao/scheduledScriptInstanceDAO", "../../entity/serialLotNumberUpdateRequestEntity", "../../runtime/runtime", "../../lib/mapReduceUtilsLib", "../../types/serialLotNumberUpdateRequest"], function (require, exports, tslib_1, log, inventoryNumberEntity_1, scheduledScriptInstanceDAO_1, serialLotNumberUpdateRequestEntity_1, runtime_1, mapReduceUtilsLib_1, serialLotNumberUpdateRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.summarize = exports.reduce = exports.getInputData = void 0;
    var ContextKeysEnum;
    (function (ContextKeysEnum) {
        ContextKeysEnum["REQUEST_ID"] = "requestId";
    })(ContextKeysEnum || (ContextKeysEnum = {}));
    function getInputData(_context) {
        var serialLotNumberRecodsToUpdate = [];
        var getInputDataStartTime = new Date().getTime();
        try {
            var pendingRequest_1 = (0, serialLotNumberUpdateRequestEntity_1.getPendingSerialLotNumberUpdateRequest)();
            if (pendingRequest_1) {
                var processingStatus = (0, serialLotNumberUpdateRequestEntity_1.getUpdateSerialLotNumberStatusByScriptId)(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusValues.Processing);
                var inventoryData = JSON.parse(pendingRequest_1.inventoryNumberData);
                serialLotNumberRecodsToUpdate.push.apply(serialLotNumberRecodsToUpdate, inventoryData.map(function (data) { return (tslib_1.__assign({ requestId: pendingRequest_1.id }, data)); }));
                (0, serialLotNumberUpdateRequestEntity_1.setUpdateSerialLotNumberStatus)(pendingRequest_1.id, processingStatus);
            }
        }
        catch (e) {
            log.error("Error on getInputData stage", e);
        }
        log.debug("Remaining governance at the end of getInputData stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("getInputData time (ms)", new Date().getTime() - getInputDataStartTime);
        log.debug("getInputData stage: inputData", serialLotNumberRecodsToUpdate);
        return serialLotNumberRecodsToUpdate;
    }
    exports.getInputData = getInputData;
    function reduce(context) {
        var reduceStartTime = new Date().getTime();
        try {
            var serialLotNumberData = JSON.parse(context.values[0]);
            (0, inventoryNumberEntity_1.updateInventoryNumberItemOrigin)(serialLotNumberData.inventoryNumberId, serialLotNumberData.itemOriginCodeId);
            context.write(ContextKeysEnum.REQUEST_ID, String(serialLotNumberData.requestId));
        }
        catch (e) {
            log.error("Error on reduce stage", e);
        }
        log.debug("Remaining governance at the end of reduce stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("reduce time (ms)", new Date().getTime() - reduceStartTime);
    }
    exports.reduce = reduce;
    function summarize(context) {
        var summarizeStartTime = new Date().getTime();
        try {
            var completedStatus = (0, serialLotNumberUpdateRequestEntity_1.getUpdateSerialLotNumberStatusByScriptId)(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusValues.Completed);
            var requestId = (0, mapReduceUtilsLib_1.getSummaryOutputValueByKey)(context.output, ContextKeysEnum.REQUEST_ID);
            log.debug("summarize stage: requestId", requestId);
            if (requestId) {
                (0, serialLotNumberUpdateRequestEntity_1.setUpdateSerialLotNumberStatus)(Number(requestId), completedStatus);
            }
        }
        catch (e) {
            log.error("Error on summarize stage", e);
        }
        finally {
            queueNextProcessing();
        }
        log.debug("Remaining governance at the end of summarize stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("summarize time (ms)", new Date().getTime() - summarizeStartTime);
    }
    exports.summarize = summarize;
    var queueNextProcessing = function () {
        var pendingRequest = (0, serialLotNumberUpdateRequestEntity_1.getPendingSerialLotNumberUpdateRequest)();
        if (pendingRequest) {
            (0, scheduledScriptInstanceDAO_1.queueMapReduce)(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateMapReduceScriptId, serialLotNumberUpdateRequest_1.UpdateSerialLotNumberMapReduceDeploymentId);
        }
    };
});
