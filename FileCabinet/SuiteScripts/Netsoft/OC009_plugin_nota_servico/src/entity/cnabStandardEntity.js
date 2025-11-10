/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabStandardDAO", "../lib/clientCacheLib"], function (require, exports, cnabStandardDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabStandardScriptIdById = void 0;
    var cnabStandardCache = new clientCacheLib_1.ClientCache();
    var getCnabStandardScriptIdById = function (id) {
        return cnabStandardCache.get({
            key: id.toString(),
            loader: function () { return (0, cnabStandardDAO_1.queryCnabStandardScriptIdById)(id); }
        });
    };
    exports.getCnabStandardScriptIdById = getCnabStandardScriptIdById;
});
