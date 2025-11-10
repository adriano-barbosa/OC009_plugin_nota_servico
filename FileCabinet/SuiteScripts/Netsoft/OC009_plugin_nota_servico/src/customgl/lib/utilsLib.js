/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
var DEFAULT_EXCHANGE_RATE = 1;
/**
 * Creates a custom gl impact line and sets its debit amount
 * @param {CustomLines} customLines Object used to manage gl custom lines
 * @param {any} customLine Object with data to be used in the creation of the new gl custom line
 */
function addDebitCustomLine(customLines, customLine) {
    if (Number(customLine.amount) > 0) {
        var newCustomLine = createCustomLine(customLines, customLine);
        newCustomLine.setDebitAmount(customLine.amount);
    }
}
/**
 * Creates a custom gl impact line and sets its credit amount
 * @param customLines Object used to manage gl custom lines
 * @param customLine Object with data to be used in the creation of the new gl custom line
 */
function addCreditCustomLine(customLines, customLine) {
    if (Number(customLine.amount) > 0) {
        var newCustomLine = createCustomLine(customLines, customLine);
        newCustomLine.setCreditAmount(customLine.amount);
    }
}
/**
 * Creates a custom gl impact line with base information from the parameters
 * @param customLines Object used to manage gl custom lines
 * @param customLine Object with data to be used in the creation of the new gl custom line
 */
function createCustomLine(customLines, customLine) {
    var _a;
    var newLine = customLines.addNewLine();
    newLine.setAccountId(Number(customLine.account));
    if (customLine.classId) {
        newLine.setClassId(Number(customLine.classId));
    }
    if (customLine.departmentId) {
        newLine.setDepartmentId(Number(customLine.departmentId));
    }
    if (customLine.locationId) {
        newLine.setLocationId(Number(customLine.locationId));
    }
    if (customLine.memo) {
        newLine.setMemo(customLine.memo);
    }
    if (customLine.entityId) {
        newLine.setEntityId(customLine.entityId);
    }
    if (((_a = customLine.segment) === null || _a === void 0 ? void 0 : _a.id) && customLine.segment.value) {
        newLine.setSegmentValueId(customLine.segment.id, customLine.segment.value);
    }
    return newLine;
}
/**
 * Get the segments of an item from the transaction. It tries to get the data from the item list, if not present it gets the data from the transaction
 * @param transactionRecord record with information from the current transaction
 * @param {number} line index of the item in the transaction item sublist
 * @returns {Segments} segments of the item related to the given line
 */
function getSegmentsFromItemLine(transactionRecord, line) {
    return {
        classId: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Class, line) ||
            transactionRecord.getFieldValue(TransactionFields.Class),
        locationId: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Location, line) ||
            transactionRecord.getFieldValue(TransactionFields.Location),
        departmentId: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Department, line) ||
            transactionRecord.getFieldValue(TransactionFields.Department)
    };
}
/**
 * Parses the return of a boolean field return by a search to a javascript native boolean
 * @param value boolean value as string return by a search ('T' or 'F')
 * @returns boolean
 */
function parseBooleanFromString(value) {
    return TRUE_FLAG === value;
}
/**
 * Returns true when the given feature is enabled
 * @param feature string Feature ID
 * @returns boolean
 */
function isFeatureEnabled(feature) {
    return nlapiGetContext().getFeature(feature);
}
/**
 * Load a NetSuite configuration page
 * @param configuration string Configuration ID
 * @returns boolean
 */
function loadConfiguration(configuration) {
    return nlapiLoadConfiguration(configuration);
}
function getExchangeRate(transactionRecord, book) {
    var exchangeRate = Number(transactionRecord.getFieldValue(TransactionFields.ExchangeRate));
    if (!book.isPrimary()) {
        var bookId = book.getId().toString();
        for (var line = 1; line <= transactionRecord.getLineItemCount(TransactionSublists.AccountingBookDetail); line++) {
            if (bookId == transactionRecord.getLineItemValue(TransactionSublists.AccountingBookDetail, AccountBookDetailFields.AccountingBook, line)) {
                exchangeRate = Number(transactionRecord.getLineItemValue(TransactionSublists.AccountingBookDetail, AccountBookDetailFields.ExchangeRate, line));
                break;
            }
        }
    }
    return exchangeRate || DEFAULT_EXCHANGE_RATE;
}
