/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/account", "../types/fineInterest", "./dao", "../types/transaction"], function (require, exports, account_1, fineInterest_1, dao_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryFineInterestMandatoryFields = void 0;
    var queryFineInterestMandatoryFields = function (transactionType, transactionId) {
        var sql = "SELECT TOP 1 ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Location, ", ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, "\n                 FROM ").concat(transaction_1.TransactionLineTable, " (NOLOCK)\n                 JOIN ").concat(transaction_1.TransactionAccountingLineTable, " (NOLOCK)\n                    ON ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Transaction, " =\n                       ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, "\n                 JOIN ").concat(account_1.AccountTable, " (NOLOCK)\n                    ON ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, " = ").concat(transaction_1.TransactionAccountingLineTable, ".").concat(transaction_1.TransactionAccountingLineFields.Account, "\n                 WHERE ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, "\n                 AND   ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.AccountType, " = \n                    '").concat(transactionType === fineInterest_1.FineInterestCustomTransactionType ? account_1.AccountTypes.AccountsReceivable : account_1.AccountTypes.AccountsPayable, "'\n                ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (result && result.length > 0) {
            return {
                location: result[0][transaction_1.TransactionLineStandardFields.Location],
                account: result[0][account_1.AccountFields.Id]
            };
        }
        return null;
    };
    exports.queryFineInterestMandatoryFields = queryFineInterestMandatoryFields;
});
