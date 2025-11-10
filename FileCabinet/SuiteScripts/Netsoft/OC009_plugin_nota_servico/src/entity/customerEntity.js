/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/customerDAO", "../entrypoints/spa/constants", "../translator/translator", "../const/translationKeys", "../lib/clientCacheLib"], function (require, exports, customerDAO_1, constants_1, translator_1, translationKeys_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCustomerAdditionalFields = exports.getCustomersDataEcsMonitor = exports.getCustomerBillingAddress = exports.getActiveCustomersBySubsidiaryIdAndName = exports.getDefaultPaymentMethodByCustomerId = exports.getFederalTaxRegistrationByCustomerId = void 0;
    var getCustomerAdditionalFieldsCache = new clientCacheLib_1.ClientCache();
    var getFederalTaxRegistrationByCustomerId = function (customerId) {
        if (customerId == null)
            return null;
        return (0, customerDAO_1.queryFederalTaxRegistrationByCustomerId)(customerId);
    };
    exports.getFederalTaxRegistrationByCustomerId = getFederalTaxRegistrationByCustomerId;
    var getDefaultPaymentMethodByCustomerId = function (customerId) {
        if (customerId == null)
            return null;
        return (0, customerDAO_1.queryDefaultPaymentMethodByCustomerId)(customerId);
    };
    exports.getDefaultPaymentMethodByCustomerId = getDefaultPaymentMethodByCustomerId;
    function getActiveCustomersBySubsidiaryIdAndName(subsidiaryId, name) {
        var customers = (0, customerDAO_1.queryActiveCustomersBySubsidiaryIdAndName)(subsidiaryId, name);
        if (customers.length === 101) {
            // If there are more than 100 the last line is updated to inform user on SPA
            customers[100] = {
                id: constants_1.MoreRecordsId,
                name: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_DROPDOWN_MORE_RECORDS)
            };
        }
        return customers;
    }
    exports.getActiveCustomersBySubsidiaryIdAndName = getActiveCustomersBySubsidiaryIdAndName;
    function getCustomerBillingAddress(customerId) {
        return (0, customerDAO_1.queryCustomerBillingAddress)(customerId);
    }
    exports.getCustomerBillingAddress = getCustomerBillingAddress;
    var getCustomersDataEcsMonitor = function (customerIds, customerFedTaxRegs) {
        if ((!customerIds || customerIds.length === 0) && (!customerFedTaxRegs || customerFedTaxRegs.length === 0))
            return [];
        return (0, customerDAO_1.queryCustomersDataEcsMonitor)(customerIds, customerFedTaxRegs);
    };
    exports.getCustomersDataEcsMonitor = getCustomersDataEcsMonitor;
    var getCustomerAdditionalFields = function (additionalFields, customerId) {
        return getCustomerAdditionalFieldsCache.get({
            key: customerId.toString(),
            loader: function () { return (0, customerDAO_1.queryCustomerAdditionalFields)(additionalFields, customerId); }
        });
    };
    exports.getCustomerAdditionalFields = getCustomerAdditionalFields;
});
