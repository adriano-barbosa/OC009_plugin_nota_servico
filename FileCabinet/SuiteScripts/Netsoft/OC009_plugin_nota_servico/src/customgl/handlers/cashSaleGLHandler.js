/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Manages the customization of custom gl lines for cash sales
 * @param transactionRecord Record with information from the current transaction
 * @param customLines Object used to manage gl custom lines
 * @param book Accounting Book used to get the currency exchange rate
 */
function cashSaleGLHandler(transactionRecord, customLines, book) {
    var isAdvancedRevenueManagementEnabled = isFeatureEnabled(Features.AdvancedRevenueManagement);
    var isIntercompanyFeatureEnabled = isFeatureEnabled(Features.IntercompanyManagement);
    var items = getDistinctTransactionItems(transactionRecord, isAdvancedRevenueManagementEnabled, isIntercompanyFeatureEnabled);
    adjustTaxExpenseRevenue({
        customLines: customLines,
        items: items,
        isCancellation: false,
        isAdvancedRevenueManagementEnabled: isAdvancedRevenueManagementEnabled,
        exchangeRate: getExchangeRate(transactionRecord, book)
    });
}
