/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/inventoryNumber", "../types/transaction", "../runtime/runtime", "N/search", "N/suiteAppInfo", "../types/item", "../lib/customDataSourceDataLib", "../types/inventoryDetail", "../types/itemOrigin", "../const/constants"], function (require, exports, dao_1, inventoryNumber_1, transaction_1, runtime_1, search, suiteAppInfo, item_1, customDataSourceDataLib_1, inventoryDetail_1, itemOrigin_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryOriginFromItemMap = exports.searchItemLotOriginDetailsMap = exports.queryInventoryDetailFullLineMap = exports.searchInventoryDetailLineMap = void 0;
    // Stryker restore all
    function searchInventoryDetailLineMap(transactionId, lines) {
        if (!transactionId || !lines || !runtime_1.Runtime.isNumberedInventoryManagementEnabled()) {
            return {};
        }
        var inventoryDetailSearch = new dao_1.SearchWrapper(inventoryDetail_1.InventoryDetailRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                join: transaction_1.TransactionRecordType,
                operator: search.Operator.IS,
                values: [transactionId]
            }),
            search.createFilter({
                name: "formulanumeric",
                formula: "CASE WHEN {".concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionItemFields.Line, "} IN (").concat(lines, ") THEN 1 ELSE 0 END"),
                values: "1",
                operator: search.Operator.IS
            })
        ];
        var columns = buildSearchInventoryDetailLineMapColumns();
        var inventoryDataMap = {};
        var searchResult = inventoryDetailSearch.searchPaged(filters, columns);
        searchResult.forEach(function (result) {
            var line = result.getValue({ name: transaction_1.TransactionItemFields.Line, join: transaction_1.TransactionRecordType });
            var fciControlNumber = result.getValue({ name: inventoryNumber_1.InventoryNumberFields.FCIControlNumber, join: inventoryNumber_1.InventoryNumberRecordType });
            var lotData = getLotData(result);
            if (!inventoryDataMap[line]) {
                inventoryDataMap[line] = {
                    trails: lotData ? [lotData] : [],
                    fciControlNumber: fciControlNumber
                };
            }
            else if (lotData) {
                inventoryDataMap[line].trails.push(lotData);
            }
        });
        return inventoryDataMap;
    }
    exports.searchInventoryDetailLineMap = searchInventoryDetailLineMap;
    function getLotData(result) {
        var lotData = null;
        var isLotItem = runtime_1.Runtime.isLotTrackingEnabled() && result.getValue({ name: item_1.ItemFields.IsLotItem, join: item_1.ItemTable });
        if (isLotItem && suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.AUTO_LOT_NUMBERING_SUITEAPP_ID })) {
            lotData = {
                batchNumber: result.getText(inventoryDetail_1.InventoryDetailFields.InventoryNumber),
                batchQuantity: Number(result.getValue(inventoryDetail_1.InventoryDetailFields.Quantity)),
                expirationDate: result.getValue(inventoryDetail_1.SearchInventoryDetailFormulas.ExpirationDate),
                buildDate: result.getValue({ name: inventoryDetail_1.SearchInventoryDetailFormulas.ManufacturedDate, join: inventoryNumber_1.InventoryNumberRecordType })
            };
        }
        return lotData;
    }
    function buildSearchInventoryDetailLineMapColumns() {
        var columns = [
            { name: inventoryDetail_1.InventoryDetailFields.InternalId, sort: search.Sort.ASC },
            { name: inventoryDetail_1.InventoryDetailFields.InventoryNumber },
            { name: inventoryDetail_1.InventoryDetailFields.Quantity },
            { name: transaction_1.TransactionItemFields.Line, join: transaction_1.TransactionRecordType },
            { name: inventoryDetail_1.SearchInventoryDetailFormulas.ExpirationDate, formula: "TO_CHAR({".concat(inventoryDetail_1.InventoryDetailFields.ExpirationDate, "}, 'YYYY-MM-DD\"T\"HH24:MI:SS')") }
        ];
        if (runtime_1.Runtime.isLotTrackingEnabled()) {
            if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.AUTO_LOT_NUMBERING_SUITEAPP_ID })) {
                columns.push({
                    name: inventoryDetail_1.SearchInventoryDetailFormulas.ManufacturedDate,
                    join: inventoryNumber_1.InventoryNumberRecordType,
                    formula: "TO_CHAR({".concat(inventoryNumber_1.InventoryNumberRecordType, ".").concat(inventoryNumber_1.InventoryNumberFields.ManufacturedDate, "}, 'YYYY-MM-DD\"T\"HH24:MI:SS')")
                });
            }
            columns.push({ name: inventoryNumber_1.InventoryNumberFields.FCIControlNumber, join: inventoryNumber_1.InventoryNumberRecordType }, {
                name: item_1.ItemFields.IsLotItem,
                join: item_1.ItemTable
            });
        }
        return columns;
    }
    function queryInventoryDetailFullLineMap(transactionId) {
        if (!transactionId) {
            return {};
        }
        var isInventoryStatusEnabled = runtime_1.Runtime.isInventoryStatusEnabled();
        var isBinManagementEnabled = runtime_1.Runtime.isBinManagementEnabled();
        var sql = "SELECT ".concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.TransactionLine, ", \n                        ").concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.Quantity, ",\n                        ").concat(inventoryNumber_1.InventoryNumberTable, ".").concat(inventoryNumber_1.InventoryNumberFields.InventoryNumber, ",\n                        ").concat(isBinManagementEnabled ? "".concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.BinId, ",") : "", "\n                        ").concat(isInventoryStatusEnabled ? "".concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.InventoryStatus) : "", "\n                 FROM   ").concat(inventoryDetail_1.InventoryDetailsTable, " (NOLOCK) \n                 LEFT JOIN ").concat(inventoryNumber_1.InventoryNumberTable, " (NOLOCK) ON\n                        ").concat(inventoryNumber_1.InventoryNumberTable, ".").concat(inventoryNumber_1.InventoryNumberFields.Id, " = ").concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.InventoryNumber, "\n                 WHERE  ").concat(inventoryDetail_1.InventoryDetailsTable, ".").concat(inventoryDetail_1.InventoryDetailFields.Transaction, " = ").concat(transactionId);
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        var inventoryDataMap = {};
        for (var _i = 0, result_1 = result; _i < result_1.length; _i++) {
            var resultLine = result_1[_i];
            var itemDetailData = {
                batchNumber: resultLine[inventoryNumber_1.InventoryNumberFields.InventoryNumber],
                batchQuantity: Math.abs(resultLine[inventoryDetail_1.InventoryDetailFields.Quantity]),
                status: resultLine[inventoryDetail_1.InventoryDetailFields.InventoryStatus],
                binNumber: resultLine[inventoryDetail_1.InventoryDetailFields.BinId]
            };
            if (!itemDetailData.batchNumber && !itemDetailData.batchQuantity)
                continue;
            var line = resultLine[inventoryDetail_1.InventoryDetailFields.TransactionLine];
            if (!inventoryDataMap[line]) {
                inventoryDataMap[line] = [itemDetailData];
            }
            else {
                inventoryDataMap[line].push(itemDetailData);
            }
        }
        return inventoryDataMap;
    }
    exports.queryInventoryDetailFullLineMap = queryInventoryDetailFullLineMap;
    function searchItemLotOriginDetailsMap(transactionId) {
        if (!transactionId || !runtime_1.Runtime.isNumberedInventoryManagementEnabled() || !runtime_1.Runtime.isLotTrackingEnabled()) {
            return {};
        }
        var itemLotDetailsSearch = new dao_1.SearchWrapper(inventoryDetail_1.InventoryDetailRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                join: transaction_1.TransactionRecordType,
                operator: search.Operator.IS,
                values: [transactionId]
            })
        ];
        var columns = [
            { name: inventoryDetail_1.InventoryDetailFields.InventoryNumber },
            { name: transaction_1.TransactionItemFields.Line, join: transaction_1.TransactionRecordType },
            { name: inventoryDetail_1.InventoryDetailFields.Quantity },
            { name: inventoryDetail_1.InventoryDetailFields.ExpirationDate },
            { name: inventoryNumber_1.InventoryNumberFields.OriginCode, join: inventoryNumber_1.InventoryNumberTable },
            { name: inventoryNumber_1.InventoryNumberFields.Item, join: inventoryNumber_1.InventoryNumberTable }
        ];
        var inventoryLotDataMap = {};
        var searchResult = itemLotDetailsSearch.searchPaged(filters, columns);
        searchResult.forEach(function (result) {
            var line = result.getValue({ name: transaction_1.TransactionItemFields.Line, join: transaction_1.TransactionRecordType });
            var lotData = {
                batchNumber: result.getText(inventoryDetail_1.InventoryDetailFields.InventoryNumber),
                batchQuantity: result.getValue(inventoryDetail_1.InventoryDetailFields.Quantity),
                expirationDate: (0, customDataSourceDataLib_1.replaceStringWhenNull)(result.getValue(inventoryDetail_1.InventoryDetailFields.ExpirationDate), null),
                origin: result.getText({ name: inventoryNumber_1.InventoryNumberFields.OriginCode, join: inventoryNumber_1.InventoryNumberTable }),
                itemName: result.getText({ name: inventoryNumber_1.InventoryNumberFields.Item, join: inventoryNumber_1.InventoryNumberTable })
            };
            if (!inventoryLotDataMap[line]) {
                inventoryLotDataMap[line] = [lotData];
            }
            else {
                inventoryLotDataMap[line].push(lotData);
            }
        });
        return inventoryLotDataMap;
    }
    exports.searchItemLotOriginDetailsMap = searchItemLotOriginDetailsMap;
    function queryOriginFromItemMap(transactionId) {
        if (!transactionId) {
            return {};
        }
        var quantityAlias = "quantity";
        var sql = "SELECT ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.LineItem, ", \n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.ItemName, ",\n                        ").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Name, ",\n                        ABS(").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Quantity, ") as ").concat(quantityAlias, ",\n                 FROM   ").concat(transaction_1.TransactionLineTable, " (NOLOCK) \n                 LEFT JOIN ").concat(item_1.ItemTable, " (NOLOCK) ON\n                        ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Item, "\n                 LEFT JOIN ").concat(itemOrigin_1.ItemOriginTable, " (NOLOCK) ON\n                        ").concat(itemOrigin_1.ItemOriginTable, ".").concat(item_1.ItemOriginFields.Id, " = ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Origin, "\n                 WHERE  ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, " AND\n                        ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'F'");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        var lineOriginMap = {};
        for (var _i = 0, result_2 = result; _i < result_2.length; _i++) {
            var resultLine = result_2[_i];
            lineOriginMap[resultLine[transaction_1.TransactionLineStandardFields.LineItem]] = {
                origin: resultLine[item_1.ItemOriginFields.Name],
                batchQuantity: resultLine[quantityAlias],
                itemName: resultLine[item_1.ItemFields.ItemName],
                expirationDate: null,
                batchNumber: null
            };
        }
        return lineOriginMap;
    }
    exports.queryOriginFromItemMap = queryOriginFromItemMap;
});
