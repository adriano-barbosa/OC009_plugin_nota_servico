/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/transaction"], function (require, exports, dao_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTransactionLocationFromMainLine = exports.queryTransactionLocationFromFirstItem = void 0;
    var queryTransactionLocationFromFirstItem = function (transactionId) {
        var sql = "SELECT TOP 1 ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Location, "\n                 FROM ").concat(transaction_1.TransactionLineTable, " (NOLOCK)\n                 WHERE ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId);
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            return result[0][transaction_1.TransactionLineStandardFields.Location];
        }
        return null;
    };
    exports.queryTransactionLocationFromFirstItem = queryTransactionLocationFromFirstItem;
    var queryTransactionLocationFromMainLine = function (transactionId) {
        var sql = "SELECT TOP 1 ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Location, "\n                 FROM ").concat(transaction_1.TransactionLineTable, " (NOLOCK)\n                 WHERE ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, " AND \n                       ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T'");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            return result[0][transaction_1.TransactionLineStandardFields.Location];
        }
        return null;
    };
    exports.queryTransactionLocationFromMainLine = queryTransactionLocationFromMainLine;
});
