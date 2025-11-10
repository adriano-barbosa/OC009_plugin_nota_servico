/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
// Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
var translationKeys = {
    CUSTOMGL_NO_COMPLEMENTARY_ACCOUNT_FOUND_ERR_MSG: "customgl_no_complementary_account_found_error_msg",
    CUSTOMGL_NO_CANCELATION_ACCOUNT_FOUND_ERR_MSG: "customgl_no_cancelation_account_found_error_msg",
    CUSTOMGL_NO_RETURN_GOODS_ACCOUNT_FOUND_ERR_MSG: "customgl_no_return_goods_account_found_error_msg",
    CUSTOMGL_REVENUE_ADJUSTMENT_MEMO: "customgl_revenue_adjustment_memo",
    CUSTOMGL_TAX_EXPENSE_MEMO: "customgl_tax_expense_memo",
    CUSTOMGL_REVENUE_REPOSTING_MEMO: "customgl_revenue_reposting_memo",
    CUSTOMGL_REVENUE_RECLASSIFICATION_MEMO: "customgl_revenue_reclassification_memo",
    CUSTOMGL_TAX_EXPENSE_REVERSAL: "customgl_tax_expense_reversal",
    CUSTOMGL_REVENUE_REVERSAL: "customgl_revenue_reversal"
};
var stringsRepo = {
    en_US: {
        customgl_no_complementary_account_found_error_msg: "NetSuite couldn't add GL lines to this transaction because the {1} tax type does not have a complementary account. Select a complementary account on the tax type record and try again.",
        customgl_no_cancelation_account_found_error_msg: "NetSuite couldn't add GL lines to the cancellation of the e-document because neither the {1} item nor the {2} subsidiary have a canceled sales account defined. Select a canceled sales account on the item or subsidiary record and try again.",
        customgl_no_return_goods_account_found_error_msg: "NetSuite couldn't add GL lines for the return of the goods because the {1} item does not have a returned goods account. Select a returned goods account on the item record and try again.",
        customgl_revenue_adjustment_memo: "Revenue adjustment",
        customgl_tax_expense_memo: "Tax expense",
        customgl_revenue_reposting_memo: "Revenue reposting",
        customgl_revenue_reclassification_memo: "Revenue reclassification",
        customgl_tax_expense_reversal: "Tax expense reversal",
        customgl_revenue_reversal: "Revenue reversal"
    },
    pt_BR: {
        customgl_no_complementary_account_found_error_msg: "O NetSuite não pôde adicionar linhas ao Livro Razão para essa transação porque o tipo de imposto {1} não possui uma conta de despesas. Selecione uma conta de despesas no registro do tipo de imposto e tente novamente.",
        customgl_no_cancelation_account_found_error_msg: "O NetSuite não pôde adicionar linhas contábeis para o cancelamento do documento eletrônico porque nem o item {1} nem a subsidiária {2} têm uma conta de vendas cancelada definida. Selecione uma conta de vendas cancelada no item ou registro da subsidiária e tente novamente.",
        customgl_no_return_goods_account_found_error_msg: "O NetSuite não pôde adicionar linhas contábeis para a devolução das mercadorias porque o item {1} não tem uma conta de mercadorias devolvidas. Selecione uma conta de mercadorias devolvidas no registro do item e tente novamente.",
        customgl_revenue_adjustment_memo: "Ajuste de receita",
        customgl_tax_expense_memo: "Despesa com imposto",
        customgl_revenue_reposting_memo: "Relançamento de receita",
        customgl_revenue_reclassification_memo: "Reclassificação de receita",
        customgl_tax_expense_reversal: "Estorno da despesa com imposto",
        customgl_revenue_reversal: "Estorno da receita"
    },
    es_AR: {
        customgl_no_complementary_account_found_error_msg: "NetSuite no pudo agregar líneas del GL a esta transacción, porque el tipo de impuesto {1} no tiene ninguna cuenta de gastos. Seleccione una cuenta de gastos en el registro de tipo de impuesto e inténtelo de nuevo.",
        customgl_no_cancelation_account_found_error_msg: "NetSuite no pudo agregar líneas del GL a la cancelación del documento electrónico, porque ni el artículo {1} ni la subsidiaria {2} tienen una cuenta de ventas canceladas definida. Seleccione una cuenta de ventas canceladas en el registro del artículo o la subsidiaria e inténtelo de nuevo.",
        customgl_no_return_goods_account_found_error_msg: "NetSuite no pudo agregar líneas del GL para la devolución de los bienes, porque el artículo {1} no tiene ninguna cuenta de bienes devueltos. Seleccione una cuenta de bienes devueltos en el registro del artículo e inténtelo de nuevo.",
        customgl_revenue_adjustment_memo: "Ajuste de ingresos",
        customgl_tax_expense_memo: "Gastos de impuestos",
        customgl_revenue_reposting_memo: "Recontabilización de ingresos",
        customgl_revenue_reclassification_memo: "Reclasificación de ingresos",
        customgl_tax_expense_reversal: "Reversión de gastos de impuestos",
        customgl_revenue_reversal: "Reversión de ingresos"
    }
};
// Stryker restore all
/**
 * Translates given translation key to current user language and replace placeholders values. Placeholders indexes start with 1. Example "The quick brown {1} jumps over the {2}."
 * @param {string} translationKey The translation key to be look up in the strings repository.
 * @param {string[]} params An array of string values to be replaced in string placeholders.
 * @returns {string} The translated string
 */
function translate(translationKey, params) {
    var translationResult = "";
    var targetLanguage = nlapiGetContext().getPreference("LANGUAGE");
    if (Object.keys(stringsRepo).indexOf(targetLanguage) === -1) {
        targetLanguage = "en_US";
    }
    if (Object.keys(stringsRepo[targetLanguage]).indexOf(translationKey) > -1) {
        translationResult = stringsRepo[targetLanguage][translationKey];
    }
    else {
        translationResult = "Translation key '" + translationKey + "' not found";
    }
    if (params) {
        for (var i = 0; i < params.length; i++) {
            translationResult = translationResult.replace("{" + (i + 1) + "}", params[i]);
        }
    }
    return translationResult;
}
