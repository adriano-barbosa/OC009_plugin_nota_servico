/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
//prettier-ignore
function getDistinctTransactionItems(transactionRecord, isAdvancedRevenueManagementEnabled, isIntercompanyFrameworkEnabled) {
    if (isAdvancedRevenueManagementEnabled === void 0) { isAdvancedRevenueManagementEnabled = false; }
    if (isIntercompanyFrameworkEnabled === void 0) { isIntercompanyFrameworkEnabled = false; }
    var discountsMap = getDiscountsMap(transactionRecord);
    var itemsList = fillItemsList({
        sublistId: TransactionSublists.Item,
        transactionRecord: transactionRecord,
        discountsMap: discountsMap
    });
    itemsList = fillItemsList({
        sublistId: TransactionSublists.BillableItem,
        transactionRecord: transactionRecord,
        transactionItems: itemsList.transactionItems,
        itemIdLineReferenceMapping: itemsList.itemIdLineReferenceMapping
    });
    itemsList = fillItemsList({
        sublistId: TransactionSublists.BillableTime,
        transactionRecord: transactionRecord,
        transactionItems: itemsList.transactionItems,
        itemIdLineReferenceMapping: itemsList.itemIdLineReferenceMapping
    });
    if (Object.keys(itemsList.itemIdLineReferenceMapping).length > 0) {
        var isIntercompanyTransaction = false;
        if (isIntercompanyFrameworkEnabled) {
            var customerId = transactionRecord.getFieldValue(CustomerFields.Entity);
            var customerSearch = nlapiSearchRecordBrl(Records.Customer, null, [new nlobjSearchFilter(CustomerFields.InternalId, null, Operators.AnyOf, customerId)], [new nlobjSearchColumn(CustomerFields.RepresentingSubsidiary)]);
            isIntercompanyTransaction = customerSearch[0].getValue(CustomerFields.RepresentingSubsidiary) != null;
        }
        var columns = [
            new nlobjSearchColumn(ItemFields.IncomeAccount),
            new nlobjSearchColumn(ItemFields.CancellationAccount),
            new nlobjSearchColumn(ItemFields.ReturnedGoodsAccount)
        ];
        if (isAdvancedRevenueManagementEnabled) {
            columns.push(new nlobjSearchColumn(ItemFields.DeferredRevenueAccount));
            columns.push(new nlobjSearchColumn(ItemFields.IsDirectRevenuePosting));
            if (isIntercompanyTransaction) {
                columns.push(new nlobjSearchColumn(ItemFields.IntercompanyDeferredRevenueAccount));
            }
        }
        if (isIntercompanyTransaction) {
            columns.push(new nlobjSearchColumn(ItemFields.IntercompanyIncomeAccount));
        }
        var itemSearch = nlapiSearchRecordBrl(Records.Item, null, [new nlobjSearchFilter(ItemFields.InternalId, null, Operators.AnyOf, Object.keys(itemsList.itemIdLineReferenceMapping))], columns);
        var itemMap = mapItemSearch(itemSearch, isAdvancedRevenueManagementEnabled, isIntercompanyTransaction);
        addAccountsToTransactionItemsList(itemsList, itemMap, isAdvancedRevenueManagementEnabled, isIntercompanyTransaction);
        itemsList.transactionItems = addTaxDetailsToItems(itemsList.transactionItems, transactionRecord);
    }
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    nlapiLogExecution("DEBUG", "items", JSON.stringify(itemsList.transactionItems));
    return itemsList.transactionItems;
}
function addAccountsToTransactionItemsList(itemsList, itemMap, isAdvancedRevenueManagementEnabled, isIntercompanyTransaction) {
    var accountingPreferences = loadConfiguration(Configurations.AccountingPreferences);
    var defaultDeferredRevenueAccount = accountingPreferences.getFieldValue(AccountingPreferences.DeferredRevenueAccount);
    for (var _i = 0, _a = Object.keys(itemsList.transactionItems); _i < _a.length; _i++) {
        var item = _a[_i];
        var itemId = itemsList.transactionItems[item].id;
        if (!itemMap[itemId])
            continue;
        var isDirectRevenuePosting = itemMap[itemId].isDirectRevenuePosting;
        itemsList.transactionItems[item].incomeAccount = itemMap[itemId].incomeAccount;
        itemsList.transactionItems[item].cancellationAccount = itemMap[itemId].cancellationAccount;
        itemsList.transactionItems[item].returnedGoodsAccount = itemMap[itemId].returnedGoodsAccount;
        if (isAdvancedRevenueManagementEnabled) {
            itemsList.transactionItems[item].isDirectRevenuePosting = isDirectRevenuePosting;
            itemsList.transactionItems[item].deferredRevenueAccount = getDeferredRevenueAccount(itemMap[itemId], defaultDeferredRevenueAccount, isDirectRevenuePosting);
            if (isIntercompanyTransaction) {
                itemsList.transactionItems[item].intercompanyDeferredRevenueAccount = getIntercompanyDeferredRevenueAccount(itemMap[itemId], defaultDeferredRevenueAccount, isDirectRevenuePosting);
            }
        }
        if (isIntercompanyTransaction) {
            itemsList.transactionItems[item].intercompanyIncomeAccount = itemMap[itemId].intercompanyIncomeAccount;
        }
    }
}
function getDeferredRevenueAccount(itemAccounts, defaultDeferredRevenueAccount, isDirectRevenuePosting) {
    return isDirectRevenuePosting ? itemAccounts.incomeAccount : itemAccounts.deferredRevenueAccount || defaultDeferredRevenueAccount;
}
function getIntercompanyDeferredRevenueAccount(itemAccounts, defaultDeferredRevenueAccount, isDirectRevenuePosting) {
    return isDirectRevenuePosting ? itemAccounts.intercompanyIncomeAccount : itemAccounts.intercompanyDeferredRevenueAccount || defaultDeferredRevenueAccount;
}
function addTaxDetailsToItems(items, transactionRecord) {
    var taxTypes = getDistinctTransactionTaxTypes(transactionRecord);
    var taxDetailsLineCount = transactionRecord.getLineItemCount(TransactionSublists.TaxDetails);
    for (var i = 1; i <= taxDetailsLineCount; i++) {
        var lineType = transactionRecord.getLineItemValue(TransactionSublists.TaxDetails, TaxDetailsFields.LineType, i);
        if (lineType === TaxDetailsLineTypes.Item) {
            var taxDetailsReference = transactionRecord.getLineItemValue(TransactionSublists.TaxDetails, TaxDetailsFields.TaxDetailsReference, i);
            var taxTypeId = transactionRecord.getLineItemValue(TransactionSublists.TaxDetails, TaxDetailsFields.TaxType, i);
            var amount = transactionRecord.getLineItemValue(TransactionSublists.TaxDetails, TaxDetailsFields.Amount, i);
            var relatedItem = items[taxDetailsReference];
            relatedItem.taxDetails.push({ taxType: taxTypes[taxTypeId], amount: amount });
        }
    }
    return items;
}
function mapItemSearch(itemSearch, isAdvancedRevenueManagement, isInterCompanyTransaction) {
    var itemsMap = {};
    if (itemSearch) {
        for (var _i = 0, itemSearch_1 = itemSearch; _i < itemSearch_1.length; _i++) {
            var item = itemSearch_1[_i];
            var internalId = item.getId();
            itemsMap[internalId] = {
                incomeAccount: item.getValue(ItemFields.IncomeAccount),
                cancellationAccount: item.getValue(ItemFields.CancellationAccount),
                returnedGoodsAccount: item.getValue(ItemFields.ReturnedGoodsAccount)
            };
            if (isAdvancedRevenueManagement) {
                itemsMap[internalId].deferredRevenueAccount = item.getValue(ItemFields.DeferredRevenueAccount);
                itemsMap[internalId].isDirectRevenuePosting = parseBooleanFromString(item.getValue(ItemFields.IsDirectRevenuePosting));
                if (isInterCompanyTransaction) {
                    itemsMap[internalId].intercompanyDeferredRevenueAccount = item.getValue(ItemFields.IntercompanyDeferredRevenueAccount);
                }
            }
            if (isInterCompanyTransaction) {
                itemsMap[internalId].intercompanyIncomeAccount = item.getValue(ItemFields.IntercompanyIncomeAccount);
            }
        }
    }
    return itemsMap;
}
function getNetAmount(grossAmount, discountsMap, line) {
    var _a, _b;
    var discountTotal = 0;
    if (discountsMap) {
        if ((_a = discountsMap[line]) === null || _a === void 0 ? void 0 : _a.lineDiscount) {
            discountTotal = sum(discountTotal, discountsMap[line].lineDiscount);
        }
        if ((_b = discountsMap[line]) === null || _b === void 0 ? void 0 : _b.headerDiscount) {
            discountTotal = sum(discountTotal, discountsMap[line].headerDiscount);
        }
    }
    return minus(grossAmount, discountTotal).toString();
}
var getLineItem = function (options, line) {
    var transactionRecord = options.transactionRecord, sublistId = options.sublistId, discountsMap = options.discountsMap;
    var itemId = Number(transactionRecord.getLineItemValue(sublistId, ItemsSublistFields.Item, line));
    var name = transactionRecord.getLineItemText(sublistId, ItemsSublistFields.Item, line);
    var amount = transactionRecord.getLineItemValue(sublistId, ItemsSublistFields.Amount, line);
    var grossAmount = transactionRecord.getLineItemValue(sublistId, ItemsSublistFields.GrossAmount, line);
    var itemLineNumber = transactionRecord.getLineItemValue(sublistId, ItemsSublistFields.Line, line);
    return {
        id: itemId,
        name: name,
        amount: amount,
        grossAmount: grossAmount,
        netAmount: getNetAmount(Number(grossAmount), discountsMap, itemLineNumber),
        incomeAccount: null,
        cancellationAccount: null,
        returnedGoodsAccount: null,
        segments: getSegmentsFromItemLine(transactionRecord, line),
        taxDetails: []
    };
};
var fillItemsList = function (options) {
    var _a, _b;
    var lineItemCount = options.transactionRecord.getLineItemCount(options.sublistId);
    var transactionItems = (_a = options.transactionItems) !== null && _a !== void 0 ? _a : {};
    var itemIdLineReferenceMapping = (_b = options.itemIdLineReferenceMapping) !== null && _b !== void 0 ? _b : {};
    for (var i = 1; i <= lineItemCount; i++) {
        var apply = options.transactionRecord.getLineItemValue(options.sublistId, BillablesSublistFields.Apply, i);
        var itemType = options.transactionRecord.getLineItemValue(options.sublistId, ItemsSublistFields.Type, i);
        if ((apply === null || parseBooleanFromString(apply)) && !isDiscountItem(itemType)) {
            var lineReference = options.transactionRecord.getLineItemValue(options.sublistId, ItemsSublistFields.TaxDetailsReference, i);
            transactionItems[lineReference] = getLineItem(options, i);
            itemIdLineReferenceMapping[transactionItems[lineReference].id] = lineReference;
        }
    }
    return {
        transactionItems: transactionItems,
        itemIdLineReferenceMapping: itemIdLineReferenceMapping
    };
};
