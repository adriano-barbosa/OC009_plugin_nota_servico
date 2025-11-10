/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
//prettier-ignore
// Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
var TAX_CODES = {
    CSRF_RETIDO_BR: "CSRF_RETIDO_BR",
    CSRF_RETIDO_COMPRA_BR: "CSRF_RETIDO_COMPRA_BR",
    IRRF_PJ_RETIDO_BR: "IRRF_PJ_RETIDO_BR",
    IRRF_PJ_RETIDO_COMPRA_BR: "IRRF_PJ_RETIDO_COMPRA_BR"
};
// Stryker restore all
/**
 * Get all distinct Tax Types from the transaction along with its additional information from the Tax Type record
 * @param transactionRecord Record with information from the current transaction
 * @returns {TransactionTaxTypes} Distinct Tax Types from the transaction
 */
function getDistinctTransactionTaxTypes(transactionRecord) {
    var taxTypes = {};
    var taxDetailsCount = transactionRecord.getLineItemCount(TransactionSublists.TaxDetails);
    for (var i = 1; i <= taxDetailsCount; i++) {
        var taxTypeId = transactionRecord.getLineItemValue(TransactionSublists.TaxDetails, TaxDetailsFields.TaxType, i);
        if (taxTypeId) {
            taxTypes[taxTypeId] = {
                expenseAccount: null,
                taxInNetAmount: false
            };
        }
    }
    if (Object.keys(taxTypes).length > 0) {
        var taxTypeSearch = nlapiSearchRecordBrl(Records.TaxType, null, [new nlobjSearchFilter(TaxTypeFields.InternalId, null, Operators.AnyOf, Object.keys(taxTypes))], [
            new nlobjSearchColumn(TaxTypeFields.Name),
            new nlobjSearchColumn(TaxTypeFields.DoesNotAddToTotal),
            new nlobjSearchColumn(TaxTypeFields.PostToItemCost),
            new nlobjSearchColumn(TaxTypeFields.TaxInNetAmount),
            new nlobjSearchColumn(TaxTypeFields.ReverseCharge),
            new nlobjSearchColumn(TaxTypeFields.PayablesAccount)
        ]);
        if (taxTypeSearch) {
            for (var _i = 0, taxTypeSearch_1 = taxTypeSearch; _i < taxTypeSearch_1.length; _i++) {
                var taxType = taxTypeSearch_1[_i];
                var taxTypeId = taxType.getId();
                taxTypes[taxTypeId].name = taxType.getValue(TaxTypeFields.Name);
                taxTypes[taxTypeId].doesNotAddToTotal = parseBooleanFromString(taxType.getValue(TaxTypeFields.DoesNotAddToTotal));
                taxTypes[taxTypeId].postToItemCost = parseBooleanFromString(taxType.getValue(TaxTypeFields.PostToItemCost));
                taxTypes[taxTypeId].taxInNetAmount = parseBooleanFromString(taxType.getValue(TaxTypeFields.TaxInNetAmount));
                taxTypes[taxTypeId].reverseCharge = parseBooleanFromString(taxType.getValue(TaxTypeFields.ReverseCharge));
            }
        }
        var nexusId = transactionRecord.getFieldValue(TransactionFields.Nexus);
        var taxTypeComplementaryAccountSearch = nlapiSearchRecordBrl(Records.ComplementaryAccount, null, [createTaxTypeExpensesAccountsFilters(Object.keys(taxTypes), nexusId)], [new nlobjSearchColumn(ComplementaryAccountFields.TaxType), new nlobjSearchColumn(ComplementaryAccountFields.Account)]);
        if (taxTypeComplementaryAccountSearch) {
            for (var _a = 0, taxTypeComplementaryAccountSearch_1 = taxTypeComplementaryAccountSearch; _a < taxTypeComplementaryAccountSearch_1.length; _a++) {
                var taxTypeExpensesAccounts = taxTypeComplementaryAccountSearch_1[_a];
                var taxTypeId = taxTypeExpensesAccounts.getValue(ComplementaryAccountFields.TaxType).toString();
                taxTypes[taxTypeId].expenseAccount = taxTypeExpensesAccounts.getValue(ComplementaryAccountFields.Account);
            }
        }
    }
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    nlapiLogExecution("DEBUG", "taxTypes", JSON.stringify(taxTypes));
    return taxTypes;
}
/**
 * Creates the filter that is used in the search that returns the Expenses Accounts given a list of Tax Types and its Nexus
 * @param {string[]} taxTypesIds List of Tax Type ids to search for the Expenses Account
 * @param {string} nexusId Nexus Id to filter the Expense Accounts
 * @returns {[string[], string, string[]]} Expenses Account filter object to be used by the nlapiSearchRecord function
 */
