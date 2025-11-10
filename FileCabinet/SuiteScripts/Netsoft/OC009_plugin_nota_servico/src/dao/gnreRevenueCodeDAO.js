/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/gnreRevenueCode", "./dao"], function (require, exports, gnreRevenueCode_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryAllRevenueCodes = void 0;
    function queryAllRevenueCodes() {
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(gnreRevenueCode_1.GnreRevenueCodeFields.Id, ",\n            ").concat(gnreRevenueCode_1.GnreRevenueCodeFields.Name, ",\n            ").concat(gnreRevenueCode_1.GnreRevenueCodeFields.Code, ",\n            ").concat(gnreRevenueCode_1.GnreRevenueCodeFields.TaxCode, "\n\n        FROM ").concat(gnreRevenueCode_1.GnreRevenueCodeTable, "\n\n        ORDER BY ").concat(gnreRevenueCode_1.GnreRevenueCodeFields.Name, " ASC\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult.map(function (result) {
                return {
                    id: result[gnreRevenueCode_1.GnreRevenueCodeFields.Id],
                    name: result[gnreRevenueCode_1.GnreRevenueCodeFields.Name],
                    code: result[gnreRevenueCode_1.GnreRevenueCodeFields.Code],
                    taxCode: result[gnreRevenueCode_1.GnreRevenueCodeFields.TaxCode]
                };
            });
        }
        return null;
    }
    exports.queryAllRevenueCodes = queryAllRevenueCodes;
});
