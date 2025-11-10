/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/transaction", "./dao", "../types/itemFulfillment", "../types/itemReceipt", "../types/transferOrder", "N/record", "N/record", "../lib/transactionLib"], function (require, exports, transaction_1, dao_1, itemFulfillment_1, itemReceipt_1, transferOrder_1, record, record_1, transactionLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.loadTransferOrderItemsData = exports.getTransactionTransferOrderLines = exports.queryToSubsidiaryFromOriginTransferOrder = void 0;
    var queryToSubsidiaryFromOriginTransferOrder = function (transactionId) {
        if (transactionId == null)
            return null;
        var itemFulfillmentAlias = "itemfulfillment";
        var itemFulfillmentLineItemAlias = "itemfulfillmentlineitem";
        var transferOrderAlias = "transferorder";
        var sql = "SELECT TOP 1 ".concat(transferOrderAlias, ".").concat(transferOrder_1.TransferOrderFields.ToSubsidiary, "\n                        FROM ").concat(transaction_1.TransactionTable, " AS ").concat(itemFulfillmentAlias, "\n                        JOIN ").concat(transaction_1.TransactionLineTable, " AS ").concat(itemFulfillmentLineItemAlias, " (NOLOCK) ON\n                                ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                        JOIN ").concat(transaction_1.TransactionTable, " AS ").concat(transferOrderAlias, " (NOLOCK) ON\n                                ").concat(transferOrderAlias, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(itemFulfillmentLineItemAlias, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, "\n                        WHERE ").concat(itemFulfillmentAlias, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var toSubsidiary = null;
        if (results && results.length > 0) {
            toSubsidiary = results[0][transferOrder_1.TransferOrderFields.ToSubsidiary];
        }
        return toSubsidiary;
    };
    exports.queryToSubsidiaryFromOriginTransferOrder = queryToSubsidiaryFromOriginTransferOrder;
    /**
     * Returns the mapping between transaction lines and transfer order lines.
     * This function covers Item Fulfillment and Item Receipt transactions.
     * @param transactionId
     * @param transactionType
     * @returns
     */
    var getTransactionTransferOrderLines = function (transactionId, transactionType) {
        if (transactionType !== itemFulfillment_1.ItemFulfillmentRecordType && transactionType !== itemReceipt_1.ItemReceiptRecordType)
            return [];
        var recordWrapperObj = new dao_1.RecordWrapper(transactionType);
        recordWrapperObj.load(transactionId);
        var result = [];
        if (recordWrapperObj.recordObj) {
            var itemCount = recordWrapperObj.recordObj.getLineCount({
                sublistId: transaction_1.TransactionSublists.Item
            });
            for (var index = 0; index < itemCount; index++) {
                var orderLine = recordWrapperObj.recordObj.getSublistValue({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemSublistFields.OrderLine,
                    line: index
                });
                var transactionLine = recordWrapperObj.recordObj.getSublistValue({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemSublistFields.Line,
                    line: index
                });
                result.push({
                    transactionLine: Number(transactionLine),
                    orderLine: Number(orderLine)
                });
            }
        }
        return result;
    };
    exports.getTransactionTransferOrderLines = getTransactionTransferOrderLines;
    var loadTransferOrderItemsData = function (transferOrderId) {
        if (!transferOrderId)
            return {};
        var transferOrder = record.load({ type: record_1.Type.TRANSFER_ORDER, id: transferOrderId });
        var transactionInventoryItemsData = (0, transactionLib_1.getTransactionInventoryItemsData)(transferOrder);
        return transactionInventoryItemsData.reduce(function (acc, item) {
            acc[item.itemId] = item;
            return acc;
        }, {});
    };
    exports.loadTransferOrderItemsData = loadTransferOrderItemsData;
});
