/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/cnabDeliveryFileStatusDAO"], function (require, exports, clientCacheLib_1, cnabDeliveryFileStatusDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabDeliveryFileStatusScriptIdById = exports.getCnabDeliveryFileStatusByScriptId = void 0;
    var cnabDeliveryFileStatusByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getCnabDeliveryFileStatusByScriptId = function (cnabDeliveryFileStatus) {
        return cnabDeliveryFileStatusByScriptIdCache.get({
            key: cnabDeliveryFileStatus,
            loader: function () { return (0, cnabDeliveryFileStatusDAO_1.queryCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus); }
        });
    };
    exports.getCnabDeliveryFileStatusByScriptId = getCnabDeliveryFileStatusByScriptId;
    var getCnabDeliveryFileStatusScriptIdById = function (id) {
        return (0, cnabDeliveryFileStatusDAO_1.queryCnabDeliveryFileStatusScriptIdById)(id);
    };
    exports.getCnabDeliveryFileStatusScriptIdById = getCnabDeliveryFileStatusScriptIdById;
});
