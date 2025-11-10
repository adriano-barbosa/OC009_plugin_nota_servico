/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ExpenseCategoryFields = exports.ExpenseCategoryValues = exports.ExpenseCategoryTable = exports.ExpenseCategoryRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ExpenseCategoryRecordType = "expensecategory";
    exports.ExpenseCategoryTable = "expensecategory";
    // Stryker restore all
    var ExpenseCategoryValues;
    (function (ExpenseCategoryValues) {
        ExpenseCategoryValues["AFRMM"] = "brl_afrmm_expense_category";
        ExpenseCategoryValues["FREIGHT"] = "brl_freight_expense_category";
        ExpenseCategoryValues["INSURANCE"] = "brl_insurance_expense_category";
        ExpenseCategoryValues["OTHER_COSTS"] = "brl_other_costs_expense_category";
        ExpenseCategoryValues["SISCOMEX_FEE"] = "brl_siscomex_fee_expense_category";
    })(ExpenseCategoryValues = exports.ExpenseCategoryValues || (exports.ExpenseCategoryValues = {}));
    var ExpenseCategoryFields;
    (function (ExpenseCategoryFields) {
        ExpenseCategoryFields["Name"] = "name";
        ExpenseCategoryFields["Description"] = "description";
        ExpenseCategoryFields["Id"] = "id";
        ExpenseCategoryFields["ExternalId"] = "externalid";
        ExpenseCategoryFields["ExpenseAccount"] = "expenseacct";
        ExpenseCategoryFields["Subsidiary"] = "subsidiary";
        ExpenseCategoryFields["TaxCode"] = "custrecord_fte_exp_category_m_tax_code";
        ExpenseCategoryFields["StandardRecord"] = "custrecord_brl_expcat_f_std_record";
    })(ExpenseCategoryFields = exports.ExpenseCategoryFields || (exports.ExpenseCategoryFields = {}));
});
