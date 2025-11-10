/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabTypeOfServiceDAO", "../lib/clientCacheLib"], function (require, exports, cnabTypeOfServiceDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabTypeOfServiceMap = exports.getCnabTypeOfServiceById = void 0;
    var getCnabTypeOfServiceByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabTypeOfServiceMapCache = new clientCacheLib_1.ClientCache();
    var getCnabTypeOfServiceById = function (id) {
        if (!id)
            return null;
        return getCnabTypeOfServiceByIdCache.get({
            key: id,
            loader: function () { return (0, cnabTypeOfServiceDAO_1.queryCnabTypeOfServiceById)(id); }
        });
    };
    exports.getCnabTypeOfServiceById = getCnabTypeOfServiceById;
    var getCnabTypeOfServiceMap = function (requestId) {
        return getCnabTypeOfServiceMapCache.get({
            key: requestId,
            loader: function () { return (0, cnabTypeOfServiceDAO_1.queryCnabTypeOfServiceMap)(); }
        });
    };
    exports.getCnabTypeOfServiceMap = getCnabTypeOfServiceMap;
});
