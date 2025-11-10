/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/item", "../types/transaction", "./roundingLib"], function (require, exports, item_1, transaction_1, roundingLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeDiscountItems = exports.isDiscountItem = exports.getDiscountsMap = void 0;
    /**
     * Reads the transaction items and returns a map with line and header discounts when applicable for each item
     * @param {SearchRow[]} items Transaction items
     * @returns {TransactionDiscounts} A key/value map with the applicable line and header discounts
     */
    function getDiscountsMap(items) {
        var discountsMap = {};
        var sortedItems = sortItemsByLineAsc(items);
        var transactionTotal = getTransactionTotalWithoutLineDiscounts(items);
        var headerDiscountsTotal = getHeaderDiscountsTotal(transactionTotal, sortedItems);
        var hasLineDiscount = listContainsDiscount(sortedItems);
        if (!hasLineDiscount && headerDiscountsTotal === 0)
            return discountsMap;
        for (var itemIndex = 0; itemIndex < sortedItems.length; itemIndex++) {
            var item = sortedItems[itemIndex];
            if (!isDiscountItem(item)) {
                var lineDiscount = hasLineDiscount ? getTransactionLineDiscounts(itemIndex, items) : 0;
                var itemQuantity = item[transaction_1.TransactionItemFields.Quantity] || 1;
                var itemWithDiscount = (0, roundingLib_1.minus)((0, roundingLib_1.multiply)(item[transaction_1.TransactionItemFields.Rate], itemQuantity), lineDiscount);
                var headerDiscount = getItemProportionalHeaderDiscount(transactionTotal, itemWithDiscount, headerDiscountsTotal);
                discountsMap[item[transaction_1.TransactionItemFields.Line]] = { lineDiscount: lineDiscount, headerDiscount: headerDiscount };
            }
        }
        handleDiscountRoundingDifference(discountsMap, headerDiscountsTotal);
        return mapTransactionDiscounts(discountsMap);
    }
    exports.getDiscountsMap = getDiscountsMap;
    function listContainsDiscount(items) {
        return items.some(function (item) { return isDiscountItem(item); });
    }
    /**
     * Check if the current transaction item it's a discount item
     * @param {SearchRow} row Current transaction item
     * @returns {boolean} A flag to indicate if item it's a discount item
     */
    function isDiscountItem(row) {
        return row[transaction_1.TransactionItemFields.ItemType] == item_1.DISCOUNT_ITEM_TYPE;
    }
    exports.isDiscountItem = isDiscountItem;
    /**
     * Remove the discount items type from the list
     * @param {SearchRow[]} items A list with transaction items
     * @returns {SearchRow[]} A list with transaction items without discount items
     */
    function removeDiscountItems(items) {
        return items.filter(function (item) { return !isDiscountItem(item); });
    }
    exports.removeDiscountItems = removeDiscountItems;
    /**
     * Sorts transaction lines by line number ascending
     * @param {SearchRow[]} items Transaction items
     * @returns {SearchRow[]} Transaction items sorted by line number ascending
     */
    function sortItemsByLineAsc(items) {
        return items.sort(function (a, b) { return a[transaction_1.TransactionItemFields.Line] - b[transaction_1.TransactionItemFields.Line]; });
    }
    /**
     * Sum all the header discounts on discounts map
     * @param {discountsMap} discountsMap Discounts map
     * @returns {number} The sum of all header discounts
     */
    function sumHeaderDiscountsMap(discountsMap) {
        return Object.keys(discountsMap).reduce(function (previous, current) { return (0, roundingLib_1.sum)(previous, discountsMap[current].headerDiscount); }, 0);
    }
    function getTransactionLineDiscounts(currentItemIndex, items) {
        var discountsTotal = 0;
        var itemQuantity = items[currentItemIndex][transaction_1.TransactionItemFields.Quantity] || 1;
        var itemAmount = (0, roundingLib_1.multiply)(items[currentItemIndex][transaction_1.TransactionItemFields.Rate], itemQuantity);
        for (var itemIndex = currentItemIndex + 1; itemIndex < items.length; itemIndex++) {
            var item = items[itemIndex];
            if (!isDiscountItemLine(item))
                break;
            var rateAmount = (0, roundingLib_1.roundOff)(item[transaction_1.TransactionItemFields.Rate]);
            if (item[transaction_1.TransactionItemFields.RatePercent]) {
                rateAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.multiply)(itemAmount, item[transaction_1.TransactionItemFields.RatePercent]));
            }
            discountsTotal = (0, roundingLib_1.sum)(discountsTotal, (0, roundingLib_1.multiply)(rateAmount, -1));
        }
        return discountsTotal;
    }
    /**
     * Maps the discounts map result to rewrite the transaction line number
     * @param {TransactionDiscounts} discountsMap Discounts map
     * @returns {TransactionDiscounts} Discounts map with the correct line number sequence
     */
    function mapTransactionDiscounts(discountsMap) {
        Object.keys(discountsMap).forEach(function (key, index) {
            if (key !== (index + 1).toString()) {
                discountsMap[index + 1] = discountsMap[key];
                delete discountsMap[key];
            }
        });
        return discountsMap;
    }
    /**
     * Checks if the transaction item it's a discount line item. The discount items are returned as a transaction item line.
     * @param {SearchRow} item Transaction item
     * @returns {boolean}
     */
    function isDiscountItemLine(item) {
        return item[transaction_1.TransactionItemFields.TransactionDiscountItem] === "F" && item[transaction_1.TransactionItemFields.ItemType] === item_1.DISCOUNT_ITEM_TYPE;
    }
    /**
     * Checks if the transaction item it's a header discount item. The header discount items are returned as a transaction item line.
     * @param {SearchRow} item Transaction item
     * @returns {boolean}
     */
    function isHeaderDiscountItem(item) {
        return item[transaction_1.TransactionItemFields.TransactionDiscountItem] === "T" && item[transaction_1.TransactionItemFields.ItemType] === item_1.DISCOUNT_ITEM_TYPE;
    }
    /**
     * Sum the transaction items values without the line discounts
     * @param {SearchRow[]} items Transaction items
     * @returns {number} The sum of all transaction items without line discounts
     */
    function getTransactionTotalWithoutLineDiscounts(items) {
        var linesMapping = {};
        var lineDiscountTotal = 0;
        var itemsTotal = 0;
        var previousItemAmount = 0;
        for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
            var item = items_1[_i];
            if (isDiscountItemLine(item)) {
                var rateAmount = item[transaction_1.TransactionItemFields.Rate];
                if (item[transaction_1.TransactionItemFields.RatePercent]) {
                    rateAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.multiply)(previousItemAmount, item[transaction_1.TransactionItemFields.RatePercent]), 2);
                }
                lineDiscountTotal = (0, roundingLib_1.sum)(lineDiscountTotal, (0, roundingLib_1.multiply)(rateAmount, -1));
            }
            if (!isDiscountItem(item) && !linesMapping[item[transaction_1.TransactionItemFields.Line]]) {
                var itemQuantity = item[transaction_1.TransactionItemFields.Quantity] || 1;
                previousItemAmount = (0, roundingLib_1.multiply)(item[transaction_1.TransactionItemFields.Rate], itemQuantity);
                itemsTotal = (0, roundingLib_1.sum)(itemsTotal, previousItemAmount);
                linesMapping[item[transaction_1.TransactionItemFields.Line]] = item[transaction_1.TransactionItemFields.Line];
            }
        }
        return (0, roundingLib_1.minus)(itemsTotal, lineDiscountTotal);
    }
    /**
     * Sum the transaction header discounts
     * @param {number} transactionTotal Transaction total
     * @param {SearchRow[]} items Transaction items
     * @returns {number} The sum of all header discounts
     */
    function getHeaderDiscountsTotal(transactionTotal, items) {
        return items
            .filter(function (item) { return isHeaderDiscountItem(item); })
            .reduce(function (previous, current) {
            var rateAmount = (0, roundingLib_1.roundOff)(current[transaction_1.TransactionItemFields.Rate]);
            if (current[transaction_1.TransactionItemFields.RatePercent]) {
                rateAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.multiply)(transactionTotal, current[transaction_1.TransactionItemFields.RatePercent]), 2);
            }
            return (0, roundingLib_1.sum)(previous, (0, roundingLib_1.multiply)(rateAmount, -1));
        }, 0);
    }
    /**
     * Gets the proportional item value from header discount
     * @param {number} transactionTotal Transaction total
     * @param {number} itemTotal Item total
     * @param {number} headerDiscountTotal Header discount total
     * @returns {number} The proportional item value from header discount
     */
    function getItemProportionalHeaderDiscount(transactionTotal, itemTotal, headerDiscountTotal) {
        return (0, roundingLib_1.roundOff)((0, roundingLib_1.multiply)((0, roundingLib_1.divide)(itemTotal, transactionTotal), headerDiscountTotal), 2);
    }
    /**
     * Check if header discounts map has any difference comparing to headerDiscountsTotal and fix the differences when it's necessary
     * @param {TransactionDiscounts} discountsMap Discounts map
     * @param {number} headerDiscountsTotal Header discount total
     */
    function handleDiscountRoundingDifference(discountsMap, headerDiscountsTotal) {
        var headerDiscountsMapTotal = sumHeaderDiscountsMap(discountsMap);
        var headerDiscountRoundingDifference = (0, roundingLib_1.minus)(headerDiscountsTotal, headerDiscountsMapTotal);
        if (headerDiscountRoundingDifference !== 0) {
            applyDifference(discountsMap, headerDiscountRoundingDifference);
        }
    }
    /**
     * Apply differences on header discounts when applicable
     * @param {TransactionDiscounts} discountsMap Discounts map
     * @param {number} difference Difference value (usually cents like 0.02)
     */
    function applyDifference(discountsMap, difference) {
        var applyValue = 0.01;
        for (var key in discountsMap) {
            if (difference > 0) {
                discountsMap[key].headerDiscount = (0, roundingLib_1.sum)(discountsMap[key].headerDiscount, applyValue);
                difference = (0, roundingLib_1.minus)(difference, applyValue);
            }
            if (difference < 0) {
                discountsMap[key].headerDiscount = (0, roundingLib_1.minus)(discountsMap[key].headerDiscount, applyValue);
                difference = (0, roundingLib_1.sum)(difference, applyValue);
            }
        }
    }
});
