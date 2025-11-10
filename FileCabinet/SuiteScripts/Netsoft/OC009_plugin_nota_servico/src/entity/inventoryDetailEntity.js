/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/inventoryDetailDAO"], function (require, exports, inventoryDetailDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getItemLotOriginDetails = exports.getInventoryDetailFullLineMap = exports.getInventoryDetailLineMap = void 0;
    function getInventoryDetailLineMap(transactionId, lines) {
        return (0, inventoryDetailDAO_1.searchInventoryDetailLineMap)(transactionId, lines);
    }
    exports.getInventoryDetailLineMap = getInventoryDetailLineMap;
    function getInventoryDetailFullLineMap(transactionId) {
        return (0, inventoryDetailDAO_1.queryInventoryDetailFullLineMap)(transactionId);
    }
    exports.getInventoryDetailFullLineMap = getInventoryDetailFullLineMap;
    function getItemLotOriginDetails(transactionId) {
        var _a;
        var itemLotMap = (0, inventoryDetailDAO_1.searchItemLotOriginDetailsMap)(transactionId);
        var linesOriginMap = (0, inventoryDetailDAO_1.queryOriginFromItemMap)(transactionId);
        var lotDataLines = [];
        for (var _i = 0, _b = Object.keys(linesOriginMap); _i < _b.length; _i++) {
            var line = _b[_i];
            if ((_a = itemLotMap[line]) === null || _a === void 0 ? void 0 : _a[0].itemName) {
                fillMissingOriginData(itemLotMap[line], linesOriginMap[line].origin);
                lotDataLines = lotDataLines.concat(itemLotMap[line]);
            }
            else {
                lotDataLines.push(linesOriginMap[line]);
            }
        }
        return lotDataLines;
    }
    exports.getItemLotOriginDetails = getItemLotOriginDetails;
    function fillMissingOriginData(inventoryDetailLines, itemOrigin) {
        for (var _i = 0, inventoryDetailLines_1 = inventoryDetailLines; _i < inventoryDetailLines_1.length; _i++) {
            var line = inventoryDetailLines_1[_i];
            line.origin = line.origin ? line.origin : itemOrigin;
        }
    }
});
