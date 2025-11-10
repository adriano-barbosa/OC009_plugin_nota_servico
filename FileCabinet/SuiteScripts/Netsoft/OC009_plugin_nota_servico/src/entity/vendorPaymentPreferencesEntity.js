/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/vendorPaymentPreferencesDAO", "../lib/clientCacheLib"], function (require, exports, vendorPaymentPreferencesDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getDefaultVendorPaymentPreferencesByVendorId = exports.getCnabVendorPaymentPreferencesMap = exports.updateOthersDefaultPaymentPreferenceByVendor = exports.getOthersDefaultPaymentPreferenceByVendor = exports.getVendorPaymentPreferencePixKeysByVendor = exports.getVendorPaymentPreferenceByVendorAndAccountNumber = void 0;
    var vendorPaymentPreferencesCache = new clientCacheLib_1.ClientCache();
    var getVendorPaymentPreferenceByVendorAndAccountNumber = function (vendorId, accountNumber, bank, branchNumber, excludedPaymentPreferenceId) {
        if (!vendorId || !accountNumber || !bank || !branchNumber)
            return null;
        return (0, vendorPaymentPreferencesDAO_1.queryVendorPaymentPreferenceByVendorAndAccountNumber)(vendorId, accountNumber, bank, branchNumber, excludedPaymentPreferenceId);
    };
    exports.getVendorPaymentPreferenceByVendorAndAccountNumber = getVendorPaymentPreferenceByVendorAndAccountNumber;
    var getVendorPaymentPreferencePixKeysByVendor = function (vendorId, excludedPaymentPreferenceId) {
        if (!vendorId)
            return null;
        return (0, vendorPaymentPreferencesDAO_1.queryVendorPaymentPreferencePixKeysCountByVendor)(vendorId, excludedPaymentPreferenceId);
    };
    exports.getVendorPaymentPreferencePixKeysByVendor = getVendorPaymentPreferencePixKeysByVendor;
    var getOthersDefaultPaymentPreferenceByVendor = function (vendorId, excludedPaymentPreferenceId) {
        return (0, vendorPaymentPreferencesDAO_1.queryOthersDefaultPaymentPreferenceByVendor)(vendorId, excludedPaymentPreferenceId);
    };
    exports.getOthersDefaultPaymentPreferenceByVendor = getOthersDefaultPaymentPreferenceByVendor;
    var updateOthersDefaultPaymentPreferenceByVendor = function (vendorId, excludedPaymentPreferenceId) {
        var othersDefaultPaymentPreference = (0, exports.getOthersDefaultPaymentPreferenceByVendor)(vendorId, excludedPaymentPreferenceId);
        (0, vendorPaymentPreferencesDAO_1.unsetDefaultFlagForPaymentPreferencesByVendor)(othersDefaultPaymentPreference);
    };
    exports.updateOthersDefaultPaymentPreferenceByVendor = updateOthersDefaultPaymentPreferenceByVendor;
    var getCnabVendorPaymentPreferencesMap = function (ids) {
        return (0, vendorPaymentPreferencesDAO_1.queryCnabVendorPaymentPreferencesMap)(ids);
    };
    exports.getCnabVendorPaymentPreferencesMap = getCnabVendorPaymentPreferencesMap;
    var getDefaultVendorPaymentPreferencesByVendorId = function (vendorId) {
        if (!vendorId)
            return null;
        return vendorPaymentPreferencesCache.get({
            key: vendorId.toString(),
            loader: function () { return (0, vendorPaymentPreferencesDAO_1.queryDefaultVendorPaymentPreferences)(vendorId); }
        });
    };
    exports.getDefaultVendorPaymentPreferencesByVendorId = getDefaultVendorPaymentPreferencesByVendorId;
});
