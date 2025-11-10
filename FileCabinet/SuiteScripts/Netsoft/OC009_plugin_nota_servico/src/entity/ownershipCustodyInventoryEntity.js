/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/ownershipCustodyInventoryDAO", "../lib/clientCacheLib"], function (require, exports, ownershipCustodyInventoryDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOwnershipCustodyInventoryScriptIdById = void 0;
    var ownershipCustodyInventoryCache = new clientCacheLib_1.ClientCache();
    var getOwnershipCustodyInventoryScriptIdById = function (id) {
        if (!id)
            return null;
        return ownershipCustodyInventoryCache.get({
            key: id.toString(),
            loader: function () { return (0, ownershipCustodyInventoryDAO_1.queryInventoryOwnershipAndCustodyScriptIdById)(id); }
        });
    };
    exports.getOwnershipCustodyInventoryScriptIdById = getOwnershipCustodyInventoryScriptIdById;
});
