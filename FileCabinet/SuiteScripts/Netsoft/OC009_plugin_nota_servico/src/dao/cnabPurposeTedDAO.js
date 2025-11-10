/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabPurposeTed", "./dao"], function (require, exports, cnabPurposeTed_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabPurposeTedMap = exports.queryCnabPurposeTedById = void 0;
    var queryCnabPurposeTedById = function (id) {
        if (!id) {
            return null;
        }
        var cnabPurposeTed = null;
        var queryWrapper = new dao_1.QueryWrapper(cnabPurposeTed_1.CnabPurposeTedRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabPurposeTed_1.CnabPurposeTedFields.Id, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Code, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.ExternalId, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Bank, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Description, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Name, "\n        FROM\n            ").concat(cnabPurposeTed_1.CnabPurposeTedRecordType, " (NOLOCK)\n        WHERE\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            cnabPurposeTed = {
                id: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.Id],
                code: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.Code],
                externalId: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.ExternalId],
                banks: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.Bank],
                description: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.Description],
                name: queryResult[0][cnabPurposeTed_1.CnabPurposeTedFields.Name]
            };
        }
        return cnabPurposeTed;
    };
    exports.queryCnabPurposeTedById = queryCnabPurposeTedById;
    var queryCnabPurposeTedMap = function () {
        var cnabPurposeTedMap = {};
        var queryWrapper = new dao_1.QueryWrapper(cnabPurposeTed_1.CnabPurposeTedRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabPurposeTed_1.CnabPurposeTedFields.Id, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.Code, ",\n            ").concat(cnabPurposeTed_1.CnabPurposeTedFields.ExternalId, "\n        FROM\n            ").concat(cnabPurposeTed_1.CnabPurposeTedRecordType, " (NOLOCK)\n    ");
        var results = queryWrapper.runSuiteQL(sqlQuery);
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            cnabPurposeTedMap[result[cnabPurposeTed_1.CnabPurposeTedFields.Id]] = {
                code: result[cnabPurposeTed_1.CnabPurposeTedFields.Code],
                externalId: result[cnabPurposeTed_1.CnabPurposeTedFields.ExternalId]
            };
        }
        return cnabPurposeTedMap;
    };
    exports.queryCnabPurposeTedMap = queryCnabPurposeTedMap;
});
