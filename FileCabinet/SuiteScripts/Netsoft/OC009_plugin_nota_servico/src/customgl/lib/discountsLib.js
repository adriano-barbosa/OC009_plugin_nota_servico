/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 */
var DISCOUNT_ITEM_TYPE = "Discount";
function isDiscountItem(itemType) {
    return itemType == DISCOUNT_ITEM_TYPE;
}
function getDiscountsMap(transactionRecord) {
    var items = getTransactionItems(transactionRecord);
    var discountsMap = {};
    var sortedItems = sortItemsByLineAsc(items);
    var transactionTotal = getTransactionTotalWithoutLineDiscounts(items);
    var headerDiscountsTotal = getHeaderDiscountsTotal(transactionTotal, transactionRecord);
    var hasLineDiscount = listContainsDiscount(sortedItems);
    if (!hasLineDiscount && headerDiscountsTotal === 0)
        return discountsMap;
    for (var itemIndex = 0; itemIndex < sortedItems.length; itemIndex++) {
        var item = sortedItems[itemIndex];
        if (!isDiscountItem(item.type)) {
            var lineDiscount = hasLineDiscount ? getTransactionLineDiscounts(itemIndex, sortedItems) : 0;
            var itemQuantity = item.quantity || 1;
            var itemWithDiscount = minus(multiply(Number(item.rate), itemQuantity), lineDiscount);
            var headerDiscount = getItemProportionalHeaderDiscount(transactionTotal, itemWithDiscount, headerDiscountsTotal);
            discountsMap[item.line] = { lineDiscount: lineDiscount, headerDiscount: headerDiscount };
        }
    }
    handleDiscountRoundingDifference(discountsMap, headerDiscountsTotal);
    return discountsMap;
}
function listContainsDiscount(items) {
    return items.some(function (item) { return isDiscountItem(item.type); });
}
function getTransactionItems(transactionRecord) {
    var items = [];
    var lineItemCount = transactionRecord.getLineItemCount(TransactionSublists.Item);
    for (var i = 1; i <= lineItemCount; i++) {
        items.push({
            line: Number(transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Line, i)),
            quantity: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Quantity, i),
            rate: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Rate, i),
            type: transactionRecord.getLineItemValue(TransactionSublists.Item, ItemsSublistFields.Type, i)
        });
    }
    return items;
}
function sortItemsByLineAsc(items) {
    return items.sort(function (a, b) { return a.line - b.line; });
}
function getHeaderDiscountsTotal(transactionTotal, transactionRecord) {
    var rate = transactionRecord.getFieldValue("discountrate");
    if (!rate) {
        return 0;
    }
    if (isPercent(rate)) {
        rate = roundOff(multiply(transactionTotal, formatPercentValue(rate)), 2);
    }
    return multiply(Number(rate), -1);
}
function getTransactionTotalWithoutLineDiscounts(items) {
    var linesMapping = {};
    var lineDiscountTotal = 0;
    var itemsTotal = 0;
    var previousItemAmount = 0;
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        if (isDiscountItem(item.type)) {
            var rate = item.rate;
            if (isPercent(rate)) {
                rate = roundOff(multiply(previousItemAmount, formatPercentValue(rate)), 2);
            }
            lineDiscountTotal = sum(lineDiscountTotal, multiply(Number(rate), -1));
        }
        if (!isDiscountItem(item.type) && !linesMapping[item.line]) {
            var itemQuantity = item.quantity || 1;
            previousItemAmount = multiply(Number(item.rate), itemQuantity);
            itemsTotal = sum(itemsTotal, previousItemAmount);
            linesMapping[item.line] = item.line;
        }
    }
    return minus(itemsTotal, lineDiscountTotal);
}
function getTransactionLineDiscounts(currentItemIndex, items) {
    var discountsTotal = 0;
    var itemQuantity = items[currentItemIndex].quantity || 1;
    var itemAmount = multiply(Number(items[currentItemIndex].rate), itemQuantity);
    for (var itemIndex = currentItemIndex + 1; itemIndex < items.length; itemIndex++) {
        var item = items[itemIndex];
        if (!isDiscountItem(item.type))
            break;
        var rate = item.rate;
        if (isPercent(rate)) {
            rate = roundOff(multiply(itemAmount, formatPercentValue(item.rate)));
        }
        discountsTotal = sum(discountsTotal, multiply(Number(rate), -1));
    }
    return discountsTotal;
}
function isPercent(rateAmount) {
    return (rateAmount === null || rateAmount === void 0 ? void 0 : rateAmount.indexOf("%")) > -1;
}
function formatPercentValue(rateAmount) {
    return divide(Number(rateAmount === null || rateAmount === void 0 ? void 0 : rateAmount.replace("%", "")), 100);
}
function getItemProportionalHeaderDiscount(transactionTotal, itemTotal, headerDiscountTotal) {
    return roundOff(multiply(divide(itemTotal, transactionTotal), headerDiscountTotal), 2);
}
function sumHeaderDiscountsMap(discountsMap) {
    return Object.keys(discountsMap).reduce(function (previous, current) { return sum(previous, discountsMap[current].headerDiscount); }, 0);
}
function handleDiscountRoundingDifference(discountsMap, headerDiscountsTotal) {
    var headerDiscountsMapTotal = sumHeaderDiscountsMap(discountsMap);
    var headerDiscountRoundingDifference = minus(headerDiscountsTotal, headerDiscountsMapTotal);
    if (headerDiscountRoundingDifference !== 0) {
        applyDifference(discountsMap, headerDiscountRoundingDifference);
    }
}
function applyDifference(discountsMap, difference) {
    var applyValue = 0.01;
    for (var key in discountsMap) {
        if (difference > 0) {
            discountsMap[key].headerDiscount = sum(discountsMap[key].headerDiscount, applyValue);
            difference = minus(difference, applyValue);
        }
        if (difference < 0) {
            discountsMap[key].headerDiscount = minus(discountsMap[key].headerDiscount, applyValue);
            difference = sum(difference, applyValue);
        }
    }
}
