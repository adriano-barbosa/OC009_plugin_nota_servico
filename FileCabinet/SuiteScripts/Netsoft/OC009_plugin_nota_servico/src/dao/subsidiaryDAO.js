/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "N/url", "./dao", "../lib/stringFormatterLib", "../types/address", "../types/city", "../lib/cnabUtilsLib", "../types/subsidiary"], function (require, exports, query, url, dao_1, stringFormatterLib_1, address_1, city_1, cnabUtilsLib_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySubsidiaryTaxRegistration = exports.querySubsidiaryCurrency = exports.querySubsidiaryById = exports.queryActiveAndNoEliminationSubsidiaries = exports.querySubsidiariesDataEcsMonitor = exports.querySubsidiaryHasInventoryAdjustmentAccount = exports.querySubsidiaryName = exports.queryActiveSubsidiaries = exports.queryDefaultEDocumentCategoryBySubsidiaryId = exports.queryFederalTaxRegistrationBySubsidiaryId = void 0;
    var queryFederalTaxRegistrationBySubsidiaryId = function (subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        var federalTaxRegistration = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SUBSIDIARY);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: subsidiary_1.SubsidiaryFields.FederalTaxRegistration
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [subsidiaryId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            federalTaxRegistration = result[0][subsidiary_1.SubsidiaryFields.FederalTaxRegistration];
        }
        return federalTaxRegistration;
    };
    exports.queryFederalTaxRegistrationBySubsidiaryId = queryFederalTaxRegistrationBySubsidiaryId;
    var queryDefaultEDocumentCategoryBySubsidiaryId = function (subsidiaryId) {
        var category = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SUBSIDIARY);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: subsidiary_1.SubsidiaryFields.EDocumentCategory
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [subsidiaryId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            category = result[0][subsidiary_1.SubsidiaryFields.EDocumentCategory];
        }
        return category;
    };
    exports.queryDefaultEDocumentCategoryBySubsidiaryId = queryDefaultEDocumentCategoryBySubsidiaryId;
    var queryActiveSubsidiaries = function () {
        var queryWrapper = new dao_1.QueryWrapper();
        var subsidiaries = [];
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n        FROM \n            ").concat(subsidiary_1.SubsidiaryTable, "\n        WHERE \n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.IsInactive, " = 'F'\n    "));
        queryResults.forEach(function (result) {
            subsidiaries.push({
                id: result[subsidiary_1.SubsidiaryFields.Id],
                name: result[subsidiary_1.SubsidiaryFields.Name],
                federalTaxRegistration: result[subsidiary_1.SubsidiaryFields.FederalTaxRegistration],
                url: url.resolveRecord({
                    recordId: result[subsidiary_1.SubsidiaryFields.Id],
                    recordType: query.Type.SUBSIDIARY
                })
            });
        });
        return subsidiaries;
    };
    exports.queryActiveSubsidiaries = queryActiveSubsidiaries;
    var querySubsidiaryName = function (subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        var name = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SUBSIDIARY);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: subsidiary_1.SubsidiaryFields.Name
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [subsidiaryId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            name = result[0][subsidiary_1.SubsidiaryFields.Name];
        }
        return name;
    };
    exports.querySubsidiaryName = querySubsidiaryName;
    var querySubsidiaryHasInventoryAdjustmentAccount = function (subsidiaryId) {
        if (subsidiaryId == null)
            return false;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SUBSIDIARY);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [subsidiaryId]
        });
        var result = queryWrapper.run(condition, columns);
        var hasInventoryAdjustment = false;
        if (result && result.length > 0) {
            hasInventoryAdjustment = !!result[0][subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount];
        }
        return hasInventoryAdjustment;
    };
    exports.querySubsidiaryHasInventoryAdjustmentAccount = querySubsidiaryHasInventoryAdjustmentAccount;
    var querySubsidiariesDataEcsMonitor = function (subsidiaries) {
        if (!subsidiaries || subsidiaries.length === 0)
            return [];
        var subsidiariesData = [];
        var sqlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.StateTaxRegistration, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Zip, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Number, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Street, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.State, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.District, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Complement, ",\n            ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Country, ",\n            ").concat(city_1.CityTable, ".").concat(city_1.CityFields.IbgeCode, ",\n            ").concat(city_1.CityTable, ".").concat(city_1.CityFields.Name, ",\n            ").concat(city_1.CityTable, ".").concat(city_1.CityFields.SiafiCode, "\n        FROM \n            ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK)\n        LEFT JOIN\n            ").concat(address_1.SubsidiaryMainAddressTable, " (NOLOCK) ON ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, "\n        LEFT JOIN\n            ").concat(city_1.CityTable, " (NOLOCK) ON ").concat(city_1.CityTable, ".").concat(city_1.CityFields.Id, " = ").concat(address_1.SubsidiaryMainAddressTable, ".").concat(address_1.AddressFields.CityBRL, "\n        WHERE \n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " IN ('").concat(subsidiaries.join("','"), "')\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        results.forEach(function (result) {
            subsidiariesData.push({
                id: result[subsidiary_1.SubsidiaryFields.Id],
                federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(returnEmptyWhenNull(result[subsidiary_1.SubsidiaryFields.FederalTaxRegistration])),
                stateTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(returnEmptyWhenNull(result[subsidiary_1.SubsidiaryFields.StateTaxRegistration])),
                municipalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(returnEmptyWhenNull(result[subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration])),
                address: {
                    zipCode: returnEmptyWhenNull(result[address_1.AddressFields.Zip]),
                    number: returnEmptyWhenNull(result[address_1.AddressFields.Number]),
                    streetType: "",
                    street: returnEmptyWhenNull(result[address_1.AddressFields.Street]),
                    state: returnEmptyWhenNull(result[address_1.AddressFields.State]),
                    stateCode: result[city_1.CityFields.IbgeCode] ? result[city_1.CityFields.IbgeCode].toString().substring(0, 2) : "",
                    city: (0, cnabUtilsLib_1.removeStateFromCityName)(result[city_1.CityFields.Name]),
                    cityCode: result[city_1.CityFields.IbgeCode] ? result[city_1.CityFields.IbgeCode].toString() : "",
                    district: returnEmptyWhenNull(result[address_1.AddressFields.District]),
                    districtType: "",
                    complement: returnEmptyWhenNull(result[address_1.AddressFields.Complement]),
                    country: returnEmptyWhenNull(result[address_1.AddressFields.Country]),
                    countryCode: "1058",
                    siafiCityCode: result[city_1.CityFields.SiafiCode] ? result[city_1.CityFields.SiafiCode].toString() : ""
                }
            });
        });
        return subsidiariesData;
    };
    exports.querySubsidiariesDataEcsMonitor = querySubsidiariesDataEcsMonitor;
    function returnEmptyWhenNull(value) {
        return value || "";
    }
    var queryActiveAndNoEliminationSubsidiaries = function (subsidiaries) {
        if (!subsidiaries || subsidiaries.length === 0)
            return [];
        var validSubsidiaries = [];
        var sqlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, ",\n        FROM \n            ").concat(subsidiary_1.SubsidiaryTable, "\n        WHERE \n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " IN ('").concat(subsidiaries.join("','"), "') AND\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.IsInactive, " = 'F' AND\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.IsElimination, " = 'F'\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        results.forEach(function (result) {
            validSubsidiaries.push(result[subsidiary_1.SubsidiaryFields.Id]);
        });
        return validSubsidiaries;
    };
    exports.queryActiveAndNoEliminationSubsidiaries = queryActiveAndNoEliminationSubsidiaries;
    var querySubsidiaryById = function (subsidiaryId) {
        var subsidiary = {
            legalName: "",
            federalTaxRegistration: "",
            address: null
        };
        if (!subsidiaryId)
            return subsidiary;
        var sqlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Id, ", \n            subsidiaryAddressCity.").concat(city_1.CityFields.Name, " as city,\n            subsidiaryAddress.").concat(address_1.AddressFields.Street, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.District, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Number, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.State, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Zip, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Country, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.CityBRL, ",\n            subsidiaryAddress.").concat(address_1.AddressFields.Complement, "\n        FROM \n            ").concat(subsidiary_1.SubsidiaryTable, "\n        LEFT JOIN \n            ").concat(address_1.SubsidiaryMainAddressTable, " as subsidiaryAddress (NOLOCK) ON (").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.MainAddress, " = subsidiaryAddress.").concat(address_1.AddressFields.Id, ")\n        LEFT JOIN \n            ").concat(city_1.CityTable, " AS subsidiaryAddressCity (NOLOCK) ON (subsidiaryAddressCity.").concat(city_1.CityFields.Id, " = subsidiaryAddress.").concat(address_1.AddressFields.CityBRL, ")\n        WHERE \n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(subsidiaryId, "\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (results && results.length > 0) {
            var result = results[0];
            subsidiary = {
                legalName: result[subsidiary_1.SubsidiaryFields.LegalName],
                federalTaxRegistration: result[subsidiary_1.SubsidiaryFields.FederalTaxRegistration],
                address: {
                    id: result[address_1.AddressFields.Id],
                    city: result["city"],
                    street: result[address_1.AddressFields.Street],
                    district: result[address_1.AddressFields.District],
                    number: result[address_1.AddressFields.Number],
                    state: result[address_1.AddressFields.State],
                    zip: result[address_1.AddressFields.Zip],
                    country: result[address_1.AddressFields.Country],
                    cityBRL: result[address_1.AddressFields.CityBRL],
                    complement: result[address_1.AddressFields.Complement]
                }
            };
        }
        return subsidiary;
    };
    exports.querySubsidiaryById = querySubsidiaryById;
    var querySubsidiaryCurrency = function (subsidiaryId) {
        if (!subsidiaryId)
            return null;
        var currency = null;
        var sqlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Currency, "\n        FROM \n            ").concat(subsidiary_1.SubsidiaryTable, "\n        WHERE \n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(subsidiaryId, "\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (results && results.length > 0) {
            currency = results[0][subsidiary_1.SubsidiaryFields.Currency];
        }
        return currency;
    };
    exports.querySubsidiaryCurrency = querySubsidiaryCurrency;
    var querySubsidiaryTaxRegistration = function (subsidiaryId, transactionISODate) {
        var subsidiaryTaxRegistration = {
            isTaxExempt: false
        };
        var sqlQuery = "\n        SELECT\n            ".concat(subsidiary_1.SubsidiaryTaxRegistrationTable, ".").concat(subsidiary_1.SubsidiaryTaxRegistrationFields.isTaxExempt, "\n        FROM\n            ").concat(subsidiary_1.SubsidiaryTaxRegistrationTable, "\n        WHERE\n            ").concat(subsidiary_1.SubsidiaryTaxRegistrationTable, ".").concat(subsidiary_1.SubsidiaryTaxRegistrationFields.Subsidiary, " = ").concat(subsidiaryId, "\n            AND ").concat(subsidiary_1.SubsidiaryTaxRegistrationTable, ".").concat(subsidiary_1.SubsidiaryTaxRegistrationFields.EffectiveFrom, " <= TO_DATE('").concat(transactionISODate, "', 'YYYY-MM-DD')\n            AND (\n                ").concat(subsidiary_1.SubsidiaryTaxRegistrationTable, ".").concat(subsidiary_1.SubsidiaryTaxRegistrationFields.ValidUntil, " >= TO_DATE('").concat(transactionISODate, "', 'YYYY-MM-DD')\n                OR ").concat(subsidiary_1.SubsidiaryTaxRegistrationTable, ".").concat(subsidiary_1.SubsidiaryTaxRegistrationFields.ValidUntil, " IS NULL\n            )\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if ((results === null || results === void 0 ? void 0 : results.length) > 0) {
            subsidiaryTaxRegistration.isTaxExempt = results[0][subsidiary_1.SubsidiaryTaxRegistrationFields.isTaxExempt] === "T";
        }
        return subsidiaryTaxRegistration;
    };
    exports.querySubsidiaryTaxRegistration = querySubsidiaryTaxRegistration;
});
