/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/countryCodeMapping", "./dao"], function (require, exports, countryCodeMapping_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCountryCodeMappingByCountryCode = exports.queryCountryCodeMappingByCountryId = void 0;
    var queryCountryCodeMappingByCountryId = function (countryId) {
        if (!countryId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(countryCodeMapping_1.CountryCodeMappingRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(countryCodeMapping_1.CountryCodeMappingFields.Id, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.ExternalId, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, "\n        FROM\n            ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, "\n        WHERE\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, " = ").concat(countryId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Id],
                externalId: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.ExternalId],
                country: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Country],
                code: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Code]
            };
        }
        return null;
    };
    exports.queryCountryCodeMappingByCountryId = queryCountryCodeMappingByCountryId;
    var queryCountryCodeMappingByCountryCode = function (code) {
        if (!code)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(countryCodeMapping_1.CountryCodeMappingRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(countryCodeMapping_1.CountryCodeMappingFields.Id, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.ExternalId, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Country, ",\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, "\n        FROM\n            ").concat(countryCodeMapping_1.CountryCodeMappingRecordType, "\n        WHERE\n            ").concat(countryCodeMapping_1.CountryCodeMappingFields.Code, " = '").concat(code, "'\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Id],
                externalId: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.ExternalId],
                country: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Country],
                code: queryResult[0][countryCodeMapping_1.CountryCodeMappingFields.Code]
            };
        }
        return null;
    };
    exports.queryCountryCodeMappingByCountryCode = queryCountryCodeMappingByCountryCode;
});
