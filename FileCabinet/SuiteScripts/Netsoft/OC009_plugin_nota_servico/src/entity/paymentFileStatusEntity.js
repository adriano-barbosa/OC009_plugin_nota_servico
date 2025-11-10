/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/paymentFileStatusDAO"], function (require, exports, clientCacheLib_1, paymentFileStatusDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPaymentFileStatusExternalIdMapping = exports.getPaymentFileStatusByScriptId = exports.getPaymentFileStatusById = void 0;
    var paymentFileStatusByIdCache = new clientCacheLib_1.ClientCache();
    var paymentFileStatusByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getPaymentFileStatusById = function (paymentFileStatusId) {
        if (!paymentFileStatusId) {
            return null;
        }
        return paymentFileStatusByIdCache.get({
            key: paymentFileStatusId.toString(),
            loader: function () { return (0, paymentFileStatusDAO_1.queryPaymentFileStatusById)(paymentFileStatusId); }
        });
    };
    exports.getPaymentFileStatusById = getPaymentFileStatusById;
    var getPaymentFileStatusByScriptId = function (paymentFileStatus) {
        return paymentFileStatusByScriptIdCache.get({
            key: paymentFileStatus,
            loader: function () { return (0, paymentFileStatusDAO_1.queryPaymentFileStatusByScriptId)(paymentFileStatus); }
        });
    };
    exports.getPaymentFileStatusByScriptId = getPaymentFileStatusByScriptId;
    var getPaymentFileStatusExternalIdMapping = function () {
        return (0, paymentFileStatusDAO_1.queryPaymentFileStatusExternalIdMapping)();
    };
    exports.getPaymentFileStatusExternalIdMapping = getPaymentFileStatusExternalIdMapping;
});
