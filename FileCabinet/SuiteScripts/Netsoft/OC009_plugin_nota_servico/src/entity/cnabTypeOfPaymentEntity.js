/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/bankDAO", "../dao/cnabTypeOfPaymentDAO", "../lib/clientCacheLib"], function (require, exports, bankDAO_1, cnabTypeOfPaymentDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabTypeOfPaymentMap = exports.getCnabTypeOfPaymentById = exports.createCnabTypeOfPayments = exports.getCnabTypeOfPaymentByExternalId = void 0;
    var getCnabTypeOfPaymentBylIdCache = new clientCacheLib_1.ClientCache();
    var getCnabTypeOfPaymentBylExternalIdCache = new clientCacheLib_1.ClientCache();
    var getCnabTypeOfPaymentMapCache = new clientCacheLib_1.ClientCache();
    var getCnabTypeOfPaymentByExternalId = function (externalId) {
        if (!externalId)
            return null;
        return getCnabTypeOfPaymentBylExternalIdCache.get({
            key: externalId,
            loader: function () { return (0, cnabTypeOfPaymentDAO_1.queryCnabTypeOfPaymentByExternalId)(externalId); }
        });
    };
    exports.getCnabTypeOfPaymentByExternalId = getCnabTypeOfPaymentByExternalId;
    var createCnabTypeOfPayments = function (cnabTypeOfPayments) {
        var cnabTypeOfPaymentsExternalIdMap = (0, cnabTypeOfPaymentDAO_1.queryCnabTypeOfPaymentsExternalIdMap)();
        var banksExternalIdMap = (0, bankDAO_1.queryBanksExternalIdMap)();
        cnabTypeOfPayments.forEach(function (cnabTypeOfPayment) {
            var cnabTypeOfPaymentId = cnabTypeOfPaymentsExternalIdMap[cnabTypeOfPayment.externalId] || null;
            if (cnabTypeOfPaymentId) {
                (0, cnabTypeOfPaymentDAO_1.updateCnabTypeOfPayment)(cnabTypeOfPaymentId, cnabTypeOfPayment, banksExternalIdMap);
            }
            else {
                (0, cnabTypeOfPaymentDAO_1.createCnabTypeOfPayment)(cnabTypeOfPayment, banksExternalIdMap);
            }
        });
    };
    exports.createCnabTypeOfPayments = createCnabTypeOfPayments;
    var getCnabTypeOfPaymentById = function (id) {
        if (!id)
            return null;
        return getCnabTypeOfPaymentBylIdCache.get({
            key: id,
            loader: function () { return (0, cnabTypeOfPaymentDAO_1.queryCnabTypeOfPaymentById)(id); }
        });
    };
    exports.getCnabTypeOfPaymentById = getCnabTypeOfPaymentById;
    var getCnabTypeOfPaymentMap = function (requestId) {
        return getCnabTypeOfPaymentMapCache.get({
            key: requestId,
            loader: function () { return (0, cnabTypeOfPaymentDAO_1.queryCnabTypeOfPaymentMap)(); }
        });
    };
    exports.getCnabTypeOfPaymentMap = getCnabTypeOfPaymentMap;
});
