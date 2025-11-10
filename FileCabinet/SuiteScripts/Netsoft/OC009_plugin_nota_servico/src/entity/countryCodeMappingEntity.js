/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/countryCodeMappingDAO"], function (require, exports, countryCodeMappingDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCountryCodeMappingByCountryCode = exports.getCountryCodeMappingByCountryId = void 0;
    var getCountryCodeMappingByCountryId = function (countryId) {
        return (0, countryCodeMappingDAO_1.queryCountryCodeMappingByCountryId)(countryId);
    };
    exports.getCountryCodeMappingByCountryId = getCountryCodeMappingByCountryId;
    var getCountryCodeMappingByCountryCode = function (countryCode) {
        return (0, countryCodeMappingDAO_1.queryCountryCodeMappingByCountryCode)(countryCode);
    };
    exports.getCountryCodeMappingByCountryCode = getCountryCodeMappingByCountryCode;
});
