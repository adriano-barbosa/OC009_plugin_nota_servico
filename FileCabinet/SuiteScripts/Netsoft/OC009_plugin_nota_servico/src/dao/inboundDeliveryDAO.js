/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/inboundDelivery", "../types/transaction", "./dao"], function (require, exports, inboundDelivery_1, transaction_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createInboundDeliveryRecord = exports.queryInboundDeliveryByItemReceiptId = exports.loadInboundDeliveryTransaction = void 0;
    var loadInboundDeliveryTransaction = function (transactionId, transactionType) {
        var wrapper = new dao_1.RecordWrapper(transactionType);
        wrapper.load(transactionId, false);
        return wrapper;
    };
    exports.loadInboundDeliveryTransaction = loadInboundDeliveryTransaction;
    var queryInboundDeliveryByItemReceiptId = function (itemReceiptId) {
        if (!itemReceiptId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                  FROM ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                  WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(itemReceiptId, "\n                  AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " IN ('").concat(inboundDelivery_1.InboundDeliveryCustomTransactionType, "', '").concat(inboundDelivery_1.InboundDeliveryCreditCustomTransactionType, "')");
        return new dao_1.QueryWrapper().runSuiteQL(sql).map(function (result) { return result[transaction_1.TransactionStandardFields.Id]; });
    };
    exports.queryInboundDeliveryByItemReceiptId = queryInboundDeliveryByItemReceiptId;
    var createInboundDeliveryRecord = function (fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(inboundDelivery_1.InboundDeliveryCreditCustomTransactionType);
        recordWrapper.create(fieldValues, true, false);
        return recordWrapper;
    };
    exports.createInboundDeliveryRecord = createInboundDeliveryRecord;
});
