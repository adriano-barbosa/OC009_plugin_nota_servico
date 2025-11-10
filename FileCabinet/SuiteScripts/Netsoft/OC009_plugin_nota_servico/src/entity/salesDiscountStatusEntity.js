/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/salesDiscountStatusDAO", "../translator/translator", "../const/translationKeys", "../types/salesDiscountStatus"], function (require, exports, clientCacheLib_1, salesDiscountStatusDAO_1, translator_1, translationKeys_1, salesDiscountStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountStatusIdByScriptId = exports.getSalesDiscountStatusDetails = exports.getSalesDiscountStatusByScriptId = exports.getSalesDiscountStatusExternalIdMapping = void 0;
    var salesDiscountStatusByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getSalesDiscountStatusIdByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getSalesDiscountStatusExternalIdMapping = function () {
        return (0, salesDiscountStatusDAO_1.querySalesDiscountStatusExternalIdMapping)();
    };
    exports.getSalesDiscountStatusExternalIdMapping = getSalesDiscountStatusExternalIdMapping;
    var getSalesDiscountStatusByScriptId = function (salesDiscountStatusScriptId) {
        return salesDiscountStatusByScriptIdCache.get({
            key: salesDiscountStatusScriptId,
            loader: function () { return (0, salesDiscountStatusDAO_1.querySalesDiscountStatusByScriptId)(salesDiscountStatusScriptId); }
        });
    };
    exports.getSalesDiscountStatusByScriptId = getSalesDiscountStatusByScriptId;
    var getSalesDiscountStatusDetails = function (salesDiscountStatusScriptId, errorDescription) {
        var _a;
        if (errorDescription === void 0) { errorDescription = ""; }
        var salesDiscountStatusMapping = (_a = {},
            _a[salesDiscountStatus_1.SalesDiscountStatusOptions.Pending] = translationKeys_1.TranslationKeys.BRL_SLDISC_STATUS_DETAILS_PENDING_MSG,
            _a[salesDiscountStatus_1.SalesDiscountStatusOptions.ApplyingDiscount] = translationKeys_1.TranslationKeys.BRL_SLDISC_STATUS_DETAILS_APPLYING_DISCOUNT_MSG,
            _a[salesDiscountStatus_1.SalesDiscountStatusOptions.DiscountApplied] = translationKeys_1.TranslationKeys.BRL_SLDISC_STATUS_DETAILS_DISCOUNT_APPLIED_MSG,
            _a[salesDiscountStatus_1.SalesDiscountStatusOptions.Failed] = translationKeys_1.TranslationKeys.BRL_SLDISC_STATUS_DETAILS_FAILED_MSG,
            _a);
        return (0, translator_1.translate)(salesDiscountStatusMapping[salesDiscountStatusScriptId], [errorDescription]);
    };
    exports.getSalesDiscountStatusDetails = getSalesDiscountStatusDetails;
    function getSalesDiscountStatusIdByScriptId(scriptid) {
        return getSalesDiscountStatusIdByScriptIdCache.get({
            key: scriptid,
            loader: function () { return (0, salesDiscountStatusDAO_1.querySalesDiscountStatusIdByScriptId)(scriptid); }
        });
    }
    exports.getSalesDiscountStatusIdByScriptId = getSalesDiscountStatusIdByScriptId;
});
