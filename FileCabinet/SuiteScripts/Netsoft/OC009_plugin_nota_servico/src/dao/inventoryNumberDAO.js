/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "N/search", "N/record", "./dao", "../types/inventoryNumber"], function (require, exports, search, record, dao_1, inventoryNumber_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.searchOriginCodeByInventoryNumberIds = exports.searchOriginCodeByInventoryNumberId = exports.submitInventoryNumberFields = exports.queryInventoryNumbersByIds = exports.queryItemsSerialLotNumber = void 0;
    var queryItemsSerialLotNumber = function (itemsSerialLotNumber) {
        if (!itemsSerialLotNumber || itemsSerialLotNumber.length === 0) {
            return [];
        }
        var itemsSerialLoteNumber = [];
        var queryWrapper = new dao_1.QueryWrapper();
        var result = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(inventoryNumber_1.InventoryNumberFields.InventoryNumber, ",  \n            ").concat(inventoryNumber_1.InventoryNumberFields.Id, ",\n            ").concat(inventoryNumber_1.InventoryNumberFields.Item, "\n        FROM \n            ").concat(inventoryNumber_1.InventoryNumberTable, "\n        WHERE \n            ").concat(inventoryNumber_1.InventoryNumberFields.InventoryNumber, " IN ('").concat(itemsSerialLotNumber.join("','"), "')\n    "));
        result.forEach(function (result) {
            itemsSerialLoteNumber.push({
                inventoryNumber: result[inventoryNumber_1.InventoryNumberFields.InventoryNumber],
                id: result[inventoryNumber_1.InventoryNumberFields.Id],
                itemId: result[inventoryNumber_1.InventoryNumberFields.Item]
            });
        });
        return itemsSerialLoteNumber;
    };
    exports.queryItemsSerialLotNumber = queryItemsSerialLotNumber;
    var queryInventoryNumbersByIds = function (ids) {
        if (!ids || ids.length === 0) {
            return {};
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var result = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(inventoryNumber_1.InventoryNumberFields.Id, ",\n            ").concat(inventoryNumber_1.InventoryNumberFields.InventoryNumber, "\n        FROM \n            ").concat(inventoryNumber_1.InventoryNumberTable, "\n        WHERE \n            ").concat(inventoryNumber_1.InventoryNumberFields.Id, " IN (").concat(ids.map(function (id) { return "'".concat(id, "'"); }).join(", "), ")\n    "));
        if (!result || result.length === 0) {
            return {};
        }
        var inventoryNumbers = {};
        result.forEach(function (result) {
            inventoryNumbers[result[inventoryNumber_1.InventoryNumberFields.Id]] = result[inventoryNumber_1.InventoryNumberFields.InventoryNumber];
        });
        return inventoryNumbers;
    };
    exports.queryInventoryNumbersByIds = queryInventoryNumbersByIds;
    var submitInventoryNumberFields = function (recordId, fieldValues) {
        var inventoryNumberWrapper = new dao_1.RecordWrapper(record.Type.INVENTORY_NUMBER);
        inventoryNumberWrapper.submitFields(recordId, fieldValues);
    };
    exports.submitInventoryNumberFields = submitInventoryNumberFields;
    var searchOriginCodeByInventoryNumberId = function (inventoryNumberId) {
        if (!inventoryNumberId) {
            return null;
        }
        var inventoryNumberSearch = new dao_1.SearchWrapper(inventoryNumber_1.InventoryNumberTable);
        var result = inventoryNumberSearch.lookupFields(inventoryNumberId.toString(), [inventoryNumber_1.InventoryNumberFields.OriginCode]);
        var originCode = null;
        if (result && result[inventoryNumber_1.InventoryNumberFields.OriginCode]) {
            originCode = result[inventoryNumber_1.InventoryNumberFields.OriginCode].value;
        }
        return originCode;
    };
    exports.searchOriginCodeByInventoryNumberId = searchOriginCodeByInventoryNumberId;
    var searchOriginCodeByInventoryNumberIds = function (inventoryNumberIds) {
        if (!inventoryNumberIds || inventoryNumberIds.length == 0) {
            return {};
        }
        var originCodesMap = {};
        var inventoryNumberSearch = new dao_1.SearchWrapper(inventoryNumber_1.InventoryNumberTable);
        var filters = [
            search.createFilter({
                name: inventoryNumber_1.InventoryNumberFields.InternalId,
                operator: search.Operator.ANYOF,
                values: inventoryNumberIds
            })
        ];
        var columns = [{ name: inventoryNumber_1.InventoryNumberFields.OriginCode }];
        var results = inventoryNumberSearch.searchPaged(filters, columns);
        results.forEach(function (result) {
            originCodesMap[result.id] = Number(result.getValue(inventoryNumber_1.InventoryNumberFields.OriginCode));
        });
        return originCodesMap;
    };
    exports.searchOriginCodeByInventoryNumberIds = searchOriginCodeByInventoryNumberIds;
});