function createTaxTypeExpensesAccountsFilters(taxTypesIds, nexusId) {
    var nexusCondition = [ComplementaryAccountFields.Nexus, Operators.EqualTo, nexusId];
    var taxTypesConditions = [];
    for (var i = 0; i < taxTypesIds.length; i++) {
        taxTypesConditions.push([ComplementaryAccountFields.TaxType, Operators.EqualTo, taxTypesIds[i]]);
        if (i !== taxTypesIds.length - 1) {
            taxTypesConditions.push(OR);
        }
    }
    return [nexusCondition, AND, taxTypesConditions];
}
function getCsrfTaxTypesMapByTaxCodeId() {
    var csrfTaxTypesByTaxCodeId = {};
    var csrfCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.CSRF_RETIDO_BR];
    var csrfInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.CSRF_RETIDO_BR];
    var csrfCompraCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.CSRF_RETIDO_COMPRA_BR];
    var csrfCompraInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.CSRF_RETIDO_COMPRA_BR];
    var taxCodeSearch = nlapiSearchRecordBrl(Records.TaxCode, null, [csrfCondition, OR, csrfInternalNameCondition, OR, csrfCompraCondition, OR, csrfCompraInternalNameCondition], [new nlobjSearchColumn(TaxCodeFields.InternalId), new nlobjSearchColumn(TaxCodeFields.TaxType)]);
    for (var _i = 0, taxCodeSearch_1 = taxCodeSearch; _i < taxCodeSearch_1.length; _i++) {
        var item = taxCodeSearch_1[_i];
        var taxCodeId = item.getValue(TaxCodeFields.InternalId);
        csrfTaxTypesByTaxCodeId[taxCodeId] = item.getText(TaxCodeFields.TaxType);
    }
    return csrfTaxTypesByTaxCodeId;
}
function getIrrfPjTaxTypesMapByTaxCodeId() {
    var irrfPjTaxTypesByTaxCodeId = {};
    var irrfPjCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_BR];
    var irrfPjInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_BR];
    var irrfPjCompraCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR];
    var irrfPjCompraInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR];
    var taxCodeSearch = nlapiSearchRecordBrl(Records.TaxCode, null, [irrfPjCondition, OR, irrfPjInternalNameCondition, OR, irrfPjCompraCondition, OR, irrfPjCompraInternalNameCondition], [new nlobjSearchColumn(TaxCodeFields.InternalId), new nlobjSearchColumn(TaxCodeFields.TaxType)]);
    for (var _i = 0, taxCodeSearch_2 = taxCodeSearch; _i < taxCodeSearch_2.length; _i++) {
        var item = taxCodeSearch_2[_i];
        var taxCodeId = item.getValue(TaxCodeFields.InternalId);
        irrfPjTaxTypesByTaxCodeId[taxCodeId] = item.getText(TaxCodeFields.TaxType);
    }
    return irrfPjTaxTypesByTaxCodeId;
}
/**
 * Gets the csrf and irrfPj payables account, receivables account and complementary account
 * @returns {Record<string, TaxTypeAccounts>} Key/value object with the tax type accounts
 */
