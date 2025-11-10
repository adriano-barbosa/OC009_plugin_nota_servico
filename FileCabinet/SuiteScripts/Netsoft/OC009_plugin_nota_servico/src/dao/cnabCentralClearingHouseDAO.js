/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabCentralClearingHouse", "./dao"], function (require, exports, cnabCentralClearingHouse_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabCentralClearingHouseMap = exports.queryCnabCentralClearingHouseById = void 0;
    var queryCnabCentralClearingHouseById = function (id) {
        if (!id)
            return null;
        var cnabCentralClearingHouse = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var sqlQuery = "\n        SELECT \n            ".concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Id, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Code, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.ExternalId, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Bank, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Description, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Name, "\n        FROM\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseRecordType, " (NOLOCK)\n        WHERE\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            cnabCentralClearingHouse = {
                id: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Id],
                code: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Code],
                externalId: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.ExternalId],
                banks: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Bank],
                description: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Description],
                name: queryResult[0][cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Name]
            };
        }
        return cnabCentralClearingHouse;
    };
    exports.queryCnabCentralClearingHouseById = queryCnabCentralClearingHouseById;
    var queryCnabCentralClearingHouseMap = function () {
        var cnabCentralClearingHouseMap = {};
        var queryWrapper = new dao_1.QueryWrapper();
        var sqlQuery = "\n        SELECT \n            ".concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Id, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Code, ",\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.ExternalId, "\n        FROM\n            ").concat(cnabCentralClearingHouse_1.CnabCentralClearingHouseRecordType, " (NOLOCK)\n    ");
        var results = queryWrapper.runSuiteQL(sqlQuery);
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            cnabCentralClearingHouseMap[result[cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Id]] = {
                code: result[cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Code],
                externalId: result[cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.ExternalId]
            };
        }
        return cnabCentralClearingHouseMap;
    };
    exports.queryCnabCentralClearingHouseMap = queryCnabCentralClearingHouseMap;
});
