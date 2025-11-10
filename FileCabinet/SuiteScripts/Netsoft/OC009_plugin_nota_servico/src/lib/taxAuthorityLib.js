/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/transactionDAO", "../entity/entityEntity", "./ecsAPILib", "N/log", "../entity/eDocumentCategoryEntity", "../types/transaction"], function (require, exports, transactionDAO_1, entityEntity_1, ecsAPILib_1, log, eDocumentCategoryEntity_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTaxAuthoritySeriesWithApi = exports.incrementSeriesDocumentNumber = exports.getSendingPreferences = exports.populateSendingPreferences = exports.setTaxAuthoritySendingPreferences = void 0;
    var setTaxAuthoritySendingPreferences = function (categoryExternalId, context, operationType, isPurchase) {
        if (isPurchase === void 0) { isPurchase = false; }
        return new Promise(function (resolve) {
            var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
            if (subsidiaryId) {
                var apiParams = {
                    functionName: "getSendPreferencesFromTaxAuthority",
                    apiContext: { operationType: operationType, subsidiaryId: subsidiaryId, category: categoryExternalId }
                };
                var apiCallResult = (0, ecsAPILib_1.callEcsApiSuiteletAsync)(apiParams);
                apiCallResult.then(function (result) {
                    var parsedResult = JSON.parse(result);
                    if (parsedResult.success) {
                        var sendingPreferences = {
                            defaultTemplate: parsedResult.defaultTemplate,
                            defaultSendingMethod: parsedResult.defaultSendingMethod
                        };
                        (0, exports.populateSendingPreferences)(sendingPreferences, context, isPurchase);
                    }
                    else {
                        context.currentRecord.setValue({
                            fieldId: transaction_1.TransactionEIFields.Template,
                            value: null,
                            ignoreFieldChange: true,
                            forceSyncSourcing: true
                        });
                        context.currentRecord.setValue({
                            fieldId: transaction_1.TransactionEIFields.SendingMethod,
                            value: null,
                            ignoreFieldChange: true,
                            forceSyncSourcing: true
                        });
                    }
                    resolve();
                });
            }
        });
    };
    exports.setTaxAuthoritySendingPreferences = setTaxAuthoritySendingPreferences;
    var populateSendingPreferences = function (sendingPreferences, context, isPurchase) {
        if (isPurchase === void 0) { isPurchase = false; }
        var defaultTemplate = sendingPreferences.defaultTemplate || null;
        var defaultSendingMethod = sendingPreferences.defaultSendingMethod || null;
        var entityId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var entityData = (0, entityEntity_1.checkTemplatesAndSendingMethodsFromEntity)(entityId, defaultTemplate, defaultSendingMethod, isPurchase);
        if (entityData) {
            if (!!defaultTemplate && !!entityData.templateId) {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionEIFields.Template,
                    value: sendingPreferences.defaultTemplate,
                    ignoreFieldChange: true,
                    forceSyncSourcing: true
                });
            }
            if (!!defaultSendingMethod && !!entityData.sendingMethodId) {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionEIFields.SendingMethod,
                    value: sendingPreferences.defaultSendingMethod,
                    ignoreFieldChange: true,
                    forceSyncSourcing: true
                });
            }
        }
    };
    exports.populateSendingPreferences = populateSendingPreferences;
    /**
     * Gets sending preferences from ECS API sinchronously for given E-Document Category, Subsidiary and Operation Type
     * @param {string} categoryExternalId The E-Document Category
     * @param {string} subsidiaryId The Subsidiary
     * @param {OperationTypeEnum} operationType The Operation Type
     * @returns {EDocumentSendPreferences}
     */
    var getSendingPreferences = function (categoryExternalId, subsidiaryId, operationType) {
        var result = (0, ecsAPILib_1.getSendPreferencesFromTaxAuthority)({ operationType: operationType, subsidiaryId: subsidiaryId, category: categoryExternalId });
        if (result.success) {
            return {
                defaultTemplate: result.defaultTemplate,
                defaultSendingMethod: result.defaultSendingMethod
            };
        }
        return null;
    };
    exports.getSendingPreferences = getSendingPreferences;
    var incrementSeriesDocumentNumber = function (recordId, seriesId, numberFieldId, transactionType) {
        try {
            var documentNumber = (0, transactionDAO_1.incrementSeriesDocumentNumberEcsAPI)({ seriesId: seriesId });
            if (documentNumber) {
                (0, transactionDAO_1.setDocumentNumber)(recordId, documentNumber, numberFieldId, transactionType);
            }
        }
        catch (err) {
            log.error("Error ocurred on incrementSeriesDocumentNumber", err);
        }
    };
    exports.incrementSeriesDocumentNumber = incrementSeriesDocumentNumber;
    var getTaxAuthoritySeriesWithApi = function (subsidiaryId, isServicesCategory) {
        try {
            var category = (0, eDocumentCategoryEntity_1.getInvoiceEDocumentCategoryExternalId)(isServicesCategory);
            if (category) {
                var result = (0, ecsAPILib_1.listSeriesFromTaxAuthority)({ subsidiaryId: subsidiaryId, category: category });
                if (result.success) {
                    return result.seriesList;
                }
            }
        }
        catch (err) {
            log.error("Error ocurred on getTaxAuthoritySeries", err);
        }
    };
    exports.getTaxAuthoritySeriesWithApi = getTaxAuthoritySeriesWithApi;
});
