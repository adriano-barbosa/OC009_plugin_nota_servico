/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/vendorDAO", "../lib/clientCacheLib", "../entrypoints/spa/constants", "../translator/translator", "../const/translationKeys"], function (require, exports, vendorDAO_1, clientCacheLib_1, constants_1, translator_1, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getVendorAdditionalFields = exports.getVendorCarrierInformationByVendorId = exports.getVendorsDataEcsMonitor = exports.getActiveVendorsBySubsidiaryIdAndName = exports.getVendorType = exports.getDefaultPaymentMethodByVendorId = exports.getVendorFederalTaxRegistration = void 0;
    var vendorCache = new clientCacheLib_1.ClientCache();
    var getVendorAdditionalFieldsCache = new clientCacheLib_1.ClientCache();
    var getVendorFederalTaxRegistration = function (vendorId) {
        if (vendorId == null)
            return null;
        return (0, vendorDAO_1.queryFederalTaxRegistrationByVendorId)(vendorId);
    };
    exports.getVendorFederalTaxRegistration = getVendorFederalTaxRegistration;
    var getDefaultPaymentMethodByVendorId = function (vendorId) {
        if (vendorId == null)
            return null;
        return (0, vendorDAO_1.queryDefaultPaymentMethodByVendorId)(vendorId);
    };
    exports.getDefaultPaymentMethodByVendorId = getDefaultPaymentMethodByVendorId;
    var getVendorType = function (vendorId) {
        if (vendorId == null)
            return null;
        return vendorCache.get({
            key: vendorId.toString(),
            loader: function () { return (0, vendorDAO_1.queryVendorType)(vendorId); }
        });
    };
    exports.getVendorType = getVendorType;
    function getActiveVendorsBySubsidiaryIdAndName(subsidiaryId, name) {
        var vendors = (0, vendorDAO_1.queryActiveVendorsBySubsidiaryIdAndName)(subsidiaryId, name);
        if (vendors.length === 101) {
            // If there are more than 100 the last line is updated to inform user on SPA
            vendors[100] = {
                id: constants_1.MoreRecordsId,
                name: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_DROPDOWN_MORE_RECORDS)
            };
        }
        return vendors;
    }
    exports.getActiveVendorsBySubsidiaryIdAndName = getActiveVendorsBySubsidiaryIdAndName;
    var getVendorsDataEcsMonitor = function (vendorIds, vendorFedTaxRegs) {
        if ((!vendorIds || vendorIds.length === 0) && (!vendorFedTaxRegs || vendorFedTaxRegs.length === 0))
            return [];
        return (0, vendorDAO_1.queryVendorsDataEcsMonitor)(vendorIds, vendorFedTaxRegs);
    };
    exports.getVendorsDataEcsMonitor = getVendorsDataEcsMonitor;
    var getVendorCarrierInformationByVendorId = function (vendorId) {
        return (0, vendorDAO_1.queryVendorCarrierInformationByVendorId)(vendorId);
    };
    exports.getVendorCarrierInformationByVendorId = getVendorCarrierInformationByVendorId;
    var getVendorAdditionalFields = function (additionalFields, vendorId) {
        return getVendorAdditionalFieldsCache.get({
            key: vendorId.toString(),
            loader: function () { return (0, vendorDAO_1.queryVendorAdditionalFields)(additionalFields, vendorId); }
        });
    };
    exports.getVendorAdditionalFields = getVendorAdditionalFields;
});
