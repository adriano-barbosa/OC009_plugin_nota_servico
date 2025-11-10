/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../const/translationKeys", "../../../lib/sleAPILib", "../../../types/expenseCategory"], function (require, exports, translationKeys_1, sleAPILib_1, expenseCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ExpenseCategories = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ExpenseCategories = [
        {
            externalId: expenseCategory_1.ExpenseCategoryValues.AFRMM,
            name: translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY,
            description: translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY_DESCRIPTION,
            standardRecord: true,
            translations: [
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Name,
                    translationKey: translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY
                },
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Description,
                    translationKey: translationKeys_1.TranslationKeys.BRL_AFRMM_EXPENSE_CATEGORY_DESCRIPTION
                }
            ],
            taxCodes: [sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR]
        },
        {
            externalId: expenseCategory_1.ExpenseCategoryValues.FREIGHT,
            name: translationKeys_1.TranslationKeys.BRL_FREIGHT_EXPENSE_CATEGORY,
            description: translationKeys_1.TranslationKeys.BRL_FREIGHT_EXPENSE_CATEGORY_DESCRIPTION,
            standardRecord: true,
            translations: [
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Name,
                    translationKey: translationKeys_1.TranslationKeys.BRL_FREIGHT_EXPENSE_CATEGORY
                },
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Description,
                    translationKey: translationKeys_1.TranslationKeys.BRL_FREIGHT_EXPENSE_CATEGORY_DESCRIPTION
                }
            ],
            taxCodes: [
                sleAPILib_1.TAX_CODES.CIDE_IMPORTACAO_BR,
                sleAPILib_1.TAX_CODES.COFINS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.II_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.IPI_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.PIS_IMPORTACAO_BENS_BR
            ]
        },
        {
            externalId: expenseCategory_1.ExpenseCategoryValues.INSURANCE,
            name: translationKeys_1.TranslationKeys.BRL_INSURANCE_EXPENSE_CATEGORY,
            description: translationKeys_1.TranslationKeys.BRL_INSURANCE_EXPENSE_CATEGORY_DESCRIPTION,
            standardRecord: true,
            translations: [
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Name,
                    translationKey: translationKeys_1.TranslationKeys.BRL_INSURANCE_EXPENSE_CATEGORY
                },
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Description,
                    translationKey: translationKeys_1.TranslationKeys.BRL_INSURANCE_EXPENSE_CATEGORY_DESCRIPTION
                }
            ],
            taxCodes: [
                sleAPILib_1.TAX_CODES.CIDE_IMPORTACAO_BR,
                sleAPILib_1.TAX_CODES.COFINS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.II_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.IPI_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.PIS_IMPORTACAO_BENS_BR
            ]
        },
        {
            externalId: expenseCategory_1.ExpenseCategoryValues.SISCOMEX_FEE,
            name: translationKeys_1.TranslationKeys.BRL_SISCOMEX_FEE_EXPENSE_CATEGORY,
            description: translationKeys_1.TranslationKeys.BRL_SISCOMEX_FEE_EXPENSE_CATEGORY_DESCRIPTION,
            standardRecord: true,
            translations: [
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Name,
                    translationKey: translationKeys_1.TranslationKeys.BRL_SISCOMEX_FEE_EXPENSE_CATEGORY
                },
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Description,
                    translationKey: translationKeys_1.TranslationKeys.BRL_SISCOMEX_FEE_EXPENSE_CATEGORY_DESCRIPTION
                }
            ],
            taxCodes: [
                sleAPILib_1.TAX_CODES.CIDE_IMPORTACAO_BR,
                sleAPILib_1.TAX_CODES.COFINS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.II_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.IPI_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.PIS_IMPORTACAO_BENS_BR
            ]
        },
        {
            externalId: expenseCategory_1.ExpenseCategoryValues.OTHER_COSTS,
            name: translationKeys_1.TranslationKeys.BRL_OTHER_COSTS_EXPENSE_CATEGORY,
            description: translationKeys_1.TranslationKeys.BRL_OTHER_COSTS_EXPENSE_CATEGORY_DESCRIPTION,
            standardRecord: true,
            translations: [
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Name,
                    translationKey: translationKeys_1.TranslationKeys.BRL_OTHER_COSTS_EXPENSE_CATEGORY
                },
                {
                    fieldId: expenseCategory_1.ExpenseCategoryFields.Description,
                    translationKey: translationKeys_1.TranslationKeys.BRL_OTHER_COSTS_EXPENSE_CATEGORY_DESCRIPTION
                }
            ],
            taxCodes: [
                sleAPILib_1.TAX_CODES.CIDE_IMPORTACAO_BR,
                sleAPILib_1.TAX_CODES.COFINS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.ICMS_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.II_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.IPI_IMPORTACAO_BENS_BR,
                sleAPILib_1.TAX_CODES.PIS_IMPORTACAO_BENS_BR
            ]
        }
    ];
});
// Stryker restore all
