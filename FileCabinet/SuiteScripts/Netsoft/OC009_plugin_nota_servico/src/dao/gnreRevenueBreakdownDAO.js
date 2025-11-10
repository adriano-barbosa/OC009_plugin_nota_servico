/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/gnreRevenueBreakdown", "./dao"], function (require, exports, gnreRevenueBreakdown_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryRevenueBreakdown = exports.queryAllRevenueBreakdown = void 0;
    function queryAllRevenueBreakdown() {
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id, ",\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name, ",\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code, "\n\n        FROM ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, "\n\n        ORDER BY ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code, " ASC\n    "));
        if (queryResult) {
            return queryResult.map(function (result) {
                return {
                    id: result[gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id],
                    name: result[gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name],
                    code: result[gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code]
                };
            });
        }
        return [];
    }
    exports.queryAllRevenueBreakdown = queryAllRevenueBreakdown;
    function queryRevenueBreakdown(id) {
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id, ",\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name, ",\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code, "\n\n        FROM ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, "\n\n        WHERE ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id, " = ").concat(id, "\n    "));
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id],
                name: queryResult[0][gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name],
                code: queryResult[0][gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Code]
            };
        }
        return null;
    }
    exports.queryRevenueBreakdown = queryRevenueBreakdown;
});
