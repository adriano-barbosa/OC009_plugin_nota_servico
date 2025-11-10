/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Manages the customization of custom gl lines for E-Document Cancellations
 * @param transactionRecord Record with information from the current transaction
 * @param customLines Object used to manage gl custom lines
 * @param book Accounting Book used to get the currency exchange rate
 */
function eDocumentCancellationGLHandler(transactionRecord, customLines, book) {
    var isAdvancedRevenueManagementEnabled = isFeatureEnabled(Features.AdvancedRevenueManagement);
    var isIntercompanyFeatureEnabled = isFeatureEnabled(Features.IntercompanyManagement);
    var items = getDistinctTransactionItems(transactionRecord, isAdvancedRevenueManagementEnabled, isIntercompanyFeatureEnabled);
    var subsidiary = getSubsidiary(transactionRecord.getFieldValue(TransactionFields.Subsidiary));
    var exchangeRate = getExchangeRate(transactionRecord, book);
    if (shouldReverseEntries(isAdvancedRevenueManagementEnabled, items)) {
        reverseGLEntries(customLines, items, subsidiary, exchangeRate);
    }
    adjustTaxExpenseRevenue({
        customLines: customLines,
        items: items,
        isCancellation: true,
        isAdvancedRevenueManagementEnabled: isAdvancedRevenueManagementEnabled,
        exchangeRate: exchangeRate
    });
}
function shouldReverseEntries(isAdvancedRevenueManagement, items) {
    return !isAdvancedRevenueManagement || (!!items && getFirstTransactionItem(items).isDirectRevenuePosting);
}
function getFirstTransactionItem(items) {
    for (var itemReference in items) {
        if (items.hasOwnProperty(itemReference)) {
            return items[itemReference];
        }
    }
    return null;
}
