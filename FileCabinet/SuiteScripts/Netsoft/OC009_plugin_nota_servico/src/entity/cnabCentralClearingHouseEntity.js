/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabCentralClearingHouseDAO", "../lib/clientCacheLib"], function (require, exports, cnabCentralClearingHouseDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabCentralClearingHouseMap = exports.getCnabCentralClearingHouseById = void 0;
    var getCnabCentralClearingHouseByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabCentralClearingHouseMapCache = new clientCacheLib_1.ClientCache();
    var getCnabCentralClearingHouseById = function (id) {
        if (!id)
            return null;
        return getCnabCentralClearingHouseByIdCache.get({
            key: id,
            loader: function () { return (0, cnabCentralClearingHouseDAO_1.queryCnabCentralClearingHouseById)(id); }
        });
    };
    exports.getCnabCentralClearingHouseById = getCnabCentralClearingHouseById;
    var getCnabCentralClearingHouseMap = function (requestId) {
        return getCnabCentralClearingHouseMapCache.get({
            key: requestId,
            loader: function () { return (0, cnabCentralClearingHouseDAO_1.queryCnabCentralClearingHouseMap)(); }
        });
    };
    exports.getCnabCentralClearingHouseMap = getCnabCentralClearingHouseMap;
});
