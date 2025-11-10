/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabPurposeDoc", "./dao"], function (require, exports, cnabPurposeDoc_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabPurposeDocMap = exports.queryCnabPurposeDocById = void 0;
    var queryCnabPurposeDocById = function (id) {
        if (!id)
            return null;
        var cnabPurposeDoc = null;
        var queryWrapper = new dao_1.QueryWrapper(cnabPurposeDoc_1.CnabPurposeDocRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabPurposeDoc_1.CnabPurposeDocFields.Id, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Code, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.ExternalId, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Bank, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Description, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Name, "\n        FROM\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocRecordType, " (NOLOCK)\n        WHERE\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            cnabPurposeDoc = {
                id: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.Id],
                code: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.Code],
                externalId: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.ExternalId],
                banks: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.Bank],
                description: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.Description],
                name: queryResult[0][cnabPurposeDoc_1.CnabPurposeDocFields.Name]
            };
        }
        return cnabPurposeDoc;
    };
    exports.queryCnabPurposeDocById = queryCnabPurposeDocById;
    var queryCnabPurposeDocMap = function () {
        var cnabPurposeDocMap = {};
        var queryWrapper = new dao_1.QueryWrapper(cnabPurposeDoc_1.CnabPurposeDocRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabPurposeDoc_1.CnabPurposeDocFields.Id, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.Code, ",\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocFields.ExternalId, "\n        FROM\n            ").concat(cnabPurposeDoc_1.CnabPurposeDocRecordType, " (NOLOCK)\n    ");
        var results = queryWrapper.runSuiteQL(sqlQuery);
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            cnabPurposeDocMap[result[cnabPurposeDoc_1.CnabPurposeDocFields.Id]] = {
                code: result[cnabPurposeDoc_1.CnabPurposeDocFields.Code],
                externalId: result[cnabPurposeDoc_1.CnabPurposeDocFields.ExternalId]
            };
        }
        return cnabPurposeDocMap;
    };
    exports.queryCnabPurposeDocMap = queryCnabPurposeDocMap;
});
