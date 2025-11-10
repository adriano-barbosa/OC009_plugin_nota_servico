/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../lib/stringFormatterLib", "../enum/ecsEnum", "../types/address", "../types/entity", "../types/paymentMethod", "../types/vendor"], function (require, exports, query, dao_1, stringFormatterLib_1, ecsEnum_1, address_1, entity_1, paymentMethod_1, vendor_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryVendorAdditionalFields = exports.queryVendorCarrierInformationByVendorId = exports.queryVendorsDataEcsMonitor = exports.queryActiveVendorsBySubsidiaryIdAndName = exports.queryVendorType = exports.queryVendor = exports.queryDefaultPaymentMethodByVendorId = exports.queryFederalTaxRegistrationByVendorId = void 0;
    var queryFederalTaxRegistrationByVendorId = function (vendorId) {
        if (vendorId == null)
            return null;
        var federalTaxRegistration = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.VENDOR);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: vendor_1.VendorFields.FederalTaxRegistration
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: vendor_1.VendorFields.Id,
            operator: query.Operator.EQUAL,
            values: [vendorId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result === null || result === void 0 ? void 0 : result[0]) {
            federalTaxRegistration = result[0][vendor_1.VendorFields.FederalTaxRegistration];
        }
        return federalTaxRegistration;
    };
    exports.queryFederalTaxRegistrationByVendorId = queryFederalTaxRegistrationByVendorId;
    var queryDefaultPaymentMethodByVendorId = function (vendorId) {
        if (vendorId == null)
            return null;
        var defaultPaymentMethod = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.VENDOR);
        var paymentMethodJoin = queryWrapper.query.join({ fieldId: vendor_1.VendorFields.DefaultPaymentMethod });
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: vendor_1.VendorFields.DefaultPaymentMethod
            }),
            paymentMethodJoin.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: vendor_1.VendorFields.Id,
            operator: query.Operator.EQUAL,
            values: [vendorId]
        });
        var result = (0, exports.queryVendor)(queryWrapper, condition, columns);
        if (result && result.length > 0) {
            defaultPaymentMethod = {
                id: result[0][vendor_1.VendorFields.DefaultPaymentMethod],
                externalId: result[0][paymentMethod_1.PaymentMethodFields.ExternalId]
            };
        }
        return defaultPaymentMethod;
    };
    exports.queryDefaultPaymentMethodByVendorId = queryDefaultPaymentMethodByVendorId;
    var queryVendor = function (queryWrapper, conditions, columns) {
        return queryWrapper.run(conditions, columns);
    };
    exports.queryVendor = queryVendor;
    var queryVendorType = function (vendorId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(vendor_1.VendorFields.Type, "\n        FROM\n            ").concat(vendor_1.VendorTable, " (NOLOCK)\n        WHERE\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = ").concat(vendorId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][vendor_1.VendorFields.Type] === "T" ? vendor_1.VendorType.Individual : vendor_1.VendorType.Company;
        }
        return null;
    };
    exports.queryVendorType = queryVendorType;
    var queryActiveVendorsBySubsidiaryIdAndName = function (subsidiaryId, name) {
        if (!subsidiaryId) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var nameFieldExpression = "\n        COALESCE(\n            ".concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.CompanyName, ", \n            ").concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.FirstName, " || ' ' || ").concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.MiddleName, " || ' ' || ").concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.LastName, "\n        )\n    ");
        // Gets top 100 plus 1 to check if there are more than 100 records
        return queryWrapper.runSuiteQL("\n        SELECT\n            TOP 101\n            ".concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.Id, " AS id,\n            ").concat(nameFieldExpression, " AS name\n        FROM \n            ").concat(query.Type.VENDOR, "\n        JOIN\n            ").concat(entity_1.VendorSubsidiaryRelationshipTable, " ON \n            ").concat(entity_1.VendorSubsidiaryRelationshipTable, ".").concat(entity_1.VendorSubsidiaryRelationshipFields.Entity, " = ").concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.Id, " AND \n            ").concat(entity_1.VendorSubsidiaryRelationshipTable, ".").concat(entity_1.VendorSubsidiaryRelationshipFields.Subsidiary, " = ").concat(subsidiaryId, "\n        WHERE \n            ").concat(query.Type.VENDOR, ".").concat(vendor_1.VendorFields.IsInactive, " = 'F' AND\n            UPPER(").concat(nameFieldExpression, ") LIKE '").concat(name.trim().toUpperCase(), "%'\n        ORDER BY\n            name\n    "));
    };
    exports.queryActiveVendorsBySubsidiaryIdAndName = queryActiveVendorsBySubsidiaryIdAndName;
    var queryVendorsDataEcsMonitor = function (vendorIds, vendorFedTaxRegs) {
        if ((!vendorIds || vendorIds.length === 0) && (!vendorFedTaxRegs || vendorFedTaxRegs.length === 0))
            return [];
        var vendorsData = [];
        var whereClause = "";
        if (vendorIds && vendorIds.length > 0) {
            whereClause = "".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " IN ('").concat(vendorIds.join("','"), "')");
        }
        else {
            whereClause = "REGEXP_REPLACE(".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FederalTaxRegistration, ", '[^0-9]+', '') IN ('").concat(vendorFedTaxRegs.join("','"), "')");
        }
        var sqlQuery = "\n        SELECT\n            ".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, ",\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FederalTaxRegistration, ",\n        FROM \n            ").concat(vendor_1.VendorTable, " (NOLOCK)\n        WHERE  ").concat(whereClause);
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        results.forEach(function (result) {
            vendorsData.push({
                id: result[vendor_1.VendorFields.Id],
                federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(result[vendor_1.VendorFields.FederalTaxRegistration] || ""),
                personType: ecsEnum_1.PersonTypeEnum.Vendor
            });
        });
        return vendorsData;
    };
    exports.queryVendorsDataEcsMonitor = queryVendorsDataEcsMonitor;
    var queryVendorCarrierInformationByVendorId = function (vendorId) {
        if (!vendorId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n            COALESCE(\n                ".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.CompanyName, ", \n                ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FirstName, " || ' ' || ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.MiddleName, " || ' ' || ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.LastName, "\n            ) as name,\n\t\t\t").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.FederalTaxRegistration, ",\n\t\t\t").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.StateTaxRegistration, ",\n\t\t\tvendorAddress.").concat(address_1.AddressFields.Street, ",\n\t\t\tvendorAddress.").concat(address_1.AddressFields.Number, ",\n\t\t\tvendorAddress.").concat(address_1.AddressFields.CityBRL, ",\n\t\t\tvendorAddress.").concat(address_1.AddressFields.State, ",\n        FROM\n            ").concat(vendor_1.VendorTable, " (NOLOCK)\n        LEFT JOIN ").concat(address_1.EntityAddressTable, " (NOLOCK) vendorAddress ON\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.DefaultShippingAddress, " = vendorAddress.").concat(address_1.AddressFields.Id, "\n        WHERE\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = ").concat(vendorId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        var vendorCarrierInformation = null;
        if (queryResult && queryResult.length > 0) {
            var street = queryResult[0][address_1.AddressFields.Street] || "";
            var addressNumber = queryResult[0][address_1.AddressFields.Number] || "";
            vendorCarrierInformation = {
                name: queryResult[0]["name"],
                federalTaxRegistration: queryResult[0][vendor_1.VendorFields.FederalTaxRegistration],
                address: "".concat(street).concat(street && addressNumber ? ", " : "").concat(addressNumber),
                stateTaxRegistration: queryResult[0][vendor_1.VendorFields.StateTaxRegistration],
                cityBrl: queryResult[0][address_1.AddressFields.CityBRL],
                state: queryResult[0][address_1.AddressFields.State]
            };
        }
        return vendorCarrierInformation;
    };
    exports.queryVendorCarrierInformationByVendorId = queryVendorCarrierInformationByVendorId;
    var queryVendorAdditionalFields = function (additionalFields, vendorId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var vendorAdditionalFields = {};
        if (!vendorId || !additionalFields || additionalFields.length === 0) {
            return vendorAdditionalFields;
        }
        var results = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(additionalFields.toString(), "\n        FROM\n            ").concat(vendor_1.VendorTable, "\n        WHERE\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, " = ").concat(vendorId, "\n    "));
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            for (var _a = 0, additionalFields_1 = additionalFields; _a < additionalFields_1.length; _a++) {
                var additionalField = additionalFields_1[_a];
                vendorAdditionalFields[additionalField] = result[additionalField];
            }
        }
        return vendorAdditionalFields;
    };
    exports.queryVendorAdditionalFields = queryVendorAdditionalFields;
});
