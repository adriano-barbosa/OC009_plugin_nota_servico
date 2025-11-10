/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/termDAO", "../lib/clientCacheLib"], function (require, exports, termDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTermDataByTransactionId = exports.getTermData = void 0;
    var getTermDataByTransactionIdCache = new clientCacheLib_1.ClientCache();
    var getTermDataCache = new clientCacheLib_1.ClientCache();
    function getTermData(termId) {
        if (!termId)
            return null;
        return getTermDataCache.get({
            key: termId.toString(),
            loader: function () { return (0, termDAO_1.queryTermData)(termId); }
        });
    }
    exports.getTermData = getTermData;
    function getTermDataByTransactionId(transactionId) {
        if (!transactionId)
            return null;
        return getTermDataByTransactionIdCache.get({
            key: transactionId.toString(),
            loader: function () { return (0, termDAO_1.queryTermDataByTransactionId)(transactionId); }
        });
    }
    exports.getTermDataByTransactionId = getTermDataByTransactionId;
});
