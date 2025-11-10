/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RunAsRole = exports.ScriptDeploymentStatusValues = exports.ScriptDeploymentRecordFields = exports.ScriptRecordFields = exports.ScriptDeploymentRecordType = exports.ScriptRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ScriptRecordType = "script";
    exports.ScriptDeploymentRecordType = "scriptdeployment";
    var ScriptRecordFields;
    (function (ScriptRecordFields) {
        ScriptRecordFields["Id"] = "id";
        ScriptRecordFields["ScriptFileId"] = "scriptfile";
        ScriptRecordFields["ScriptId"] = "scriptid";
        ScriptRecordFields["ScriptName"] = "name";
        ScriptRecordFields["RecordType"] = "recordtype";
        ScriptRecordFields["AllRoles"] = "allroles";
        ScriptRecordFields["AllEmployees"] = "allemployees";
        ScriptRecordFields["Status"] = "status";
        ScriptRecordFields["RunAsrole"] = "runasrole";
    })(ScriptRecordFields = exports.ScriptRecordFields || (exports.ScriptRecordFields = {}));
    var ScriptDeploymentRecordFields;
    (function (ScriptDeploymentRecordFields) {
        ScriptDeploymentRecordFields["Id"] = "id";
        ScriptDeploymentRecordFields["ScriptId"] = "scriptid";
        ScriptDeploymentRecordFields["ConcurrencyLimit"] = "concurrencylimit";
    })(ScriptDeploymentRecordFields = exports.ScriptDeploymentRecordFields || (exports.ScriptDeploymentRecordFields = {}));
    var ScriptDeploymentStatusValues;
    (function (ScriptDeploymentStatusValues) {
        ScriptDeploymentStatusValues["Released"] = "RELEASED";
    })(ScriptDeploymentStatusValues = exports.ScriptDeploymentStatusValues || (exports.ScriptDeploymentStatusValues = {}));
    var RunAsRole;
    (function (RunAsRole) {
        RunAsRole[RunAsRole["Admin"] = 3] = "Admin";
    })(RunAsRole = exports.RunAsRole || (exports.RunAsRole = {}));
});
