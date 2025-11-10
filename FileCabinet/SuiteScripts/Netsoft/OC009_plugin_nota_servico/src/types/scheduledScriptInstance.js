/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ScheduledScriptInstanceRecordFields = exports.ScheduledScriptInstanceRecordType = exports.ScriptDeploymentRecordFields = void 0;
    var ScriptDeploymentRecordFields;
    (function (ScriptDeploymentRecordFields) {
        ScriptDeploymentRecordFields["Id"] = "scriptid";
    })(ScriptDeploymentRecordFields = exports.ScriptDeploymentRecordFields || (exports.ScriptDeploymentRecordFields = {}));
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ScheduledScriptInstanceRecordType = "scheduledscriptinstance";
    var ScheduledScriptInstanceRecordFields;
    (function (ScheduledScriptInstanceRecordFields) {
        ScheduledScriptInstanceRecordFields["Script"] = "script";
        ScheduledScriptInstanceRecordFields["ScriptDeployment"] = "scriptdeployment";
        ScheduledScriptInstanceRecordFields["Status"] = "status";
        ScheduledScriptInstanceRecordFields["PercentCompleted"] = "percentcomplete";
        ScheduledScriptInstanceRecordFields["MapReduceStage"] = "mapreducestage";
        ScheduledScriptInstanceRecordFields["StartDate"] = "startdate";
        ScheduledScriptInstanceRecordFields["EndDate"] = "enddate";
        ScheduledScriptInstanceRecordFields["TaskId"] = "taskid";
    })(ScheduledScriptInstanceRecordFields = exports.ScheduledScriptInstanceRecordFields || (exports.ScheduledScriptInstanceRecordFields = {}));
});
