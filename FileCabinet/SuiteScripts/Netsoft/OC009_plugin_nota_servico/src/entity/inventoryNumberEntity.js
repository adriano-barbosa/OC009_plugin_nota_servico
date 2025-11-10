/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../dao/inventoryNumberDAO", "../lib/clientCacheLib", "../types/inventoryNumber", "../runtime/runtime"], function (require, exports, tslib_1, inventoryNumberDAO_1, clientCacheLib_1, inventoryNumber_1, runtime_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOriginCodeByInventoryNumberIds = exports.getOriginCodeByInventoryNumberId = exports.updateInventoryNumberItemOrigin = exports.getInventoryNumbersByIds = exports.getItemsSerialLotNumberMapping = exports.getItemsSerialLotNumber = void 0;
    var getOriginCodeByInventoryNumberIdCache = new clientCacheLib_1.ClientCache();
    var getItemsSerialLotNumber = function (itemsSerialLotNumber) {
        if (!itemsSerialLotNumber || itemsSerialLotNumber.length === 0 || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return [];
        }
        return (0, inventoryNumberDAO_1.queryItemsSerialLotNumber)(itemsSerialLotNumber);
    };
    exports.getItemsSerialLotNumber = getItemsSerialLotNumber;
    var getItemsSerialLotNumberMapping = function (itemsSerialLotNumber) {
        if (!itemsSerialLotNumber || itemsSerialLotNumber.length === 0 || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return {};
        }
        var serialLotNumber = (0, inventoryNumberDAO_1.queryItemsSerialLotNumber)(itemsSerialLotNumber);
        return serialLotNumber.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a["".concat(current.inventoryNumber, "-").concat(current.itemId)] = current.id, _a));
        }, {});
    };
    exports.getItemsSerialLotNumberMapping = getItemsSerialLotNumberMapping;
    var getInventoryNumbersByIds = function (ids) {
        if (!ids || ids.length === 0 || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return {};
        }
        return (0, inventoryNumberDAO_1.queryInventoryNumbersByIds)(ids);
    };
    exports.getInventoryNumbersByIds = getInventoryNumbersByIds;
    var updateInventoryNumberItemOrigin = function (inventoryNumberId, itemOriginId) {
        (0, inventoryNumberDAO_1.submitInventoryNumberFields)(String(inventoryNumberId), [{ id: inventoryNumber_1.InventoryNumberFields.OriginCode, value: itemOriginId }]);
    };
    exports.updateInventoryNumberItemOrigin = updateInventoryNumberItemOrigin;
    var getOriginCodeByInventoryNumberId = function (issueInventoryNumberId) {
        if (!issueInventoryNumberId || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return null;
        }
        return getOriginCodeByInventoryNumberIdCache.get({
            key: issueInventoryNumberId.toString(),
            loader: function () { return (0, inventoryNumberDAO_1.searchOriginCodeByInventoryNumberId)(issueInventoryNumberId); }
        });
    };
    exports.getOriginCodeByInventoryNumberId = getOriginCodeByInventoryNumberId;
    var getOriginCodeByInventoryNumberIds = function (issueInventoryNumberIds) {
        if (!issueInventoryNumberIds || issueInventoryNumberIds.length === 0 || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return {};
        }
        return (0, inventoryNumberDAO_1.searchOriginCodeByInventoryNumberIds)(issueInventoryNumberIds);
    };
    exports.getOriginCodeByInventoryNumberIds = getOriginCodeByInventoryNumberIds;
});
