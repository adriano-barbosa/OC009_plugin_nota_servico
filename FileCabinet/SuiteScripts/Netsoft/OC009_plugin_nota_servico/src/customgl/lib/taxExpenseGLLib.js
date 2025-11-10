/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Creates a debit custom gl line for the Tax Type Expenses Account and a credit custom gl line for the Item Income Account for taxes that have
 * the flag Tax Included In Net Amount checked or (Tax Included In Net Amount unchecked and Does not add to transaction total unchecked).
 * @param adjustTaxExpenseData Object with information necessary to create GL lines for tax adjustments
 */
function adjustTaxExpenseRevenue(adjustTaxExpenseData) {
    var taxExpenseMemo = translate(translationKeys.CUSTOMGL_TAX_EXPENSE_MEMO);
    var revenueAdjustmentMemo = translate(translationKeys.CUSTOMGL_REVENUE_ADJUSTMENT_MEMO);
    for (var itemReference in adjustTaxExpenseData.items) {
        if (adjustTaxExpenseData.items.hasOwnProperty(itemReference)) {
            var item = adjustTaxExpenseData.items[itemReference];
            adjustTaxExpensesForItem(item, adjustTaxExpenseData, taxExpenseMemo, revenueAdjustmentMemo);
        }
    }
}
function adjustTaxExpensesForItem(item, adjustTaxExpenseData, taxExpenseMemo, revenueAdjustmentMemo) {
    var revenueAdjustmentAccount = getTaxAdjustmentAccount(adjustTaxExpenseData.isAdvancedRevenueManagementEnabled, item);
    item.taxDetails.forEach(function (taxDetail) {
        var taxType = taxDetail.taxType;
        if (taxType.taxInNetAmount || (!taxType.taxInNetAmount && !taxType.doesNotAddToTotal)) {
            if (taxType.expenseAccount) {
                var taxAmount = roundOff(multiply(Number(taxDetail.amount), adjustTaxExpenseData.exchangeRate));
                var taxExpenseCustomLine = {
                    amount: taxAmount,
                    account: taxType.expenseAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId,
                    memo: taxExpenseMemo
                };
                var revenueAdjustmentCustomLine = {
                    amount: taxAmount,
                    account: revenueAdjustmentAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId,
                    memo: revenueAdjustmentMemo
                };
                addDebitCustomLine(adjustTaxExpenseData.customLines, adjustTaxExpenseData.isCancellation ? revenueAdjustmentCustomLine : taxExpenseCustomLine);
                addCreditCustomLine(adjustTaxExpenseData.customLines, adjustTaxExpenseData.isCancellation ? taxExpenseCustomLine : revenueAdjustmentCustomLine);
            }
            else {
                var errorMessage = translate(translationKeys.CUSTOMGL_NO_COMPLEMENTARY_ACCOUNT_FOUND_ERR_MSG, [taxType.name]);
                throw nlapiCreateError("TAX_TYPE_COMPLEMENTARY_ACCOUNT_NOT_FOUND", errorMessage);
            }
        }
    });
}
function getTaxAdjustmentAccount(isAdvancedRevenueManagement, item) {
    return isAdvancedRevenueManagement
        ? item.intercompanyDeferredRevenueAccount || item.deferredRevenueAccount
        : item.intercompanyIncomeAccount || item.incomeAccount;
}
/**
 * Creates a 'Credit Line' for the tax type Payables Account and a 'Debit Line' for the tax type Complementary Account when is not a puchase transaction
 * Creates a 'Debit Line' for the tax type Receivables Account and a 'Credit Line' for the tax type Complementary Account when it's a puchase transaction
 * for each transaction/installment with withheld csrf or irrf_pj amount.
 * @param customLines Object used to manage gl custom lines
 * @param selectedLinesData Transaction selected lines data
 * @param isPurchase A flag to indicate if the transaction type is a purchase
 * @param exchangeRate Transaction exchange rate
 */
function adjustWitheldTaxes(customLines, selectedLinesData, isPurchase, exchangeRate) {
    var nexusId = getNexusIdFromFirstInstallment(selectedLinesData);
    var csrfIrrfPjTaxTypeAccounts = getCsrfIrrfPjTaxTypeAccounts(nexusId);
    for (var _i = 0, selectedLinesData_1 = selectedLinesData; _i < selectedLinesData_1.length; _i++) {
        var selectedLineData = selectedLinesData_1[_i];
        var csrfTaxType = selectedLineData.csrfTaxType;
        var irrfPjTaxType = selectedLineData.irrfPjTaxType;
        if (selectedLineData.csrfAmount > 0) {
            if (!csrfIrrfPjTaxTypeAccounts[csrfTaxType].complementaryAccount) {
                var errorMessage = translate(translationKeys.CUSTOMGL_NO_COMPLEMENTARY_ACCOUNT_FOUND_ERR_MSG, [csrfTaxType]);
                throw nlapiCreateError("TAX_TYPE_COMPLEMENTARY_ACCOUNT_NOT_FOUND", errorMessage);
            }
            var csrfAmount = roundOff(multiply(selectedLineData.csrfAmount, exchangeRate));
            addCustomLines(customLines, csrfAmount, csrfIrrfPjTaxTypeAccounts[csrfTaxType], isPurchase);
        }
        if (selectedLineData.irrfPjAmount > 0) {
            if (!csrfIrrfPjTaxTypeAccounts[irrfPjTaxType].complementaryAccount) {
                var errorMessage = translate(translationKeys.CUSTOMGL_NO_COMPLEMENTARY_ACCOUNT_FOUND_ERR_MSG, [irrfPjTaxType]);
                throw nlapiCreateError("TAX_TYPE_COMPLEMENTARY_ACCOUNT_NOT_FOUND", errorMessage);
            }
            var irrfPjAmount = roundOff(multiply(selectedLineData.irrfPjAmount, exchangeRate));
            addCustomLines(customLines, irrfPjAmount, csrfIrrfPjTaxTypeAccounts[irrfPjTaxType], isPurchase);
        }
    }
}
function addCustomLines(customLines, taxAmount, taxTypeAccounts, isPurchase) {
    if (isPurchase) {
        addDebitCustomLine(customLines, {
            amount: taxAmount,
            account: taxTypeAccounts.receivablesAccount
        });
        addCreditCustomLine(customLines, {
            amount: taxAmount,
            account: taxTypeAccounts.complementaryAccount
        });
    }
    else {
        addCreditCustomLine(customLines, {
            amount: taxAmount,
            account: taxTypeAccounts.payablesAccount
        });
        addDebitCustomLine(customLines, {
            amount: taxAmount,
            account: taxTypeAccounts.complementaryAccount
        });
    }
}
function getNexusIdFromFirstInstallment(selectedLinesData) {
    return (selectedLinesData === null || selectedLinesData === void 0 ? void 0 : selectedLinesData[0]) ? selectedLinesData[0].nexusId : 0;
}
