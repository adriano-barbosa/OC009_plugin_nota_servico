/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/account", "./dao"], function (require, exports, account_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryAccountNameById = exports.querySubsidiaryChartsOfAccounts = exports.queryFirstExpenseAccount = exports.querySubsidiaryBankAccounts = void 0;
    var querySubsidiaryBankAccounts = function (subsidiaryId) {
        if (!subsidiaryId)
            return null;
        var result = [];
        var bankingInformationWrapper = new dao_1.QueryWrapper();
        var queryResults = bankingInformationWrapper.runSuiteQL("\n        SELECT\n            ".concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, " as id,\n            ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.DisplayName, " as name\n        FROM ").concat(account_1.AccountTable, "\n        INNER JOIN ").concat(account_1.AccountSubsidiaryTable, " (NOLOCK) ON ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.AccountId, " = ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, "\n        AND ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.SubsidiaryId, " = '").concat(subsidiaryId, "'\n        WHERE ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.AccountType, " = '").concat(account_1.AccountTypes.Bank, "'\n    "));
        result = queryResults;
        return result;
    };
    exports.querySubsidiaryBankAccounts = querySubsidiaryBankAccounts;
    var queryFirstExpenseAccount = function () {
        var result = null;
        var bankingInformationWrapper = new dao_1.QueryWrapper();
        var query = "\n        SELECT TOP 1\n            ".concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, ",\n            ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.DisplayName, ",\n            ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Subsidiary, "\n        FROM ").concat(account_1.AccountTable, "\n        WHERE ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.AccountType, " IN ('").concat(account_1.AccountTypes.Expense, "', '").concat(account_1.AccountTypes.OtherExpense, "')\n    ");
        var queryResults = bankingInformationWrapper.runSuiteQL(query);
        if (queryResults && queryResults.length > 0) {
            result = {
                id: queryResults[0][account_1.AccountFields.Id],
                name: queryResults[0][account_1.AccountFields.DisplayName],
                subsidiaries: queryResults[0][account_1.AccountFields.Subsidiary].split(",").map(function (id) { return id.trim(); })
            };
        }
        return result;
    };
    exports.queryFirstExpenseAccount = queryFirstExpenseAccount;
    var querySubsidiaryChartsOfAccounts = function (subsidiaryId) {
        if (!subsidiaryId)
            return null;
        var result = [];
        var accountWrapper = new dao_1.QueryWrapper();
        var queryResults = accountWrapper.runSuiteQL("\n        SELECT\n            ".concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, " as id,\n            ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.DisplayName, " as name\n        FROM ").concat(account_1.AccountTable, "\n        INNER JOIN ").concat(account_1.AccountSubsidiaryTable, " (NOLOCK) ON ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.AccountId, " = ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, "\n        WHERE ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.SubsidiaryId, " = '").concat(subsidiaryId, "'\n            AND ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.IsInactive, " = 'F'\n    "));
        result = queryResults;
        return result;
    };
    exports.querySubsidiaryChartsOfAccounts = querySubsidiaryChartsOfAccounts;
    var queryAccountNameById = function (accountId) {
        if (!accountId)
            return null;
        var queryResult = new dao_1.QueryWrapper().runSuiteQL("\n        SELECT\n            ".concat(account_1.AccountTable, ".").concat(account_1.AccountFields.DisplayName, "\n        FROM\n            ").concat(account_1.AccountTable, "\n        WHERE\n            ").concat(account_1.AccountTable, ".").concat(account_1.AccountFields.Id, " = ").concat(accountId));
        var accountName = "";
        if (queryResult && queryResult.length > 0) {
            accountName = queryResult[0][account_1.AccountFields.DisplayName];
        }
        return accountName;
    };
    exports.queryAccountNameById = queryAccountNameById;
});
