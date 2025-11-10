/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../lib/clientCacheLib", "../types/paymentFileStatus"], function (require, exports, dao_1, clientCacheLib_1, paymentFileStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPaymentFileStatusExternalIdMapping = exports.queryPaymentFileStatusByScriptId = exports.queryPaymentFileStatusById = void 0;
    var queryFileStatusByIdCache = new clientCacheLib_1.ClientCache();
    var queryPaymentFileStatusById = function (paymentFileStatusId) {
        if (paymentFileStatusId == null)
            return null;
        return queryFileStatusByIdCache.get({
            key: paymentFileStatusId.toString(),
            loader: function () {
                var customListWrapper = new dao_1.CustomListWrapper(paymentFileStatus_1.PaymentFileStatusList);
                return customListWrapper.getCustomListById(paymentFileStatusId);
            }
        });
    };
    exports.queryPaymentFileStatusById = queryPaymentFileStatusById;
    var queryPaymentFileStatusByScriptId = function (paymentFileStatusScriptId) {
        var customListWrapper = new dao_1.CustomListWrapper(paymentFileStatus_1.PaymentFileStatusList);
        return customListWrapper.getCustomListByScriptId(paymentFileStatusScriptId);
    };
    exports.queryPaymentFileStatusByScriptId = queryPaymentFileStatusByScriptId;
    var queryPaymentFileStatusExternalIdMapping = function () {
        var customListWrapper = new dao_1.CustomListWrapper(paymentFileStatus_1.PaymentFileStatusList);
        return customListWrapper.getCustomListExternalIdMapping();
    };
    exports.queryPaymentFileStatusExternalIdMapping = queryPaymentFileStatusExternalIdMapping;
});
