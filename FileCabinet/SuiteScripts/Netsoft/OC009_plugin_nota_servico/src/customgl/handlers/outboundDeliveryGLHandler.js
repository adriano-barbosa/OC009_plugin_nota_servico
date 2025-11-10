/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Manages the customization of custom gl lines for outbound deliveries
 * @param transactionRecord Record with information from the current transaction
 * @param customLines Object used to manage gl custom lines
 * @param book Accounting Book used to get the currency exchange rate
 */
function outboundDeliveryGLHandler(transactionRecord, customLines, book) {
    var items = getDistinctTransactionItems(transactionRecord);
    adjustTaxExpenseRevenue({
        customLines: customLines,
        items: items,
        isCancellation: false,
        isAdvancedRevenueManagementEnabled: false,
        exchangeRate: getExchangeRate(transactionRecord, book)
    });
}
