/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/transactionNaturePurposeDAO"], function (require, exports, clientCacheLib_1, transactionNaturePurposeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPurposeIdByExternalId = void 0;
    var getPurposeIdByExternalIdCache = new clientCacheLib_1.ClientCache();
    var getPurposeIdByExternalId = function (externalId) {
        if (!externalId)
            return null;
        return getPurposeIdByExternalIdCache.get({
            key: externalId,
            loader: function () { return (0, transactionNaturePurposeDAO_1.queryPurposeIdByExternalId)(externalId); }
        });
    };
    exports.getPurposeIdByExternalId = getPurposeIdByExternalId;
});
