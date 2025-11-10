/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "./cancellationJournalEntity", "../dao/importBillDAO", "../types/cancellationJournal", "../types/importBill", "../types/transaction", "./subsidiaryEntity", "../lib/roundingLib"], function (require, exports, record, cancellationJournalEntity_1, importBillDAO_1, cancellationJournal_1, importBill_1, transaction_1, subsidiaryEntity_1, roundingLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.doesTransactionHaveImportBill = exports.transformFromPurchaseOrder = exports.transformImportBill = void 0;
    /**
     * Transforms an Import Bill into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The transaction transformation context
     */
    var transformImportBill = function (context) {
        if (context.targetRecordType == cancellationJournal_1.CancellationJournalTransactionType) {
            return (0, cancellationJournalEntity_1.transformFromImportBill)(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformImportBill = transformImportBill;
    var transformFromPurchaseOrder = function (purchaseOrderId, subsidiaryId) {
        var importBill = record.transform({
            fromType: record.Type.PURCHASE_ORDER,
            fromId: purchaseOrderId,
            toType: importBill_1.ImportBillTransactionType,
            isDynamic: false
        });
        var purchaseOrder = record.load({
            id: purchaseOrderId,
            type: record.Type.PURCHASE_ORDER
        });
        updateItemsSublist(importBill, purchaseOrder);
        updateExpensesSublist(importBill, purchaseOrder);
        importBill.setValue({ fieldId: transaction_1.TransactionFields.CreatedFrom, value: purchaseOrderId });
        importBill.setValue({ fieldId: transaction_1.TransactionFields.TranId, value: "" });
        var subsidiaryCurrency = (0, subsidiaryEntity_1.getSubsidiaryCurrency)(subsidiaryId);
        if (subsidiaryCurrency) {
            importBill.setValue({ fieldId: transaction_1.TransactionFields.Currency, value: subsidiaryCurrency });
        }
        return importBill.save();
    };
    exports.transformFromPurchaseOrder = transformFromPurchaseOrder;
    var updateItemsSublist = function (importBill, purchaseOrder) {
        var exchangeRate = purchaseOrder.getValue({ fieldId: transaction_1.TransactionStandardFields.ExchangeRate });
        var propertiesToUpdate = [transaction_1.TransactionItemFields.Quantity, transaction_1.TransactionItemFields.Amount, transaction_1.TransactionItemFields.Rate];
        var lineCount = purchaseOrder.getLineCount({ sublistId: transaction_1.ItemSublistId });
        var _loop_1 = function (i) {
            propertiesToUpdate.forEach(function (property) {
                var itemPropertyValue = purchaseOrder.getSublistValue({ fieldId: property, line: i, sublistId: transaction_1.ItemSublistId });
                if (property != transaction_1.TransactionItemFields.Quantity) {
                    itemPropertyValue = (0, roundingLib_1.multiply)(itemPropertyValue, exchangeRate);
                }
                importBill.setSublistValue({
                    fieldId: property,
                    line: i,
                    value: itemPropertyValue,
                    sublistId: transaction_1.ItemSublistId
                });
            });
        };
        for (var i = 0; i < lineCount; i++) {
            _loop_1(i);
        }
    };
    var updateExpensesSublist = function (importBill, purchaseOrder) {
        var exchangeRate = purchaseOrder.getValue({ fieldId: transaction_1.TransactionStandardFields.ExchangeRate });
        var lineCount = purchaseOrder.getLineCount({ sublistId: transaction_1.ExpenseSublistId });
        for (var i = 0; i < lineCount; i++) {
            var expenseAmount = purchaseOrder.getSublistValue({
                fieldId: transaction_1.TransactionExpensesSublistFields.Amount,
                line: i,
                sublistId: transaction_1.ExpenseSublistId
            });
            importBill.setSublistValue({
                fieldId: transaction_1.TransactionExpensesSublistFields.Amount,
                line: i,
                value: (0, roundingLib_1.multiply)(expenseAmount, exchangeRate),
                sublistId: transaction_1.ExpenseSublistId
            });
        }
    };
    var doesTransactionHaveImportBill = function (transactionId) {
        var importBillIds = (0, importBillDAO_1.queryImportBillByPurchaseOrderId)(transactionId);
        return importBillIds.length > 0;
    };
    exports.doesTransactionHaveImportBill = doesTransactionHaveImportBill;
});
