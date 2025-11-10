/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/customRecord", "./dao"], function (require, exports, customRecord_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCustomListIdByScriptId = exports.getCustomRecordIdByScriptId = void 0;
    var getCustomRecordIdByScriptId = function (scriptId) {
        var id = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(customRecord_1.CustomFields.Id, "\n        FROM \n            ").concat(customRecord_1.CustomRecordTable, "\n        WHERE \n            ").concat(customRecord_1.CustomFields.ScriptId, " = '").concat(scriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            id = queryResults[0][customRecord_1.CustomFields.Id];
        }
        return id;
    };
    exports.getCustomRecordIdByScriptId = getCustomRecordIdByScriptId;
    var getCustomListIdByScriptId = function (scriptId) {
        var id = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(customRecord_1.CustomFields.Id, "\n        FROM \n            ").concat(customRecord_1.CustomListTable, "\n        WHERE \n            ").concat(customRecord_1.CustomFields.ScriptId, " = '").concat(scriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            id = queryResults[0][customRecord_1.CustomFields.Id];
        }
        return id;
    };
    exports.getCustomListIdByScriptId = getCustomListIdByScriptId;
});
