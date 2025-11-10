/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../lib/arrayLib", "../dao/expenseCategoryDAO", "./accountEntity", "./taxCodeEntity", "../lib/sleAPILib", "../lib/clientCacheLib", "./subsidiaryEntity", "../types/transaction"], function (require, exports, tslib_1, arrayLib_1, expenseCategoryDAO_1, accountEntity_1, taxCodeEntity_1, sleAPILib_1, clientCacheLib_1, subsidiaryEntity_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeExpenseCategoryById = exports.getExpenseCategorySublistPosition = exports.addExpenseCategoryIfNotPresent = exports.getExpenseCategoryId = exports.getExpenseCategoryIds = exports.createExpenseCategories = exports.createDefaultExpenseCategories = exports.getExpenseCategoryIdFromScriptId = void 0;
    var expenseCategoryCache = new clientCacheLib_1.ClientCache();
    var getExpenseCategoryIdFromScriptId = function (scriptId) {
        if (!scriptId) {
            return null;
        }
        return expenseCategoryCache.get({
            key: scriptId,
            loader: function () { return (0, exports.getExpenseCategoryId)(scriptId); }
        });
    };
    exports.getExpenseCategoryIdFromScriptId = getExpenseCategoryIdFromScriptId;
    var createDefaultExpenseCategories = function (expenseCategoriesStaticData) {
        var account = (0, accountEntity_1.getFirstExpenseAccount)();
        var validSubsidiaries = (0, subsidiaryEntity_1.getActiveAndNoEliminationSubsidiaries)(account === null || account === void 0 ? void 0 : account.subsidiaries);
        var taxCodesMap = (0, taxCodeEntity_1.getTaxCodesIdByNames)([
            sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
            sleAPILib_1.TAX_CODES.CIDE_IMPORTACAO_BR,
            sleAPILib_1.TAX_CODES.COFINS_IMPORTACAO_BENS_BR,
            sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
            sleAPILib_1.TAX_CODES.II_IMPORTACAO_BENS_BR,
            sleAPILib_1.TAX_CODES.IPI_IMPORTACAO_BENS_BR,
            sleAPILib_1.TAX_CODES.PIS_IMPORTACAO_BENS_BR
        ]);
        var expenseCategoriesData = expenseCategoriesStaticData.map(function (staticData) {
            return tslib_1.__assign(tslib_1.__assign({}, staticData), { subsidiaries: validSubsidiaries, expenseAccount: account === null || account === void 0 ? void 0 : account.id, taxCodes: staticData.taxCodes.map(function (taxCode) { return taxCodesMap[taxCode]; }) });
        });
        (0, exports.createExpenseCategories)(expenseCategoriesData);
    };
    exports.createDefaultExpenseCategories = createDefaultExpenseCategories;
    var createExpenseCategories = function (expenseCategories) {
        var expenseCategoryIds = (0, exports.getExpenseCategoryIds)(expenseCategories.map(function (field) { return field.externalId; }));
        expenseCategories.forEach(function (otherSublistField) {
            var existingField = (0, arrayLib_1.findObjectByKey)(expenseCategoryIds, "externalId", otherSublistField.externalId);
            if (!existingField) {
                (0, expenseCategoryDAO_1.createExpenseCategory)(otherSublistField);
            }
        });
    };
    exports.createExpenseCategories = createExpenseCategories;
    var getExpenseCategoryIds = function (scriptIds) {
        return (0, expenseCategoryDAO_1.queryExpenseCategoryIds)(scriptIds);
    };
    exports.getExpenseCategoryIds = getExpenseCategoryIds;
    var getExpenseCategoryId = function (scriptId) {
        var queryResult = (0, expenseCategoryDAO_1.queryExpenseCategoryIds)([scriptId]);
        if (!queryResult || queryResult.length < 1)
            return null;
        return queryResult[0].id;
    };
    exports.getExpenseCategoryId = getExpenseCategoryId;
    var addExpenseCategoryIfNotPresent = function (currentRecord, expenseId) {
        if ((0, exports.getExpenseCategorySublistPosition)(currentRecord, expenseId) > -1)
            return;
        currentRecord.selectNewLine({ sublistId: transaction_1.TransactionSublists.Expense });
        currentRecord.setCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Expense,
            fieldId: transaction_1.TransactionExpensesSublistFields.Category,
            value: expenseId,
            ignoreFieldChange: false,
            forceSyncSourcing: true
        });
        currentRecord.setCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Expense,
            fieldId: transaction_1.TransactionExpensesSublistFields.Amount,
            value: 0,
            ignoreFieldChange: true
        });
        currentRecord.commitLine({ sublistId: transaction_1.TransactionSublists.Expense });
    };
    exports.addExpenseCategoryIfNotPresent = addExpenseCategoryIfNotPresent;
    var getExpenseCategorySublistPosition = function (currentRecord, expenseId) {
        var lineCount = currentRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Expense });
        var expenseCategoryPosition = -1;
        for (var line = 0; line < lineCount; line++) {
            var expenseCategoryId = currentRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Expense,
                fieldId: transaction_1.TransactionExpensesSublistFields.Category,
                line: line
            });
            if (expenseCategoryId == expenseId) {
                expenseCategoryPosition = line;
                break;
            }
        }
        return expenseCategoryPosition;
    };
    exports.getExpenseCategorySublistPosition = getExpenseCategorySublistPosition;
    var removeExpenseCategoryById = function (currentRecord, expenseId) {
        var expenseCategoryPosition = (0, exports.getExpenseCategorySublistPosition)(currentRecord, expenseId);
        if (expenseCategoryPosition < 0)
            return;
        currentRecord.removeLine({
            sublistId: transaction_1.TransactionSublists.Expense,
            line: expenseCategoryPosition,
            ignoreRecalc: true
        });
    };
    exports.removeExpenseCategoryById = removeExpenseCategoryById;
});
