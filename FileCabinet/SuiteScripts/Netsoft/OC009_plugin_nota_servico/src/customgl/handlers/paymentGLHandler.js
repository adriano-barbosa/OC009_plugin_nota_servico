/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Manages the customization of custom gl lines for payment transaction
 * @param transactionRecord Record with information from the current transaction
 * @param customLines Object used to manage gl custom lines
 * @param isPurchase A flag to indicate if the transaction type is a purchase
 * @param book Accounting Book used to get the currency exchange rate
 */
function paymentGLHandler(transactionRecord, customLines, isPurchase, book) {
    var selectedLinesData = getSelectedLinesData(transactionRecord);
    if (selectedLinesData && selectedLinesData.length > 0) {
        var exchangeRate = getExchangeRate(transactionRecord, book);
        adjustWitheldTaxes(customLines, selectedLinesData, isPurchase, exchangeRate);
    }
}
