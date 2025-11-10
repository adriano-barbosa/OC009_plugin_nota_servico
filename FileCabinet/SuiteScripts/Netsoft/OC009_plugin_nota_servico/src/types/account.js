/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AccountTypes = exports.AccountSubsidiaryFields = exports.AccountFields = exports.AccountSubsidiaryTable = exports.AccountTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.AccountTable = "account";
    exports.AccountSubsidiaryTable = "AccountSubsidiaryMap";
    // Stryker restore all
    var AccountFields;
    (function (AccountFields) {
        AccountFields["Id"] = "id";
        AccountFields["AccountType"] = "accttype";
        AccountFields["DisplayName"] = "accountsearchdisplayname";
        AccountFields["Subsidiary"] = "subsidiary";
        AccountFields["IsInactive"] = "isinactive";
        AccountFields["Parent"] = "parent";
    })(AccountFields = exports.AccountFields || (exports.AccountFields = {}));
    var AccountSubsidiaryFields;
    (function (AccountSubsidiaryFields) {
        AccountSubsidiaryFields["AccountId"] = "account";
        AccountSubsidiaryFields["SubsidiaryId"] = "subsidiary";
    })(AccountSubsidiaryFields = exports.AccountSubsidiaryFields || (exports.AccountSubsidiaryFields = {}));
    var AccountTypes;
    (function (AccountTypes) {
        AccountTypes["AccountsReceivable"] = "AcctRec";
        AccountTypes["AccountsPayable"] = "AcctPay";
        AccountTypes["Bank"] = "Bank";
        AccountTypes["Expense"] = "Expense";
        AccountTypes["OtherExpense"] = "OthExpense";
    })(AccountTypes = exports.AccountTypes || (exports.AccountTypes = {}));
});
