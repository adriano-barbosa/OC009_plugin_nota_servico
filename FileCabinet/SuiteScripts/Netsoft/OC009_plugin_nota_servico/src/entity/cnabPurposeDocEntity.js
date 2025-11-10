/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabPurposeDocDAO", "../lib/clientCacheLib"], function (require, exports, cnabPurposeDocDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabPurposeDocMap = exports.getCnabPurposeDocById = void 0;
    var getCnabPurposeDocByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabPurposeDocMapCache = new clientCacheLib_1.ClientCache();
    var getCnabPurposeDocById = function (id) {
        if (!id)
            return null;
        return getCnabPurposeDocByIdCache.get({
            key: id,
            loader: function () { return (0, cnabPurposeDocDAO_1.queryCnabPurposeDocById)(id); }
        });
    };
    exports.getCnabPurposeDocById = getCnabPurposeDocById;
    var getCnabPurposeDocMap = function (requestId) {
        return getCnabPurposeDocMapCache.get({
            key: requestId,
            loader: function () { return (0, cnabPurposeDocDAO_1.queryCnabPurposeDocMap)(); }
        });
    };
    exports.getCnabPurposeDocMap = getCnabPurposeDocMap;
});
