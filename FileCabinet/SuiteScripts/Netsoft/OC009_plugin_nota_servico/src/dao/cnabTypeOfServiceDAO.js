/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabTypeOfService", "./dao"], function (require, exports, cnabTypeOfService_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabTypeOfServiceMap = exports.queryCnabTypeOfServiceById = void 0;
    var queryCnabTypeOfServiceById = function (id) {
        if (!id) {
            return null;
        }
        var cnabTypeOfService = null;
        var queryWrapper = new dao_1.QueryWrapper(cnabTypeOfService_1.CnabTypeOfServiceRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Id, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Code, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.ExternalId, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Bank, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Description, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Name, "\n        FROM\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceRecordType, " (NOLOCK)\n        WHERE\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            cnabTypeOfService = {
                id: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.Id],
                code: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.Code],
                externalId: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.ExternalId],
                banks: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.Bank],
                description: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.Description],
                name: queryResult[0][cnabTypeOfService_1.CnabTypeOfServiceFields.Name]
            };
        }
        return cnabTypeOfService;
    };
    exports.queryCnabTypeOfServiceById = queryCnabTypeOfServiceById;
    var queryCnabTypeOfServiceMap = function () {
        var cnabTypeOfServiceMap = {};
        var queryWrapper = new dao_1.QueryWrapper(cnabTypeOfService_1.CnabTypeOfServiceRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Id, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.Code, ",\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceFields.ExternalId, "\n        FROM\n            ").concat(cnabTypeOfService_1.CnabTypeOfServiceRecordType, " (NOLOCK)\n    ");
        var results = queryWrapper.runSuiteQL(sqlQuery);
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            cnabTypeOfServiceMap[result[cnabTypeOfService_1.CnabTypeOfServiceFields.Id]] = {
                code: result[cnabTypeOfService_1.CnabTypeOfServiceFields.Code],
                externalId: result[cnabTypeOfService_1.CnabTypeOfServiceFields.ExternalId]
            };
        }
        return cnabTypeOfServiceMap;
    };
    exports.queryCnabTypeOfServiceMap = queryCnabTypeOfServiceMap;
});
