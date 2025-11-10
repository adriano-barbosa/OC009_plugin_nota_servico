/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * Creates a credit custom gl line for the Item Income Account and a debit custom gl line for the Item Returned Goods Account for each item
 * @param customLines Object used to manage gl custom lines
 * @param items Distinct Items from the transaction
 * @param exchangeRate Transaction exchange rate
 */
function adjustItems(customLines, items, exchangeRate) {
    var revenueRepostingMemo = translate(translationKeys.CUSTOMGL_REVENUE_REPOSTING_MEMO);
    var revenueReclassificationMemo = translate(translationKeys.CUSTOMGL_REVENUE_RECLASSIFICATION_MEMO);
    for (var itemReference in items) {
        var item = items[itemReference];
        if (item.returnedGoodsAccount) {
            var itemNetAmount = roundOff(multiply(Number(item.netAmount), exchangeRate));
            addCreditCustomLine(customLines, {
                amount: itemNetAmount,
                account: item.incomeAccount,
                classId: item.segments.classId,
                departmentId: item.segments.departmentId,
                locationId: item.segments.locationId,
                memo: revenueRepostingMemo
            });
            addDebitCustomLine(customLines, {
                amount: itemNetAmount,
                account: item.returnedGoodsAccount,
                classId: item.segments.classId,
                departmentId: item.segments.departmentId,
                locationId: item.segments.locationId,
                memo: revenueReclassificationMemo
            });
        }
        else {
            var errorMessage = translate(translationKeys.CUSTOMGL_NO_RETURN_GOODS_ACCOUNT_FOUND_ERR_MSG, [item.name]);
            throw nlapiCreateError("RETURN_GOODS_ACCOUNT_NOT_FOUND", errorMessage);
        }
    }
}
/**
 * Creates a debit custom gl line for the Item Income Account and a credit custom gl line for the Tax Type Expenses Account for each tax
 * @param customLines Object used to manage gl custom lines
 * @param items Distinct Items from the transaction
 * @param exchangeRate Transaction exchange rate
 */
function adjustTaxExpense(customLines, items, exchangeRate) {
    var revenueReversal = translate(translationKeys.CUSTOMGL_REVENUE_REVERSAL);
    var taxExpenseReversal = translate(translationKeys.CUSTOMGL_TAX_EXPENSE_REVERSAL);
    var _loop_1 = function (itemReference) {
        var item = items[itemReference];
        item.taxDetails.forEach(function (taxDetail) {
            var taxType = taxDetail.taxType;
            var taxAmount = roundOff(multiply(Number(taxDetail.amount), exchangeRate));
            if (taxType.expenseAccount) {
                addDebitCustomLine(customLines, {
                    amount: taxAmount,
                    account: item.incomeAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId,
                    memo: revenueReversal
                });
                addCreditCustomLine(customLines, {
                    amount: taxAmount,
                    account: taxType.expenseAccount,
                    classId: item.segments.classId,
                    departmentId: item.segments.departmentId,
                    locationId: item.segments.locationId,
                    memo: taxExpenseReversal
                });
            }
            else {
                var errorMessage = translate(translationKeys.CUSTOMGL_NO_COMPLEMENTARY_ACCOUNT_FOUND_ERR_MSG, [taxType.name]);
                throw nlapiCreateError("TAX_TYPE_COMPLEMENTARY_ACCOUNT_NOT_FOUND", errorMessage);
            }
        });
    };
    for (var itemReference in items) {
        _loop_1(itemReference);
    }
}
