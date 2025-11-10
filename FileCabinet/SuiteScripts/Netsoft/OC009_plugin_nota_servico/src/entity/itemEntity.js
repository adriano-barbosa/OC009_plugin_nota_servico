/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/itemDAO", "../lib/clientCacheLib", "./accountEntity"], function (require, exports, itemDAO_1, clientCacheLib_1, accountEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getItemAdditionalFields = exports.hasInventoryDetail = exports.getGoodsItemByInternalIds = exports.getGoodsItemByInternalId = exports.isAssemblyItem = exports.isInventoryItem = exports.getItemIdByExternalId = exports.getItemByInternalId = exports.getFinanceChargeItemAccounts = exports.hasDefaultItem = exports.createDiscountItems = exports.createDefaultFinanceChargeItems = void 0;
    var getGoodsItemByInternalIdCache = new clientCacheLib_1.ClientCache();
    var getGoodsItemByInternalIdsCache = new clientCacheLib_1.ClientCache();
    function createDefaultFinanceChargeItems(defaultItems) {
        var existingItems = (0, itemDAO_1.queryDefaultItemsExternalIds)((0, itemDAO_1.queryDefaultFinanceChargeItems)());
        defaultItems.forEach(function (item) {
            if (!hasDefaultItem(item.externalId, existingItems)) {
                (0, itemDAO_1.createFinanceChargeItem)(item);
            }
            else {
                var itemId = (0, itemDAO_1.queryItemIdByExternalId)(item.externalId);
                (0, itemDAO_1.updateFinanceChargeItemTranslations)(itemId, item, true);
            }
        });
    }
    exports.createDefaultFinanceChargeItems = createDefaultFinanceChargeItems;
    function createDiscountItems(defaultItems) {
        var existingItems = (0, itemDAO_1.queryDefaultItemsExternalIds)((0, itemDAO_1.queryDefaultDiscountItems)());
        defaultItems.forEach(function (item) {
            if (!hasDefaultItem(item.externalId, existingItems)) {
                (0, itemDAO_1.createDiscountItem)(item, (0, accountEntity_1.getFirstExpenseAccount)());
            }
            else {
                var itemId = (0, itemDAO_1.queryItemIdByExternalId)(item.externalId);
                (0, itemDAO_1.updateDiscountItemTranslations)(itemId, item, true);
            }
        });
    }
    exports.createDiscountItems = createDiscountItems;
    function hasDefaultItem(externalId, existingItemsExternalIds) {
        if (existingItemsExternalIds === void 0) { existingItemsExternalIds = []; }
        return existingItemsExternalIds.indexOf(externalId) > -1;
    }
    exports.hasDefaultItem = hasDefaultItem;
    var getFinanceChargeItemAccounts = function (fineItemId, interestItemId) {
        return (0, itemDAO_1.queryFinanceChargeItemAccounts)(fineItemId, interestItemId);
    };
    exports.getFinanceChargeItemAccounts = getFinanceChargeItemAccounts;
    var getItemByInternalId = function (internalId) {
        return (0, itemDAO_1.queryItemByInternalId)(internalId);
    };
    exports.getItemByInternalId = getItemByInternalId;
    var getItemIdByExternalId = function (externalId) {
        return (0, itemDAO_1.queryItemIdByExternalId)(externalId);
    };
    exports.getItemIdByExternalId = getItemIdByExternalId;
    var isInventoryItem = function (itemType) {
        return itemType === "InvtPart" || itemType === "Group" || itemType === "Kit";
    };
    exports.isInventoryItem = isInventoryItem;
    var isAssemblyItem = function (itemType) {
        return itemType === "Assembly";
    };
    exports.isAssemblyItem = isAssemblyItem;
    var getGoodsItemByInternalId = function (internalId) {
        if (!internalId) {
            return null;
        }
        return getGoodsItemByInternalIdCache.get({
            key: internalId.toString(),
            loader: function () { return (0, itemDAO_1.queryGoodsItemByInternalId)(internalId); }
        });
    };
    exports.getGoodsItemByInternalId = getGoodsItemByInternalId;
    var getGoodsItemByInternalIds = function (internalIds) {
        if (!internalIds || internalIds.length === 0) {
            return {};
        }
        return getGoodsItemByInternalIdsCache.get({
            key: internalIds.toString(),
            loader: function () { return (0, itemDAO_1.queryGoodsItemByInternalIds)(internalIds); }
        });
    };
    exports.getGoodsItemByInternalIds = getGoodsItemByInternalIds;
    var hasInventoryDetail = function (itemElement) {
        return ((0, exports.isInventoryItem)(itemElement.itemType) || (0, exports.isAssemblyItem)(itemElement.itemType)) && (itemElement.isLotItem || itemElement.isSerialItem);
    };
    exports.hasInventoryDetail = hasInventoryDetail;
    var getItemAdditionalFields = function (additionalFields, itemIds) {
        return (0, itemDAO_1.queryItemAdditionalFields)(additionalFields, itemIds);
    };
    exports.getItemAdditionalFields = getItemAdditionalFields;
});
