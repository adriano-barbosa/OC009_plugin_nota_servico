/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/accountDAO"], function (require, exports, accountDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAccountNameById = exports.getSubsidiaryChartOfAccounts = exports.getFirstExpenseAccount = exports.getSubsidiaryBankAccounts = void 0;
    var getSubsidiaryBankAccounts = function (subsidiaryId) {
        return (0, accountDAO_1.querySubsidiaryBankAccounts)(subsidiaryId);
    };
    exports.getSubsidiaryBankAccounts = getSubsidiaryBankAccounts;
    var getFirstExpenseAccount = function () {
        return (0, accountDAO_1.queryFirstExpenseAccount)();
    };
    exports.getFirstExpenseAccount = getFirstExpenseAccount;
    var getSubsidiaryChartOfAccounts = function (subsidiaryId) {
        return (0, accountDAO_1.querySubsidiaryChartsOfAccounts)(subsidiaryId);
    };
    exports.getSubsidiaryChartOfAccounts = getSubsidiaryChartOfAccounts;
    var getAccountNameById = function (accountId) {
        return (0, accountDAO_1.queryAccountNameById)(accountId);
    };
    exports.getAccountNameById = getAccountNameById;
});
