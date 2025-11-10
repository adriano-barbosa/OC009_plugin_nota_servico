/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "N/query", "../lib/translationSublistLib", "../translator/translator", "./dao", "../runtime/runtime", "../types/item"], function (require, exports, tslib_1, log, query, translationSublistLib_1, translator_1, dao_1, runtime_1, item_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryItemAdditionalFields = exports.queryGoodsItemByInternalIds = exports.queryGoodsItemByInternalId = exports.queryItemByInternalId = exports.queryFinanceChargeItemAccounts = exports.queryItemIdByExternalId = exports.updateDiscountItemTranslations = exports.updateFinanceChargeItemTranslations = exports.createDiscountItem = exports.createFinanceChargeItem = exports.queryDefaultItemsExternalIds = exports.queryDefaultFinanceChargeItemsIds = exports.queryDefaultDiscountItems = exports.queryDefaultFinanceChargeItems = void 0;
    var queryDefaultFinanceChargeItems = function () {
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ExternalId
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.ExternalId,
            operator: query.Operator.ANY_OF,
            values: [
                item_1.DefaultFinanceChargeItemsExternalIds.FineSale,
                item_1.DefaultFinanceChargeItemsExternalIds.FinePurchase,
                item_1.DefaultFinanceChargeItemsExternalIds.InterestSale,
                item_1.DefaultFinanceChargeItemsExternalIds.InterestPurchase
            ]
        });
        return queryWrapper.run(condition, columns);
    };
    exports.queryDefaultFinanceChargeItems = queryDefaultFinanceChargeItems;
    var queryDefaultDiscountItems = function () {
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ExternalId
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.ExternalId,
            operator: query.Operator.ANY_OF,
            values: [item_1.DefaultDiscountItemsExternalIds.DiscountSale]
        });
        return queryWrapper.run(condition, columns);
    };
    exports.queryDefaultDiscountItems = queryDefaultDiscountItems;
    var queryDefaultFinanceChargeItemsIds = function () {
        var fineItemId = null;
        var interestItemId = null;
        var finePurchaseItemId = null;
        var interestPurchaseItemId = null;
        var queryResult = (0, exports.queryDefaultFinanceChargeItems)();
        queryResult.forEach(function (result) {
            if (result[item_1.ItemFields.ExternalId] == item_1.DefaultFinanceChargeItemsExternalIds.FineSale) {
                fineItemId = result[item_1.ItemFields.Id];
            }
            if (result[item_1.ItemFields.ExternalId] == item_1.DefaultFinanceChargeItemsExternalIds.InterestSale) {
                interestItemId = result[item_1.ItemFields.Id];
            }
            if (result[item_1.ItemFields.ExternalId] == item_1.DefaultFinanceChargeItemsExternalIds.FinePurchase) {
                finePurchaseItemId = result[item_1.ItemFields.Id];
            }
            if (result[item_1.ItemFields.ExternalId] == item_1.DefaultFinanceChargeItemsExternalIds.InterestPurchase) {
                interestPurchaseItemId = result[item_1.ItemFields.Id];
            }
        });
        if (fineItemId && interestItemId && finePurchaseItemId && interestPurchaseItemId) {
            return {
                fine: fineItemId,
                interest: interestItemId,
                finePurchase: finePurchaseItemId,
                interestPurchase: interestPurchaseItemId
            };
        }
        log.error("Could not find default Finance Charge Items", "Default Finance Charge items with ID/Name 'FineCharge' or 'InterestCharge' were not found.");
        return null;
    };
    exports.queryDefaultFinanceChargeItemsIds = queryDefaultFinanceChargeItemsIds;
    var queryDefaultItemsExternalIds = function (defaultItems) {
        var result = [];
        defaultItems.forEach(function (itemResult) {
            result.push(itemResult[item_1.ItemFields.ExternalId]);
        });
        return result;
    };
    exports.queryDefaultItemsExternalIds = queryDefaultItemsExternalIds;
    var createFinanceChargeItem = function (item) {
        var recordWrapper = new dao_1.RecordWrapper(item_1.OtherChargeItemRecordType);
        var fields = [
            { id: item_1.ItemFields.ExternalId, value: item.externalId },
            { id: item_1.ItemFields.ItemName, value: item.itemName },
            { id: item_1.ItemFields.DisplayName, value: (0, translator_1.translate)(item.displayName) },
            { id: item_1.ItemFields.IncludeChildren, value: item.includeChildren },
            { id: item_1.ItemFields.StandardRecord, value: item.standardRecord },
            { id: item_1.ItemFields.SubType, value: item.subtype }
        ];
        if (item.salesDescription) {
            fields.push({ id: item_1.ItemFields.SalesDescription, value: (0, translator_1.translate)(item.salesDescription) });
        }
        if (item.purchaseDescription) {
            fields.push({ id: item_1.ItemFields.PurchaseDescription, value: (0, translator_1.translate)(item.purchaseDescription) });
        }
        recordWrapper.create(fields, true, true);
        (0, exports.updateFinanceChargeItemTranslations)(recordWrapper.id, item, false);
    };
    exports.createFinanceChargeItem = createFinanceChargeItem;
    var createDiscountItem = function (item, account) {
        var recordWrapper = new dao_1.RecordWrapper(item_1.DiscountItemRecordType);
        var fields = [
            { id: item_1.ItemFields.ExternalId, value: item.externalId },
            { id: item_1.ItemFields.ItemName, value: item.itemName },
            { id: item_1.ItemFields.DisplayName, value: (0, translator_1.translate)(item.displayName) },
            { id: item_1.ItemFields.IncludeChildren, value: item.includeChildren },
            { id: item_1.ItemFields.Description, value: (0, translator_1.translate)(item.description) },
            { id: item_1.ItemFields.NonPosting, value: item.nonPosting },
            { id: item_1.ItemFields.Account, value: account.id },
            { id: item_1.ItemFields.Rate, value: item.rate }
        ];
        recordWrapper.create(fields, true, true);
        (0, exports.updateDiscountItemTranslations)(recordWrapper.id, item, false);
    };
    exports.createDiscountItem = createDiscountItem;
    var updateFinanceChargeItemTranslations = function (itemId, item, updateDisplayNameDescription) {
        updateDefaultItemTranslations(item_1.OtherChargeItemRecordType, itemId, item, updateDisplayNameDescription);
    };
    exports.updateFinanceChargeItemTranslations = updateFinanceChargeItemTranslations;
    var updateDiscountItemTranslations = function (itemId, item, updateDisplayNameDescription) {
        updateDefaultItemTranslations(item_1.DiscountItemRecordType, itemId, item, updateDisplayNameDescription);
    };
    exports.updateDiscountItemTranslations = updateDiscountItemTranslations;
    var updateDefaultItemTranslations = function (recordType, itemId, item, updateDisplayNameDescription) {
        var recordWrapper = new dao_1.RecordWrapper(recordType);
        recordWrapper.load(itemId, true);
        if (updateDisplayNameDescription) {
            updateDefaultItemDisplayNameDescription(recordWrapper, item);
        }
        var defaultItemNewRecord = recordWrapper.getRecordObj();
        (0, translationSublistLib_1.fillTranslationsSublist)(defaultItemNewRecord, item.translations);
        defaultItemNewRecord.save();
    };
    var updateDefaultItemDisplayNameDescription = function (recordWrapper, item) {
        var fieldsToUpdate = [{ id: item_1.ItemFields.DisplayName, value: (0, translator_1.translate)(item.displayName) }];
        if (item.salesDescription) {
            fieldsToUpdate.push({ id: item_1.ItemFields.SalesDescription, value: (0, translator_1.translate)(item.salesDescription) });
        }
        if (item.purchaseDescription) {
            fieldsToUpdate.push({ id: item_1.ItemFields.PurchaseDescription, value: (0, translator_1.translate)(item.purchaseDescription) });
        }
        if (item.description) {
            fieldsToUpdate.push({ id: item_1.ItemFields.Description, value: (0, translator_1.translate)(item.description) });
        }
        recordWrapper.updateFields(fieldsToUpdate);
    };
    var queryItemIdByExternalId = function (externalId) {
        if (!externalId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var itemId = null;
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.ExternalId,
            operator: query.Operator.ANY_OF,
            values: [externalId]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult[0]) {
            itemId = queryResult[0][item_1.ItemFields.Id];
        }
        return itemId;
    };
    exports.queryItemIdByExternalId = queryItemIdByExternalId;
    var queryFinanceChargeItemAccounts = function (fineItemId, interestItemId) {
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.IncomeAccount
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ExpenseAccount
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.Id,
            operator: query.Operator.ANY_OF,
            values: [fineItemId, interestItemId]
        });
        var queryResults = queryWrapper.run(condition, columns);
        var listAccounts = {};
        if (queryResults) {
            queryResults.forEach(function (item) {
                listAccounts[item[item_1.ItemFields.Id]] = {
                    incomeAccount: item[item_1.ItemFields.IncomeAccount],
                    expenseAccount: item[item_1.ItemFields.ExpenseAccount]
                };
            });
        }
        return listAccounts;
    };
    exports.queryFinanceChargeItemAccounts = queryFinanceChargeItemAccounts;
    var queryItemByInternalId = function (internalId) {
        if (!internalId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ItemName
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.DisplayName
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.Id,
            operator: query.Operator.ANY_OF,
            values: [internalId]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][item_1.ItemFields.Id],
                externalId: queryResult[0][item_1.ItemFields.ExternalId],
                itemName: queryResult[0][item_1.ItemFields.ItemName],
                displayName: queryResult[0][item_1.ItemFields.DisplayName]
            };
        }
        return null;
    };
    exports.queryItemByInternalId = queryItemByInternalId;
    var queryGoodsItemByInternalId = function (internalId) {
        if (!internalId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ItemType
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Origin
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ItemCode
            })
        ];
        if (runtime_1.Runtime.isSerializedInventoryEnabled()) {
            columns.push(queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.IsSerialItem
            }));
        }
        if (runtime_1.Runtime.isLotTrackingEnabled()) {
            columns.push(queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.IsLotItem
            }));
        }
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.Id,
            operator: query.Operator.ANY_OF,
            values: [internalId]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                itemType: queryResult[0][item_1.ItemFields.ItemType],
                isLotItem: queryResult[0][item_1.ItemFields.IsLotItem] || false,
                isSerialItem: queryResult[0][item_1.ItemFields.IsSerialItem] || false,
                origin: queryResult[0][item_1.ItemFields.Origin],
                itemCode: Number(queryResult[0][item_1.ItemFields.ItemCode])
            };
        }
        return null;
    };
    exports.queryGoodsItemByInternalId = queryGoodsItemByInternalId;
    var queryGoodsItemByInternalIds = function (internalIds) {
        if (!internalIds || internalIds.length === 0)
            return {};
        var queryWrapper = new dao_1.QueryWrapper(item_1.ItemTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ItemType
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.Origin
            }),
            queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.ItemCode
            })
        ];
        if (runtime_1.Runtime.isSerializedInventoryEnabled()) {
            columns.push(queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.IsSerialItem
            }));
        }
        if (runtime_1.Runtime.isLotTrackingEnabled()) {
            columns.push(queryWrapper.query.createColumn({
                fieldId: item_1.ItemFields.IsLotItem
            }));
        }
        var condition = queryWrapper.query.createCondition({
            fieldId: item_1.ItemFields.Id,
            operator: query.Operator.ANY_OF,
            values: internalIds
        });
        var goodsItemRecords = {};
        var queryResult = queryWrapper.run(condition, columns);
        queryResult.forEach(function (result) {
            goodsItemRecords[result[item_1.ItemFields.Id]] = {
                itemType: result[item_1.ItemFields.ItemType],
                isLotItem: result[item_1.ItemFields.IsLotItem] || false,
                isSerialItem: result[item_1.ItemFields.IsSerialItem] || false,
                origin: result[item_1.ItemFields.Origin],
                itemCode: result[item_1.ItemFields.ItemCode]
            };
        });
        return goodsItemRecords;
    };
    exports.queryGoodsItemByInternalIds = queryGoodsItemByInternalIds;
    var queryItemAdditionalFields = function (additionalFields, itemIds) {
        var _a;
        var queryWrapper = new dao_1.QueryWrapper();
        var itemAdditionalFields = {};
        if (!itemIds || itemIds.length === 0 || !additionalFields || additionalFields.length === 0) {
            return itemAdditionalFields;
        }
        var results = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, ",\n            ").concat(additionalFields.toString(), "\n        FROM\n            ").concat(item_1.ItemTable, "\n        WHERE\n            ").concat(item_1.ItemTable, ".").concat(item_1.ItemFields.Id, " IN (").concat(itemIds.toString(), ")\n    "));
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            for (var _b = 0, additionalFields_1 = additionalFields; _b < additionalFields_1.length; _b++) {
                var additionalField = additionalFields_1[_b];
                itemAdditionalFields[result[item_1.ItemFields.Id]] = tslib_1.__assign(tslib_1.__assign({}, itemAdditionalFields[result[item_1.ItemFields.Id]]), (_a = {}, _a[additionalField] = result[additionalField], _a));
            }
        }
        return itemAdditionalFields;
    };
    exports.queryItemAdditionalFields = queryItemAdditionalFields;
});
