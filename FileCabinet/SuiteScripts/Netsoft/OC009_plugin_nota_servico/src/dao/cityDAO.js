/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/city", "./dao"], function (require, exports, city_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCityNameById = void 0;
    function queryCityNameById(cityId) {
        if (!cityId)
            return null;
        var sqlQuery = "\n        SELECT\n            ".concat(city_1.CityFields.Name, " AS name\n        FROM\n            ").concat(city_1.CityTable, " (NOLOCK)\n        WHERE\n            ").concat(city_1.CityFields.Id, " = ").concat(cityId, "\n    ");
        var city = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (city && city.length > 0) {
            return city[0]["name"];
        }
        return null;
    }
    exports.queryCityNameById = queryCityNameById;
});
