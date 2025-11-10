/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "./dao", "../lib/translationSublistLib", "../translator/translator", "../types/expenseCategory"], function (require, exports, record, dao_1, translationSublistLib_1, translator_1, expenseCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryExpenseCategoryIds = exports.setExpenseCategoryData = exports.updateExpenseCategory = exports.createExpenseCategory = void 0;
    function createExpenseCategory(expenseCategoryData) {
        var expenseCategoryNewRecord = record.create({
            type: expenseCategory_1.ExpenseCategoryRecordType,
            isDynamic: true
        });
        expenseCategoryNewRecord = setExpenseCategoryData(expenseCategoryNewRecord, expenseCategoryData);
        (0, translationSublistLib_1.fillTranslationsSublist)(expenseCategoryNewRecord, expenseCategoryData.translations);
        return expenseCategoryNewRecord.save();
    }
    exports.createExpenseCategory = createExpenseCategory;
    function updateExpenseCategory(expenseCategoryData, expenseCategoryInternalId) {
        var expenseCategoryExistingRecord = record.load({
            type: expenseCategory_1.ExpenseCategoryRecordType,
            id: expenseCategoryInternalId,
            isDynamic: true
        });
        expenseCategoryExistingRecord = setExpenseCategoryData(expenseCategoryExistingRecord, expenseCategoryData);
        (0, translationSublistLib_1.fillTranslationsSublist)(expenseCategoryExistingRecord, expenseCategoryData.translations);
        return expenseCategoryExistingRecord.save();
    }
    exports.updateExpenseCategory = updateExpenseCategory;
    function setExpenseCategoryData(expenseCategoryNewRecord, expenseCategoryData) {
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.Name, value: (0, translator_1.translate)(expenseCategoryData.name) });
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.Description, value: (0, translator_1.translate)(expenseCategoryData.description) });
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.ExternalId, value: expenseCategoryData.externalId });
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.ExpenseAccount, value: expenseCategoryData.expenseAccount });
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.Subsidiary, value: expenseCategoryData.subsidiaries });
        expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.StandardRecord, value: expenseCategoryData.standardRecord });
        if (expenseCategoryData.taxCodes) {
            expenseCategoryNewRecord.setValue({ fieldId: expenseCategory_1.ExpenseCategoryFields.TaxCode, value: expenseCategoryData.taxCodes });
        }
        return expenseCategoryNewRecord;
    }
    exports.setExpenseCategoryData = setExpenseCategoryData;
    function queryExpenseCategoryIds(externalId) {
        if (externalId == null || externalId.length === 0)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(expenseCategory_1.ExpenseCategoryFields.Id, ",\n            ").concat(expenseCategory_1.ExpenseCategoryFields.ExternalId, "\n        FROM ").concat(expenseCategory_1.ExpenseCategoryTable, "\n        WHERE ").concat(expenseCategory_1.ExpenseCategoryFields.ExternalId, " IN ('").concat(externalId.join("','"), "')\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult.map(function (result) {
                return {
                    id: result[expenseCategory_1.ExpenseCategoryFields.Id],
                    externalId: result[expenseCategory_1.ExpenseCategoryFields.ExternalId]
                };
            });
        }
        return null;
    }
    exports.queryExpenseCategoryIds = queryExpenseCategoryIds;
});
