/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/script", "./dao", "N/search"], function (require, exports, script_1, dao_1, search) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryScriptDeploymentConcurrencyLimit = exports.createScriptDeployment = exports.scriptDeploymentExists = exports.queryScriptInternalIdByScriptId = exports.getScriptFileIdByScriptId = exports.getScriptsByIds = void 0;
    /**
     * Get ths scripts properties by IDs
     * @param arrScriptIds
     * @return An array of scripts [{ id, name}]
     */
    function getScriptsByIds(arrScriptIds) {
        if (!arrScriptIds || arrScriptIds.length <= 0)
            return null;
        var arrScripts = [];
        var arrFilters = [];
        var scriptSearch = new dao_1.SearchWrapper(script_1.ScriptRecordType);
        arrScriptIds.forEach(function (scriptId) {
            if (arrFilters.length > 0)
                arrFilters.push("or");
            arrFilters.push([script_1.ScriptRecordFields.ScriptId, "is", scriptId]);
        });
        var searchResult = scriptSearch.runSearch(arrFilters, [
            search.createColumn({ name: script_1.ScriptRecordFields.ScriptId }),
            search.createColumn({ name: script_1.ScriptRecordFields.ScriptName })
        ]);
        if (searchResult) {
            searchResult.forEach(function (result) {
                arrScripts.push({
                    id: result.getValue(script_1.ScriptRecordFields.ScriptId),
                    name: result.getValue(script_1.ScriptRecordFields.ScriptName)
                });
            });
        }
        return arrScripts;
    }
    exports.getScriptsByIds = getScriptsByIds;
    var getScriptFileIdByScriptId = function (pluginScriptId) {
        if (!pluginScriptId)
            return null;
        var query = "SELECT ".concat(script_1.ScriptRecordFields.ScriptFileId, "\n                          FROM ").concat(script_1.ScriptRecordType, "\n                          WHERE UPPER(").concat(script_1.ScriptRecordFields.ScriptId, ") = UPPER('").concat(pluginScriptId, "')");
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL(query);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][script_1.ScriptRecordFields.ScriptFileId];
        }
        return null;
    };
    exports.getScriptFileIdByScriptId = getScriptFileIdByScriptId;
    var queryScriptInternalIdByScriptId = function (scriptId) {
        if (!scriptId)
            return null;
        var query = "\n        SELECT ".concat(script_1.ScriptRecordFields.Id, "\n        FROM ").concat(script_1.ScriptRecordType, "\n        WHERE UPPER(").concat(script_1.ScriptRecordFields.ScriptId, ") = UPPER('").concat(scriptId, "')\n    ");
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL(query);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][script_1.ScriptRecordFields.Id];
        }
        return null;
    };
    exports.queryScriptInternalIdByScriptId = queryScriptInternalIdByScriptId;
    var scriptDeploymentExists = function (scriptDeployment) {
        var query = "\n        SELECT ".concat(script_1.ScriptDeploymentRecordFields.Id, "\n        FROM ").concat(script_1.ScriptDeploymentRecordType, "\n        WHERE ").concat(script_1.ScriptDeploymentRecordFields.ScriptId, " = 'customdeploy").concat(scriptDeployment, "'\n    ");
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL(query);
        return queryResult.length > 0;
    };
    exports.scriptDeploymentExists = scriptDeploymentExists;
    function createScriptDeployment(scriptId, transactionScriptId, deploymentId) {
        var deploymentRecord = new dao_1.RecordWrapper(script_1.ScriptDeploymentRecordType);
        deploymentRecord.create([
            { id: script_1.ScriptRecordFields.ScriptId, value: deploymentId },
            { id: script_1.ScriptRecordFields.RecordType, value: transactionScriptId.toUpperCase() },
            { id: script_1.ScriptRecordFields.AllRoles, value: true },
            { id: script_1.ScriptRecordFields.AllEmployees, value: true },
            { id: script_1.ScriptRecordFields.Status, value: script_1.ScriptDeploymentStatusValues.Released },
            { id: script_1.ScriptRecordFields.RunAsrole, value: script_1.RunAsRole.Admin }
        ], true, true, { script: (0, exports.queryScriptInternalIdByScriptId)(scriptId) });
    }
    exports.createScriptDeployment = createScriptDeployment;
    function queryScriptDeploymentConcurrencyLimit(scriptDeploymentId) {
        if (!scriptDeploymentId) {
            return null;
        }
        var concurrencyLimit = null;
        var query = "\n        SELECT \n            ".concat(script_1.ScriptDeploymentRecordFields.ConcurrencyLimit, "\n        FROM \n            ").concat(script_1.ScriptDeploymentRecordType, "\n        WHERE \n            ").concat(script_1.ScriptDeploymentRecordFields.ScriptId, " = '").concat(scriptDeploymentId, "'\n    ");
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL(query);
        if (queryResult.length > 0) {
            concurrencyLimit = queryResult[0][script_1.ScriptDeploymentRecordFields.ConcurrencyLimit];
        }
        return concurrencyLimit;
    }
    exports.queryScriptDeploymentConcurrencyLimit = queryScriptDeploymentConcurrencyLimit;
});
