/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cityDAO", "../lib/clientCacheLib"], function (require, exports, cityDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCityNameById = void 0;
    var getCityNameByIdCache = new clientCacheLib_1.ClientCache();
    function getCityNameById(cityId) {
        if (!cityId)
            return null;
        return getCityNameByIdCache.get({
            key: cityId.toString(),
            loader: function () { return (0, cityDAO_1.queryCityNameById)(cityId); }
        });
    }
    exports.getCityNameById = getCityNameById;
});
