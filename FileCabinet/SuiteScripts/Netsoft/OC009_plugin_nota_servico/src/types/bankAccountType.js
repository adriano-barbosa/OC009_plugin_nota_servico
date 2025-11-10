/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BankAccountTypeValues = exports.BankAccountTypeFields = exports.BankAccountTypeList = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BankAccountTypeList = "customlist_brl_bank_acct_type";
    var BankAccountTypeFields;
    (function (BankAccountTypeFields) {
        BankAccountTypeFields["Id"] = "id";
        BankAccountTypeFields["ScriptId"] = "scriptid";
    })(BankAccountTypeFields = exports.BankAccountTypeFields || (exports.BankAccountTypeFields = {}));
    var BankAccountTypeValues;
    (function (BankAccountTypeValues) {
        BankAccountTypeValues["BankAccountTypeChecking"] = "BANK_ACCT_TYPE_CHECKING";
        BankAccountTypeValues["BankAccountTypeSavings"] = "BANK_ACCT_TYPE_SAVINGS";
    })(BankAccountTypeValues = exports.BankAccountTypeValues || (exports.BankAccountTypeValues = {}));
});
// Stryker restore all
