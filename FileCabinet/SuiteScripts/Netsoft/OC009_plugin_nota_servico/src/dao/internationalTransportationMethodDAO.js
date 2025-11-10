/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../types/internationalTransportationMethod", "./dao"], function (require, exports, clientCacheLib_1, internationalTransportationMethod_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryInternationalTransportationMethodScriptId = void 0;
    var internationalTransportationCache = new clientCacheLib_1.ClientCache();
    function queryInternationalTransportationMethodScriptId(transportationMethodId) {
        if (!transportationMethodId) {
            return null;
        }
        return internationalTransportationCache.get({
            key: transportationMethodId.toString(),
            loader: function () {
                return new dao_1.CustomListWrapper(internationalTransportationMethod_1.InternationalTransportationMethodListId).getCustomListOptionScriptId(transportationMethodId);
            }
        });
    }
    exports.queryInternationalTransportationMethodScriptId = queryInternationalTransportationMethodScriptId;
});
