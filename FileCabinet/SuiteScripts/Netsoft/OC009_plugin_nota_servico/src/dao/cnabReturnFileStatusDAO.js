/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabReturnFileStatus", "./dao"], function (require, exports, cnabReturnFileStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabReturnFileStatusByScriptId = exports.queryCnabReturnFileStatusById = void 0;
    var queryCnabReturnFileStatusById = function (id) {
        var queryWrapper = new dao_1.QueryWrapper();
        var cnabReturnFileStatus = null;
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Id, " AS id,\n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Name, " AS name,\n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.ExternalId, " AS externalId,\n        FROM \n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, "\n        WHERE \n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Id, " = ").concat(id, "\n    "));
        if (queryResults && queryResults.length > 0) {
            cnabReturnFileStatus = queryResults[0];
        }
        return cnabReturnFileStatus;
    };
    exports.queryCnabReturnFileStatusById = queryCnabReturnFileStatusById;
    var queryCnabReturnFileStatusByScriptId = function (scriptId) {
        var status = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Id, ",\n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.ExternalId, ",\n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Name, "\n        FROM \n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, "\n        WHERE \n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.ExternalId, " = '").concat(scriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            status = {
                id: queryResults[0][cnabReturnFileStatus_1.CnabReturnFileStatusFields.Id],
                externalid: queryResults[0][cnabReturnFileStatus_1.CnabReturnFileStatusFields.ExternalId],
                name: queryResults[0][cnabReturnFileStatus_1.CnabReturnFileStatusFields.Name]
            };
        }
        return status;
    };
    exports.queryCnabReturnFileStatusByScriptId = queryCnabReturnFileStatusByScriptId;
});
