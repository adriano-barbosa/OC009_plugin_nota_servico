/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/gnreProductCode", "./dao"], function (require, exports, gnreProductCode_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryGnreProductsByCodeExcludingInternalId = exports.queryAllGnreProductCodesSorted = void 0;
    var queryAllGnreProductCodesSorted = function () {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Id, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Name, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Code, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Description, "\n        FROM ").concat(gnreProductCode_1.GnreProductCodeRecordType, "\n        ORDER BY ABS(").concat(gnreProductCode_1.GnreProductCodeRecordFields.Code, ") ASC\n    ");
        var results = queryWrapper.runSuiteQL(sql);
        var productCodes = [];
        results.forEach(function (result) {
            productCodes.push({
                id: result[gnreProductCode_1.GnreProductCodeRecordFields.Id],
                name: result[gnreProductCode_1.GnreProductCodeRecordFields.Name],
                code: result[gnreProductCode_1.GnreProductCodeRecordFields.Code],
                description: result[gnreProductCode_1.GnreProductCodeRecordFields.Description]
            });
        });
        return productCodes;
    };
    exports.queryAllGnreProductCodesSorted = queryAllGnreProductCodesSorted;
    var queryGnreProductsByCodeExcludingInternalId = function (code, id) {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT \n            ".concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Id, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Name, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Code, ",\n            ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Description, "\n        FROM ").concat(gnreProductCode_1.GnreProductCodeRecordType, "\n        WHERE ").concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Code, " = '").concat(code, "'\n    ");
        if (id) {
            sql += "AND ".concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Id, " <> '").concat(id, "'");
        }
        else {
            sql += "AND ".concat(gnreProductCode_1.GnreProductCodeRecordType, ".").concat(gnreProductCode_1.GnreProductCodeRecordFields.Id, " IS NOT NULL");
        }
        var results = queryWrapper.runSuiteQL(sql);
        var productCodes = [];
        results.forEach(function (result) {
            productCodes.push({
                id: result[gnreProductCode_1.GnreProductCodeRecordFields.Id],
                name: result[gnreProductCode_1.GnreProductCodeRecordFields.Name],
                code: result[gnreProductCode_1.GnreProductCodeRecordFields.Code],
                description: result[gnreProductCode_1.GnreProductCodeRecordFields.Description]
            });
        });
        return productCodes;
    };
    exports.queryGnreProductsByCodeExcludingInternalId = queryGnreProductsByCodeExcludingInternalId;
});
