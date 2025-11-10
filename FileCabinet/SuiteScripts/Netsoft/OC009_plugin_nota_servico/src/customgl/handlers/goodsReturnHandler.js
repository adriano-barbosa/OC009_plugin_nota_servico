/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Manages the customization of custom gl lines for invoices
 * @param transactionRecord Record with information from the current transaction
 * @param customLines Object used to manage gl custom lines
 * @param book Accounting Book used to get the currency exchange rate
 */
function goodsReturnHandler(transactionRecord, customLines, book) {
    var items = getDistinctTransactionItems(transactionRecord);
    var exchangeRate = getExchangeRate(transactionRecord, book);
    adjustItems(customLines, items, exchangeRate);
    adjustTaxExpense(customLines, items, exchangeRate);
}
