/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabPurposeTedDAO", "../lib/clientCacheLib"], function (require, exports, cnabPurposeTedDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabPurposeTedMap = exports.getCnabPurposeTedById = void 0;
    var getCnabPurposeTedByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabPurposeTedMapCache = new clientCacheLib_1.ClientCache();
    var getCnabPurposeTedById = function (id) {
        if (!id)
            return null;
        return getCnabPurposeTedByIdCache.get({
            key: id,
            loader: function () { return (0, cnabPurposeTedDAO_1.queryCnabPurposeTedById)(id); }
        });
    };
    exports.getCnabPurposeTedById = getCnabPurposeTedById;
    var getCnabPurposeTedMap = function (requestId) {
        return getCnabPurposeTedMapCache.get({
            key: requestId,
            loader: function () { return (0, cnabPurposeTedDAO_1.queryCnabPurposeTedMap)(); }
        });
    };
    exports.getCnabPurposeTedMap = getCnabPurposeTedMap;
});
