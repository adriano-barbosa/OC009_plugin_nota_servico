/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "../types/transaction", "./dao", "../types/account", "../lib/roundingLib", "../types/inventoryAdjustment", "../types/subsidiary", "../lib/transactionLib"], function (require, exports, record, transaction_1, dao_1, account_1, roundingLib_1, inventoryAdjustment_1, subsidiary_1, transactionLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryInventoryAdjustmentIdByOriginTransaction = exports.queryInventoryAdjustmentCreationData = exports.deleteInventoryAdjustment = exports.getInventoryAdjustmentFieldValues = exports.addItemsToInventoryAdjustment = exports.createInventoryAdjustment = void 0;
    var createInventoryAdjustment = function (creationData) {
        if (!creationData)
            return;
        var wrapper = new dao_1.RecordWrapper(record.Type.INVENTORY_ADJUSTMENT.toString());
        var fieldValues = (0, exports.getInventoryAdjustmentFieldValues)(creationData);
        wrapper.create(fieldValues, true, false);
        (0, exports.addItemsToInventoryAdjustment)(wrapper.getRecordObj(), creationData);
        wrapper.save();
    };
    exports.createInventoryAdjustment = createInventoryAdjustment;
    var addItemsToInventoryAdjustment = function (inventoryAdjustmentRecord, creationData) {
        for (var _i = 0, _a = creationData.items; _i < _a.length; _i++) {
            var item = _a[_i];
            inventoryAdjustmentRecord.selectNewLine({ sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory });
            inventoryAdjustmentRecord.setCurrentSublistValue({
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.Item,
                sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory,
                value: item.itemId
            });
            inventoryAdjustmentRecord.setCurrentSublistValue({
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.AdjustQuantityBy,
                sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory,
                value: (0, roundingLib_1.multiply)(item.quantity, creationData.isIncrease ? 1 : -1)
            });
            inventoryAdjustmentRecord.setCurrentSublistValue({
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.Location,
                sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory,
                value: item.locationId || creationData.locationId
            });
            inventoryAdjustmentRecord.setCurrentSublistValue({
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.UnitOfMeasure,
                sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory,
                value: item.units
            });
            (0, transactionLib_1.handleInventoryDetail)(inventoryAdjustmentRecord, item, creationData.isIncrease);
            inventoryAdjustmentRecord.commitLine({ sublistId: inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory });
        }
    };
    exports.addItemsToInventoryAdjustment = addItemsToInventoryAdjustment;
    var getInventoryAdjustmentFieldValues = function (creationData) {
        return [
            {
                id: transaction_1.TransactionStandardFields.Subsidiary,
                value: creationData.subsidiaryId
            },
            {
                id: transaction_1.TransactionStandardFields.Account,
                value: creationData.inventoryAdjustmentAccount
            },
            {
                id: inventoryAdjustment_1.InventoryAdjustmentFields.CreatedFrom,
                value: creationData.originTransactionId
            },
            {
                id: inventoryAdjustment_1.InventoryAdjustmentFields.OriginTransaction,
                value: creationData.originTransactionId
            },
            {
                id: inventoryAdjustment_1.InventoryAdjustmentFields.AdjustmentLocation,
                value: creationData.locationId
            }
        ];
    };
    exports.getInventoryAdjustmentFieldValues = getInventoryAdjustmentFieldValues;
    var deleteInventoryAdjustment = function (transactionId) {
        if (!transactionId)
            return;
        var wrapper = new dao_1.RecordWrapper(record.Type.INVENTORY_ADJUSTMENT.toString());
        wrapper.delete(transactionId);
    };
    exports.deleteInventoryAdjustment = deleteInventoryAdjustment;
    var queryInventoryAdjustmentCreationData = function (transactionId) {
        if (transactionId == null)
            return null;
        var inventoryAdjustmentAlias = "inventoryadjustmentid";
        var sql = "SELECT TOP 1\n                    ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount, ",\n                    ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, ",\n                    inventoryadjustment.id as ").concat(inventoryAdjustmentAlias, ",\n                    createdfromtransaction.").concat(transaction_1.TransactionFields.DisableInventoryAdjustment, ",\n                    createdfromtransaction.").concat(transaction_1.TransactionFields.RecordType, "\n                 FROM\n                    ").concat(transaction_1.TransactionTable, "\n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON\n                     ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " AND\n                     ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.IsCOGS, " = 'F'\n                 INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON\n                     ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, "\n                 INNER JOIN ").concat(account_1.AccountSubsidiaryTable, " (NOLOCK) ON\n                     ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.SubsidiaryId, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, "\n                 INNER JOIN ").concat(account_1.AccountTable, " (NOLOCK) ON\n                     ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.AccountId, " = ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, " AND\n                     ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.AccountType, " IN ('").concat(account_1.AccountTypes.Expense, "', '").concat(account_1.AccountTypes.OtherExpense, "') AND\n                     ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.IsInactive, " = 'F'\n                 LEFT JOIN ").concat(transaction_1.TransactionTable, " as inventoryadjustment (NOLOCK) ON\n                     inventoryadjustment.").concat(inventoryAdjustment_1.InventoryAdjustmentFields.CreatedFrom, " = ").concat(transactionId, " AND\n                     inventoryadjustment.").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(record.Type.INVENTORY_ADJUSTMENT, "'\n                 LEFT JOIN ").concat(transaction_1.TransactionTable, " as createdfromtransaction (NOLOCK) ON\n                     ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = createdfromtransaction.").concat(transaction_1.TransactionFields.Id, "\n                 WHERE\n                     ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId);
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        var creationData = null;
        if (result && result.length > 0) {
            creationData = {
                inventoryAdjustmentId: result[0][inventoryAdjustmentAlias],
                inventoryAdjustmentAccount: result[0][subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount],
                firstExpenseAccount: result[0][account_1.AccountFields.Id],
                isAdjustmentDisabled: result[0][transaction_1.TransactionFields.DisableInventoryAdjustment] === "T",
                cancelledDeliveryTransactionType: result[0][transaction_1.TransactionFields.RecordType]
            };
        }
        return creationData;
    };
    exports.queryInventoryAdjustmentCreationData = queryInventoryAdjustmentCreationData;
    var queryInventoryAdjustmentIdByOriginTransaction = function (originTransactionId) {
        if (originTransactionId == null)
            return null;
        var sql = "SELECT\n                     ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, "\n                 FROM\n                     ").concat(transaction_1.TransactionTable, "\n                 WHERE\n                     ").concat(transaction_1.TransactionTable, ".").concat(inventoryAdjustment_1.InventoryAdjustmentFields.OriginTransaction, " = ").concat(originTransactionId, " AND\n                     ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(record.Type.INVENTORY_ADJUSTMENT, "'");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            return result[0][transaction_1.TransactionFields.Id];
        }
        return null;
    };
    exports.queryInventoryAdjustmentIdByOriginTransaction = queryInventoryAdjustmentIdByOriginTransaction;
});
