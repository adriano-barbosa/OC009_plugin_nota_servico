/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "../dao/paymentMethodDAO", "../lib/clientCacheLib", "./customerEntity", "./vendorEntity", "../types/invoice"], function (require, exports, log, paymentMethodDAO_1, clientCacheLib_1, customerEntity_1, vendorEntity_1, invoice_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPaymentMethodsExternalIdMap = exports.getPaymentMethodsIdMap = exports.getPaymentMethodByExternalId = exports.getDefaultPaymentMethod = exports.getPaymentMethodById = exports.createDefaultPaymentMethods = exports.getLocalCache = void 0;
    var localCache = new clientCacheLib_1.ClientCache();
    var getPaymentMethodByExternalIdCache = new clientCacheLib_1.ClientCache();
    var getPaymentMethodByIdCache = new clientCacheLib_1.ClientCache();
    var getPaymentMethodsExternalIdMapCache = new clientCacheLib_1.ClientCache();
    var CacheKeys;
    (function (CacheKeys) {
        CacheKeys["EntityId"] = "entityId";
        CacheKeys["PaymentMethodId"] = "paymentMethodId";
        CacheKeys["ExternalId"] = "externalId";
    })(CacheKeys || (CacheKeys = {}));
    var getLocalCache = function () {
        return localCache;
    };
    exports.getLocalCache = getLocalCache;
    var createDefaultPaymentMethods = function (paymentMethods) {
        var existingPaymentMethods = (0, paymentMethodDAO_1.queryExistingPaymentMethods)();
        paymentMethods.forEach(function (method) {
            var paymentMethodExists = false;
            var existingPaymentMethodId = null;
            if (existingPaymentMethods) {
                for (var _i = 0, existingPaymentMethods_1 = existingPaymentMethods; _i < existingPaymentMethods_1.length; _i++) {
                    var paymentMethod = existingPaymentMethods_1[_i];
                    if (paymentMethod.externalId === method.externalId) {
                        paymentMethodExists = true;
                        existingPaymentMethodId = paymentMethod.id;
                    }
                }
            }
            if (!paymentMethodExists) {
                (0, paymentMethodDAO_1.createPaymentMethodRecord)({
                    externalId: method.externalId,
                    name: method.name
                });
                log.audit("Payment Method added", method);
            }
            else {
                (0, paymentMethodDAO_1.updatePaymentMethodName)(existingPaymentMethodId, method.name);
                log.audit("Payment Method name updated", method);
            }
        });
    };
    exports.createDefaultPaymentMethods = createDefaultPaymentMethods;
    var getPaymentMethodById = function (id) {
        if (id == null)
            return null;
        return getPaymentMethodByIdCache.get({
            key: id.toString(),
            loader: function () { return (0, paymentMethodDAO_1.queryPaymentMethodById)(id); }
        });
    };
    exports.getPaymentMethodById = getPaymentMethodById;
    var getDefaultPaymentMethod = function (entityId, recordType) {
        if (entityId == null)
            return null;
        var cache = (0, exports.getLocalCache)();
        if (cache.get({ key: CacheKeys.EntityId }) != entityId) {
            cache.remove(CacheKeys.PaymentMethodId);
            cache.put({ key: CacheKeys.EntityId, value: entityId });
        }
        return cache.get({
            key: CacheKeys.PaymentMethodId,
            loader: function () { return (recordType === invoice_1.InvoiceRecordType ? (0, customerEntity_1.getDefaultPaymentMethodByCustomerId)(entityId) : (0, vendorEntity_1.getDefaultPaymentMethodByVendorId)(entityId)); }
        });
    };
    exports.getDefaultPaymentMethod = getDefaultPaymentMethod;
    var getPaymentMethodByExternalId = function (externalId) {
        return getPaymentMethodByExternalIdCache.get({
            key: externalId,
            loader: function () { return (0, paymentMethodDAO_1.queryPaymentMethodByExternalId)(externalId); }
        });
    };
    exports.getPaymentMethodByExternalId = getPaymentMethodByExternalId;
    var getPaymentMethodsIdMap = function () {
        return (0, paymentMethodDAO_1.queryPaymentMethodsIdMap)();
    };
    exports.getPaymentMethodsIdMap = getPaymentMethodsIdMap;
    var getPaymentMethodsExternalIdMap = function () {
        return getPaymentMethodsExternalIdMapCache.get({
            key: "map",
            loader: function () { return (0, paymentMethodDAO_1.queryPaymentMethodsExternalIdMap)(); }
        });
    };
    exports.getPaymentMethodsExternalIdMap = getPaymentMethodsExternalIdMap;
});
