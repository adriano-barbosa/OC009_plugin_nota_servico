/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/country", "./dao"], function (require, exports, country_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCountryById = void 0;
    var queryCountryById = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var sqlQuery = "\n        SELECT \n            ".concat(country_1.CountryTable, ".").concat(country_1.CountryFields.Id, ",\n            ").concat(country_1.CountryTable, ".").concat(country_1.CountryFields.Code, ",\n            ").concat(country_1.CountryTable, ".").concat(country_1.CountryFields.Name, "\n        FROM\n            ").concat(country_1.CountryTable, "\n        WHERE\n            ").concat(country_1.CountryTable, ".").concat(country_1.CountryFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][country_1.CountryFields.Id],
                code: queryResult[0][country_1.CountryFields.Code],
                name: queryResult[0][country_1.CountryFields.Name]
            };
        }
        return null;
    };
    exports.queryCountryById = queryCountryById;
});
