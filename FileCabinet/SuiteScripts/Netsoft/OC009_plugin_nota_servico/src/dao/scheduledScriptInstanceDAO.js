/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/search", "N/log", "./dao", "../types/script", "../lib/taskLib", "../types/scheduledScriptInstance"], function (require, exports, search, log, dao_1, script_1, taskLib_1, scheduledScriptInstance_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queueMapReduce = exports.isScriptPendingOrProcessing = void 0;
    function searchScheduledScriptInstance(filters, columns) {
        var ScheduledScriptInstanceRecordTypeSearch = new dao_1.SearchWrapper(scheduledScriptInstance_1.ScheduledScriptInstanceRecordType);
        return ScheduledScriptInstanceRecordTypeSearch.runSearch(filters, columns);
    }
    var isScriptPendingOrProcessing = function (scriptId, deploymentId) {
        if (!scriptId)
            return null;
        if (!deploymentId)
            return null;
        var searchResult = searchScheduledScriptInstance([
            search.createFilter({
                name: script_1.ScriptRecordFields.ScriptId,
                join: scheduledScriptInstance_1.ScheduledScriptInstanceRecordFields.Script,
                operator: search.Operator.IS,
                values: scriptId
            }),
            search.createFilter({
                name: script_1.ScriptDeploymentRecordFields.Id,
                join: scheduledScriptInstance_1.ScheduledScriptInstanceRecordFields.ScriptDeployment,
                operator: search.Operator.IS,
                values: deploymentId
            }),
            search.createFilter({
                name: scheduledScriptInstance_1.ScheduledScriptInstanceRecordFields.Status,
                operator: search.Operator.ANYOF,
                values: ["PENDING", "PROCESSING"]
            })
        ], [search.createColumn({ name: scheduledScriptInstance_1.ScheduledScriptInstanceRecordFields.Status })]);
        if (searchResult && searchResult.length > 0) {
            return true;
        }
        return false;
    };
    exports.isScriptPendingOrProcessing = isScriptPendingOrProcessing;
    var queueMapReduce = function (scriptId, deploymentId) {
        try {
            var result = (0, taskLib_1.queueMapReduceScript)(scriptId, deploymentId);
            log.debug("queueMapReduceScript result", result);
        }
        catch (e) {
            if (e !== null && e.name === "MAP_REDUCE_ALREADY_RUNNING") {
                log.audit("restartBatchProcessing", "It was attempted to restart the map/reduce script ".concat(scriptId, " with deployment ").concat(deploymentId, " but it is already running."));
            }
            else {
                log.error("error", e);
            }
        }
    };
    exports.queueMapReduce = queueMapReduce;
});
