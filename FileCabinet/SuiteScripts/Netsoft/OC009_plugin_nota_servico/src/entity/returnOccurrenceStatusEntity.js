/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/returnOccurrenceStatusDAO", "../lib/clientCacheLib"], function (require, exports, returnOccurrenceStatusDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getReturnOccurrenceStatusByScriptId = void 0;
    var returnOccurrenceStatusCache = new clientCacheLib_1.ClientCache();
    var getReturnOccurrenceStatusByScriptId = function (cnabDeliveryFileStatusScriptId) {
        return returnOccurrenceStatusCache.get({
            key: cnabDeliveryFileStatusScriptId,
            loader: function () { return (0, returnOccurrenceStatusDAO_1.queryReturnOccurrenceStatusByScriptId)(cnabDeliveryFileStatusScriptId); }
        });
    };
    exports.getReturnOccurrenceStatusByScriptId = getReturnOccurrenceStatusByScriptId;
});
