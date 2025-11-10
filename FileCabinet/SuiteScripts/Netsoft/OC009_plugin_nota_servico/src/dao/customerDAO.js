/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "../types/city", "./dao", "../lib/stringFormatterLib", "../enum/ecsEnum", "../types/customer", "../types/paymentMethod"], function (require, exports, query, city_1, dao_1, stringFormatterLib_1, ecsEnum_1, customer_1, paymentMethod_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCustomerAdditionalFields = exports.queryCustomersDataEcsMonitor = exports.queryCustomerBillingAddress = exports.queryActiveCustomersBySubsidiaryIdAndName = exports.queryCustomer = exports.queryDefaultPaymentMethodByCustomerId = exports.queryFederalTaxRegistrationByCustomerId = void 0;
    var queryFederalTaxRegistrationByCustomerId = function (customerId) {
        if (customerId == null)
            return null;
        var federalTaxRegistration = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.CUSTOMER);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: customer_1.CustomerFields.FederalTaxRegistration
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [customerId]
        });
        var result = (0, exports.queryCustomer)(queryWrapper, condition, columns);
        if (result === null || result === void 0 ? void 0 : result[0]) {
            federalTaxRegistration = result[0][customer_1.CustomerFields.FederalTaxRegistration];
        }
        return federalTaxRegistration;
    };
    exports.queryFederalTaxRegistrationByCustomerId = queryFederalTaxRegistrationByCustomerId;
    var queryDefaultPaymentMethodByCustomerId = function (customerId) {
        if (customerId == null)
            return null;
        var defaultPaymentMethod = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.CUSTOMER);
        var paymentMethodJoin = queryWrapper.query.join({ fieldId: customer_1.CustomerFields.DefaultPaymentMethod });
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: customer_1.CustomerFields.DefaultPaymentMethod
            }),
            paymentMethodJoin.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: customer_1.CustomerFields.Id,
            operator: query.Operator.EQUAL,
            values: [customerId]
        });
        var result = (0, exports.queryCustomer)(queryWrapper, condition, columns);
        if (result && result.length > 0) {
            defaultPaymentMethod = {
                id: result[0][customer_1.CustomerFields.DefaultPaymentMethod],
                externalId: result[0][paymentMethod_1.PaymentMethodFields.ExternalId]
            };
        }
        return defaultPaymentMethod;
    };
    exports.queryDefaultPaymentMethodByCustomerId = queryDefaultPaymentMethodByCustomerId;
    var queryCustomer = function (queryWrapper, conditions, columns) {
        return queryWrapper.run(conditions, columns);
    };
    exports.queryCustomer = queryCustomer;
    var queryActiveCustomersBySubsidiaryIdAndName = function (subsidiaryId, name) {
        if (!subsidiaryId) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var nameFieldExpression = "\n        COALESCE(\n            ".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, ", \n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, " || ' ' || ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.MiddleName, " || ' ' || ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, "\n        )\n    ");
        return queryWrapper.runSuiteQL("\n        SELECT\n            TOP 101\n            ".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " AS id, \n            ").concat(nameFieldExpression, " AS name\n        FROM \n            ").concat(customer_1.CustomerTable, "\n        JOIN\n            ").concat(customer_1.CustomerSubsidiaryRelationshipTable, " ON \n            ").concat(customer_1.CustomerSubsidiaryRelationshipTable, ".").concat(customer_1.CustomerSubsidiaryRelationshipFields.Entity, " = ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " AND \n            ").concat(customer_1.CustomerSubsidiaryRelationshipTable, ".").concat(customer_1.CustomerSubsidiaryRelationshipFields.Subsidiary, " = ").concat(subsidiaryId, "\n        WHERE \n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.IsInactive, " = 'F' AND\n            UPPER(").concat(nameFieldExpression, ") LIKE '").concat(name.trim().toUpperCase(), "%'\n        ORDER BY\n            name\n    "));
    };
    exports.queryActiveCustomersBySubsidiaryIdAndName = queryActiveCustomersBySubsidiaryIdAndName;
    var queryCustomerBillingAddress = function (customerId) {
        var customerAddress = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQuery = "\n        SELECT \n            ".concat(customer_1.CustomerAddressFields.Address1, ",\n            ").concat(customer_1.CustomerAddressFields.Address2, ",\n            ").concat(customer_1.CustomerAddressFields.Address3, ",\n            ").concat(customer_1.CustomerAddressFields.ZipCode, ",\n            ").concat(city_1.CityTable, ".").concat(city_1.CityFields.Name, " as cityname\n        FROM \n            ").concat(customer_1.CustomerTable, "\n        JOIN\n            ").concat(customer_1.CustomerAddressTable, " ON ").concat(customer_1.CustomerAddressTable, ".").concat(customer_1.CustomerAddressFields.Id, " = ").concat(customer_1.CustomerFields.DefaultBillingAddress, "\n        JOIN\n            ").concat(city_1.CityTable, " ON ").concat(city_1.CityTable, ".").concat(city_1.CityFields.Id, " = ").concat(customer_1.CustomerAddressTable, ".").concat(customer_1.CustomerAddressFields.City, " \n        WHERE \n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " = ").concat(customerId, "\n    ");
        var queryResults = queryWrapper.runSuiteQL(suiteQuery);
        if (queryResults && queryResults.length > 0) {
            customerAddress = {
                street: queryResults[0][customer_1.CustomerAddressFields.Address1],
                neighborhood: queryResults[0][customer_1.CustomerAddressFields.Address2],
                addressNumber: queryResults[0][customer_1.CustomerAddressFields.Address3],
                city: queryResults[0]["cityname"],
                zipCode: queryResults[0][customer_1.CustomerAddressFields.ZipCode]
            };
        }
        return customerAddress;
    };
    exports.queryCustomerBillingAddress = queryCustomerBillingAddress;
    var queryCustomersDataEcsMonitor = function (customerIds, customerFedTaxRegs) {
        if ((!customerIds || customerIds.length === 0) && (!customerFedTaxRegs || customerFedTaxRegs.length === 0))
            return [];
        var customersData = [];
        var whereClause = "";
        if (customerIds && customerIds.length > 0) {
            whereClause = "".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " IN ('").concat(customerIds.join("','"), "')");
        }
        else {
            whereClause = "REGEXP_REPLACE(".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration, ", '[^0-9]+', '') IN ('").concat(customerFedTaxRegs.join("','"), "')");
        }
        var sqlQuery = "\n        SELECT\n            ".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, ",\n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration, ",\n        FROM \n            ").concat(customer_1.CustomerTable, " (NOLOCK)\n        WHERE ").concat(whereClause);
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        results.forEach(function (result) {
            customersData.push({
                id: result[customer_1.CustomerFields.Id],
                federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(result[customer_1.CustomerFields.FederalTaxRegistration] || ""),
                personType: ecsEnum_1.PersonTypeEnum.Customer
            });
        });
        return customersData;
    };
    exports.queryCustomersDataEcsMonitor = queryCustomersDataEcsMonitor;
    var queryCustomerAdditionalFields = function (additionalFields, customerId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var customerAdditionalFields = {};
        if (!customerId || !additionalFields || additionalFields.length === 0) {
            return customerAdditionalFields;
        }
        var results = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(additionalFields.toString(), "\n        FROM\n            ").concat(customer_1.CustomerTable, "\n        WHERE\n            ").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Id, " = ").concat(customerId, "\n    "));
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            for (var _a = 0, additionalFields_1 = additionalFields; _a < additionalFields_1.length; _a++) {
                var additionalField = additionalFields_1[_a];
                customerAdditionalFields[additionalField] = result[additionalField];
            }
        }
        return customerAdditionalFields;
    };
    exports.queryCustomerAdditionalFields = queryCustomerAdditionalFields;
});
