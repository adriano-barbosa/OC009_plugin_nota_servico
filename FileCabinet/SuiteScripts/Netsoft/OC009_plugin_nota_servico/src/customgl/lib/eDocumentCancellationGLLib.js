/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Creates debit lines for cancellation accounts, first searching for the cancellation account in the item and if not present in the subsidiary,
 * also creates credit lines with the same amount in the item income account
 * @param customLines Object used to manage gl custom lines
 * @param items Distinct Items from the transaction along with its related tax details
 * @param subsidiary Object with data from the subsidiary related to the transaction
 */
function reverseGLEntries(customLines, items, subsidiary, exchangeRate) {
    for (var itemReference in items) {
        if (items.hasOwnProperty(itemReference)) {
            var item = items[itemReference];
            var cancellationAccount = item.cancellationAccount || subsidiary.cancellationAccount;
            if (cancellationAccount) {
                var itemNetAmount = roundOff(multiply(Number(item.netAmount), exchangeRate));
                addDebitCustomLine(customLines, {
                    amount: itemNetAmount,
                    account: cancellationAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId
                });
                addCreditCustomLine(customLines, {
                    amount: itemNetAmount,
                    account: item.intercompanyIncomeAccount || item.incomeAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId
                });
            }
            else {
                var errorMessage = translate(translationKeys.CUSTOMGL_NO_CANCELATION_ACCOUNT_FOUND_ERR_MSG, [item.name, subsidiary.name]);
                throw nlapiCreateError("CANCELATION_ACCOUNT_NOT_FOUND", errorMessage);
            }
        }
    }
}
