/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/constants", "N/url", "N/search", "../dao/customRecordDAO", "../dao/customTransactionDAO"], function (require, exports, constants_1, url, search, customRecordDAO_1, customTransactionDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveCustomPurchaseTransactionSearchUrl = exports.resolveCustomSaleTransactionSearchUrl = exports.resolveRecordSearchUrl = exports.getSavedSearchId = exports.resolveCustomPurchaseTransactionListUrl = exports.resolveCustomSaleTransactionListUrl = exports.resolveRecordListUrl = void 0;
    /**
     * Returns the URL string to list a NetSuite record.
     * @param {IResolveRecordListUrl} options
     * @param {string} options.recordType - Record type
     * @param {any} options.params - Params
     * @returns string
     */
    function resolveRecordListUrl(options) {
        //@ts-ignore
        var urlToRedirect = url.resolveRecord({
            recordType: options.recordType,
            params: options.params
        });
        return urlToRedirect.replace(constants_1.Constants.CUSTOM_RECORD_ENTRY, constants_1.Constants.CUSTOM_RECORD_ENTRY_LIST);
    }
    exports.resolveRecordListUrl = resolveRecordListUrl;
    /**
     * Returns the URL string to a NetSuite custom sale transaction list.
     * @param {IResolveRecordListUrl} options
     * @param {string} options.recordType - Record type
     * @param {any} options.params - Params
     * @returns string
     */
    function resolveCustomSaleTransactionListUrl(options) {
        //@ts-ignore
        var urlToRedirect = url.resolveRecord({
            recordType: options.recordType,
            params: options.params
        });
        urlToRedirect = urlToRedirect.replace(constants_1.Constants.CUSTOM_SALE_TRANSACTION_ENTRY, constants_1.Constants.TRANSACTION_LIST_URL);
        urlToRedirect = urlToRedirect.replace(constants_1.Constants.CUSTOM_TYPE_URL_PARAM, constants_1.Constants.CUSTOM_SALE_TRANSACTION_URL_PARAM);
        return urlToRedirect;
    }
    exports.resolveCustomSaleTransactionListUrl = resolveCustomSaleTransactionListUrl;
    function resolveCustomPurchaseTransactionListUrl(options) {
        //@ts-ignore
        var urlToRedirect = url.resolveRecord({
            recordType: options.recordType,
            params: options.params
        });
        urlToRedirect = urlToRedirect.replace(constants_1.Constants.CUSTOM_PURCHASE_TRANSACTION_ENTRY, constants_1.Constants.TRANSACTION_LIST_URL);
        urlToRedirect = urlToRedirect.replace(constants_1.Constants.CUSTOM_TYPE_URL_PARAM, constants_1.Constants.CUSTOM_PURCHASE_TRANSACTION_URL_PARAM);
        return urlToRedirect;
    }
    exports.resolveCustomPurchaseTransactionListUrl = resolveCustomPurchaseTransactionListUrl;
    /**
     * Returns the saved search internalId
     * @param {string} customSearch - Custom saved search script ID
     * @returns number
     */
    function getSavedSearchId(customSearch) {
        var savedSearch = search.load({
            id: customSearch
        });
        return savedSearch.searchId;
    }
    exports.getSavedSearchId = getSavedSearchId;
    /**
     * Returns the Search URL string to a NetSuite record.
     * @param {string} Custom record type script id - ex. customrecord_brl_bank
     * @returns string Record Search URL
     */
    function resolveRecordSearchUrl(record) {
        return constants_1.Constants.RECORD_SEARCH_URL.replace("{1}", String((0, customRecordDAO_1.getCustomRecordIdByScriptId)(record.toUpperCase())));
    }
    exports.resolveRecordSearchUrl = resolveRecordSearchUrl;
    /**
     * Returns the Search URL string to a NetSuite custom sale transaction.
     * @param {string} Custom transaction type script id - ex. customsale_brl_edoc_cancel
     * @returns string Custom Transaction Search URL
     */
    function resolveCustomSaleTransactionSearchUrl(transaction) {
        return constants_1.Constants.TRANSACTION_SALE_SEARCH_URL.replace("{1}", String((0, customTransactionDAO_1.queryCustomTransactionInternalId)(transaction)));
    }
    exports.resolveCustomSaleTransactionSearchUrl = resolveCustomSaleTransactionSearchUrl;
    /**
     * Returns the Search URL string to a NetSuite custom purchase transaction.
     * @param {string} Custom transaction type script id - ex. customsale_brl_edoc_cancel
     * @returns string Custom Transaction Search URL
     */
    function resolveCustomPurchaseTransactionSearchUrl(transaction) {
        return constants_1.Constants.TRANSACTION_PURCHASE_SEARCH_URL.replace("{1}", String((0, customTransactionDAO_1.queryCustomTransactionInternalId)(transaction)));
    }
    exports.resolveCustomPurchaseTransactionSearchUrl = resolveCustomPurchaseTransactionSearchUrl;
});
