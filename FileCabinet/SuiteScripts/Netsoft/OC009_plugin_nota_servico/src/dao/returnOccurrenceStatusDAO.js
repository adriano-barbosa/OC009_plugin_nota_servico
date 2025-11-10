/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/returnOccurrenceStatus", "./dao"], function (require, exports, returnOccurrenceStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryReturnOccurrenceStatusByScriptId = void 0;
    var queryReturnOccurrenceStatusByScriptId = function (cnabDeliveryFileStatusScriptId) {
        var returnOccurrenceStatus = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(returnOccurrenceStatus_1.ReturnOccurrenceStatusFields.Id, ",\n            ").concat(returnOccurrenceStatus_1.ReturnOccurrenceStatusFields.ScriptId, "\n        FROM \n            ").concat(returnOccurrenceStatus_1.ReturnOccurrenceStatusList, "\n        WHERE \n            ").concat(returnOccurrenceStatus_1.ReturnOccurrenceStatusFields.ScriptId, " = '").concat(cnabDeliveryFileStatusScriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            returnOccurrenceStatus = {
                id: queryResults[0][returnOccurrenceStatus_1.ReturnOccurrenceStatusFields.Id],
                scriptId: queryResults[0][returnOccurrenceStatus_1.ReturnOccurrenceStatusFields.ScriptId]
            };
        }
        return returnOccurrenceStatus;
    };
    exports.queryReturnOccurrenceStatusByScriptId = queryReturnOccurrenceStatusByScriptId;
});
