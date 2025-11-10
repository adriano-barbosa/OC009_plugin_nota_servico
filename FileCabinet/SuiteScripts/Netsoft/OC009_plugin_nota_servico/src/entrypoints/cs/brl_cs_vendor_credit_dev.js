/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../lib/fieldUtilsLib", "../../lib/transactionClientLib", "../../lib/taxAuthorityLib", "../../entity/transactionNatureEntity", "N/ui/message", "../../translator/translator", "../../const/translationKeys", "N/url", "N/https", "../../const/constants", "N/log", "../../lib/carrierShippingFormClientLib", "../../lib/federalTaxRegClientUtilsLib", "./BannerHandler", "../../lib/taxAuthorityClientLib", "../../error/customError", "N/ui/dialog", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/cancellationJournal", "../../types/eDocumentCategory", "../../types/taxAuthority", "../../types/transactionNature", "../../types/vendorCredit"], function (require, exports, transaction_1, fieldUtilsLib_1, transactionClientLib_1, taxAuthorityLib_1, transactionNatureEntity_1, message, translator_1, translationKeys_1, url, https, constants_1, log, carrierShippingFormClientLib_1, federalTaxRegClientUtilsLib_1, BannerHandler_1, taxAuthorityClientLib_1, customError_1, dialog, gnreSubsidiaryPreferencesEntity_1, cancellationJournal_1, eDocumentCategory_1, taxAuthority_1, transactionNature_1, vendorCredit_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateGnre = exports.cancelVendorCredit = exports.transformIntoCorrectionLetter = exports.setCertEDocSeries = exports.setDefaultTransactionNature = exports.getTaxAuthoritySeriesData = exports.setSeriesAndSendingPreferences = exports.setTransactionNature = exports.saveRecord = exports.validateLine = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var isProcessingCancellation = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            if (context.mode === "create") {
                (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
                (0, exports.setDefaultTransactionNature)(context);
            }
            (0, exports.setSeriesAndSendingPreferences)(context);
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        subsidiaryFieldChanged(context);
        transactionNatureFieldChanged(context);
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
        (0, transactionClientLib_1.locationFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    var validateLine = function (context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        return true;
    };
    exports.validateLine = validateLine;
    function saveRecord(context) {
        (0, exports.setTransactionNature)(context.currentRecord, true);
        (0, exports.setCertEDocSeries)(context.currentRecord);
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, vendorCredit_1.VendorCreditRecordType)) {
            return false;
        }
        return (0, transactionClientLib_1.validateReferencedElectronicInvoice)(context.currentRecord, true);
    }
    exports.saveRecord = saveRecord;
    var setTransactionNature = function (currentRecord, isSaveRecord) {
        if (isSaveRecord === void 0) { isSaveRecord = false; }
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
        if (currentRecord.getLineCount(transaction_1.TransactionItemFields.Item) > 0 && !isSaveRecord) {
            (0, transactionClientLib_1.setDefaultItemCfops)(currentRecord);
        }
    };
    exports.setTransactionNature = setTransactionNature;
    var setSeriesAndSendingPreferences = function (context) {
        var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
        if (eDocumentCategoryId) {
            (0, transactionClientLib_1.filterTransactionNatureListByEDocumentCategory)(eDocumentCategoryId, context.currentRecord, transactionNatures);
            (0, exports.getTaxAuthoritySeriesData)(false, context);
            var eDocumentTemplate = context.currentRecord.getValue(transaction_1.TransactionEIFields.Template);
            var eDocumentSendingMethod = context.currentRecord.getValue(transaction_1.TransactionEIFields.SendingMethod);
            if (!eDocumentTemplate && !eDocumentSendingMethod) {
                (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods, context, taxAuthority_1.OperationTypeEnum["Send E-Document"], true);
            }
        }
    };
    exports.setSeriesAndSendingPreferences = setSeriesAndSendingPreferences;
    var getTaxAuthoritySeriesData = function (isServicesCategory, context) {
        var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        var seriesField = context.currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries });
        (0, fieldUtilsLib_1.clearList)(seriesField);
        if (subsidiaryId) {
            var series = (0, taxAuthorityClientLib_1.getTaxAuthoritySeries)(subsidiaryId, isServicesCategory);
            if (series) {
                (0, transactionClientLib_1.populateSeriesList)(series, context, isServicesCategory);
            }
        }
    };
    exports.getTaxAuthoritySeriesData = getTaxAuthoritySeriesData;
    var setDefaultTransactionNature = function (context) {
        var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalDevolucao);
        if (defaultTransactionNature === null || defaultTransactionNature === void 0 ? void 0 : defaultTransactionNature.isActive) {
            if (context.mode === "create") {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                    value: defaultTransactionNature.id
                });
            }
        }
    };
    exports.setDefaultTransactionNature = setDefaultTransactionNature;
    var setCertEDocSeries = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionFields.CertifiedDocumentSeries);
    };
    exports.setCertEDocSeries = setCertEDocSeries;
    function subsidiaryFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
            (0, exports.setSeriesAndSendingPreferences)(context);
        }
    }
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, exports.setTransactionNature)(context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    }
    var transformIntoCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve) {
            (0, transactionClientLib_1.createCorrectionLetter)(transactionId).then(function (returnedUrl) {
                window.location.href = returnedUrl;
                resolve();
            });
        });
    };
    exports.transformIntoCorrectionLetter = transformIntoCorrectionLetter;
    var cancelVendorCredit = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_vend_cred_transform",
                    deploymentId: "customdeploy_brl_ss_vend_cred_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionId: transactionId,
                        targetRecordType: cancellationJournal_1.CancellationJournalTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    window.location.href = response.body;
                    isProcessingCancellation = false;
                    resolve();
                })
                    .catch(function onRejected(reason) {
                    reason = (0, transactionClientLib_1.decodeSuiteScriptErrorMessage)(reason);
                    isProcessingCancellation = false;
                    var title;
                    var msg;
                    if (reason.name === constants_1.Constants.CANCELATION_ACCOUNT_NOT_FOUND) {
                        var errorBody = JSON.parse(reason.message);
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANCELED_SALES_ACCOUNT_NOT_FOUND_TITLE);
                        msg = errorBody.message;
                    }
                    else {
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.VEND_CRED_TRANSF_EDOC_CANCEL_ERROR_TITLE);
                        msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.VEND_CRED_TRANSF_EDOC_CANCEL_ERROR_MSG);
                    }
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: title,
                        message: msg,
                        duration: 10000
                    });
                    log.error("Error occurred on Import Bill transform", reason);
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelVendorCredit = cancelVendorCredit;
    var generateGnre = function (context) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingGnre) {
                if (!(0, gnreSubsidiaryPreferencesEntity_1.hasGnreSubsidiaryPreferences)(context.subsidiaryId)) {
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_MSG, [context.subsidiaryName]),
                        duration: 10000
                    });
                    reject(new Error((0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_MISSING_GNRE_ERROR_TITLE)));
                    return;
                }
                isProcessingGnre = true;
                dialog
                    .confirm({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_MODAL_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_MODAL_MSG)
                })
                    .then(function (result) {
                    if (result) {
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, vendorCredit_1.VendorCreditRecordType, resolve, reject);
                    }
                    else {
                        isProcessingGnre = false;
                        resolve();
                    }
                })
                    .catch(function (reason) {
                    isProcessingGnre = false;
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.generateGnre = generateGnre;
});