function getCsrfIrrfPjTaxTypeAccounts(nexusId) {
    var taxTypesMap = {};
    var csrfIrrPjTaxTypeAccounts = {};
    var csrfCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.CSRF_RETIDO_BR];
    var csrfInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.CSRF_RETIDO_BR];
    var csrfCompraCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.CSRF_RETIDO_COMPRA_BR];
    var csrfCompraInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.CSRF_RETIDO_COMPRA_BR];
    var irrfPjCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_BR];
    var irrfPjInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_BR];
    var irrfPjCompraCondition = [TaxCodeFields.Name, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR];
    var irrfPjCompraInternalNameCondition = [TaxCodeFields.InternalName, Operators.Is, TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR];
    var nexusCondition = ["taxtype.nexus", Operators.AnyOf, nexusId];
    var taxCodeSearch = nlapiSearchRecordBrl(Records.TaxCode, null, [
        [
            csrfCondition,
            OR,
            csrfInternalNameCondition,
            OR,
            csrfCompraCondition,
            OR,
            csrfCompraInternalNameCondition,
            OR,
            irrfPjCondition,
            OR,
            irrfPjInternalNameCondition,
            OR,
            irrfPjCompraCondition,
            OR,
            irrfPjCompraInternalNameCondition
        ],
        AND,
        nexusCondition
    ], [
        new nlobjSearchColumn(TaxCodeFields.InternalId),
        new nlobjSearchColumn(TaxCodeFields.Name),
        new nlobjSearchColumn(TaxTypeFields.InternalId, Records.TaxType),
        new nlobjSearchColumn(TaxTypeFields.Name, Records.TaxType),
        new nlobjSearchColumn(TaxTypeFields.PayablesAccount, Records.TaxType),
        new nlobjSearchColumn(TaxTypeFields.ReceivablesAccount, Records.TaxType)
    ]);
    for (var _i = 0, taxCodeSearch_3 = taxCodeSearch; _i < taxCodeSearch_3.length; _i++) {
        var item = taxCodeSearch_3[_i];
        var taxTypeName = item.getValue(TaxTypeFields.Name, Records.TaxType);
        csrfIrrPjTaxTypeAccounts[taxTypeName] = {
            payablesAccount: item.getValue(TaxTypeFields.PayablesAccount, Records.TaxType),
            receivablesAccount: item.getValue(TaxTypeFields.ReceivablesAccount, Records.TaxType),
            complementaryAccount: null
        };
        taxTypesMap[Number(item.getValue(TaxTypeFields.InternalId, Records.TaxType))] = taxTypeName;
    }
    setTaxTypesComplementaryAccount(csrfIrrPjTaxTypeAccounts, taxTypesMap, nexusId);
    return csrfIrrPjTaxTypeAccounts;
}
function setTaxTypesComplementaryAccount(csrfIrrPjTaxTypeAccounts, taxTypesMap, nexusId) {
    if (!csrfIrrPjTaxTypeAccounts || Object.keys(csrfIrrPjTaxTypeAccounts).length < 1)
        return;
    var taxTypeComplementaryAccountsSearch = nlapiSearchRecordBrl(Records.ComplementaryAccount, null, [createTaxTypeExpensesAccountsFilters(Object.keys(taxTypesMap), String(nexusId))], [new nlobjSearchColumn(ComplementaryAccountFields.TaxType), new nlobjSearchColumn(ComplementaryAccountFields.Account)]);
    if (taxTypeComplementaryAccountsSearch) {
        for (var _i = 0, taxTypeComplementaryAccountsSearch_1 = taxTypeComplementaryAccountsSearch; _i < taxTypeComplementaryAccountsSearch_1.length; _i++) {
            var taxTypeComplementaryAccountSearch = taxTypeComplementaryAccountsSearch_1[_i];
            var taxTypeId = taxTypeComplementaryAccountSearch.getValue(ComplementaryAccountFields.TaxType).toString();
            csrfIrrPjTaxTypeAccounts[taxTypesMap[taxTypeId]].complementaryAccount = Number(taxTypeComplementaryAccountSearch.getValue(ComplementaryAccountFields.Account));
        }
    }
}
