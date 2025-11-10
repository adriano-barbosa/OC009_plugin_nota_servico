/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/importBill", "./dao", "../types/transaction"], function (require, exports, importBill_1, dao_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isImportBillCreatedFromPurchaseOrder = exports.queryImportBillByPurchaseOrderId = void 0;
    var queryImportBillByPurchaseOrderId = function (purchaseOrderId) {
        if (!purchaseOrderId)
            return [];
        var sql = "\n        SELECT \n            ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, "\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK) \n        WHERE \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(purchaseOrderId, " AND \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(importBill_1.ImportBillTransactionType, "'");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryImportBillByPurchaseOrderId = queryImportBillByPurchaseOrderId;
    var isImportBillCreatedFromPurchaseOrder = function (recordType, recordId) {
        if (recordType !== importBill_1.ImportBillTransactionType) {
            return false;
        }
        var createdFromAlias = "cftran";
        var sqlQuery = "\n        SELECT\n            ".concat(createdFromAlias, ".").concat(transaction_1.TransactionFields.RecordType, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n            JOIN ").concat(transaction_1.TransactionRecordType, " AS ").concat(createdFromAlias, " on ").concat(createdFromAlias, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.CreatedFrom, "\n        WHERE\n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(recordId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (result && result.length > 0) {
            return result[0][transaction_1.TransactionStandardFields.RecordType] === transaction_1.TransactionTypes.PurchaseOrder;
        }
        return false;
    };
    exports.isImportBillCreatedFromPurchaseOrder = isImportBillCreatedFromPurchaseOrder;
});
