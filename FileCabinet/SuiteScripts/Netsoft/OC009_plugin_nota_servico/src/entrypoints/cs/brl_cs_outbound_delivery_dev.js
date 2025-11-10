/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "N/ui/message", "N/url", "N/https", "N/log", "N/ui/dialog", "../../types/transaction", "../../lib/fieldUtilsLib", "../../lib/transactionClientLib", "../../lib/taxAuthorityLib", "../../lib/federalTaxRegClientUtilsLib", "../../translator/translator", "../../const/translationKeys", "../../const/constants", "../../entity/subsidiaryEntity", "../../lib/carrierShippingFormClientLib", "./BannerHandler", "../../lib/taxAuthorityClientLib", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/cancellationJournal", "../../types/eDocumentCategory", "../../types/outboundDelivery", "../../types/taxAuthority"], function (require, exports, tslib_1, message, url, https, log, dialog, transaction_1, fieldUtilsLib_1, transactionClientLib_1, taxAuthorityLib_1, federalTaxRegClientUtilsLib_1, translator_1, translationKeys_1, constants_1, subsidiaryEntity_1, carrierShippingFormClientLib_1, BannerHandler_1, taxAuthorityClientLib_1, customError_1, gnreSubsidiaryPreferencesEntity_1, cancellationJournal_1, eDocumentCategory_1, outboundDelivery_1, taxAuthority_1) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateGnre = exports.assignNewNumber = exports.cancelOutboundDelivery = exports.transformIntoCorrectionLetter = exports.getTaxAuthoritySeriesData = exports.setSeriesAndSendingPreferences = exports.setCertEDocSeries = exports.setTransactionNature = exports.validateLine = exports.validateField = exports.postSourcing = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var isProcessingCancellation = false;
    var isProcessingAssignNewNumber = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
            (0, exports.setSeriesAndSendingPreferences)(context, context.mode === "copy");
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
        if (context.mode === "edit") {
            var eDocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
            (0, transactionClientLib_1.showEditingWarning)(eDocStatus, outboundDelivery_1.OutboundDeliveryCustomTransactionType);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        subsidiaryEntityFieldChanged(context);
        transactionNatureFieldChanged(context);
        eDocumentCategoryFieldChanged(context);
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        (0, exports.setTransactionNature)(context.currentRecord);
        (0, exports.setCertEDocSeries)(context.currentRecord);
        var eDocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(eDocStatus, outboundDelivery_1.OutboundDeliveryCustomTransactionType))
            return false;
        return (0, transactionClientLib_1.validateReferencedElectronicInvoice)(context.currentRecord, true);
    }
    exports.saveRecord = saveRecord;
    var postSourcing = function (context) {
        (0, transactionClientLib_1.suggestCurrentItemCfop)(context);
    };
    exports.postSourcing = postSourcing;
    function validateField(context) {
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function validateLine(context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        (0, transactionClientLib_1.setOriginCode)(context.currentRecord);
        return true;
    }
    exports.validateLine = validateLine;
    var eDocumentCategoryFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.CertifiedDocumentSeries) {
            (0, exports.setCertEDocSeries)(context.currentRecord);
        }
    };
    var transactionNatureFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, exports.setTransactionNature)(context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    };
    var setTransactionNature = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
        if (currentRecord.getLineCount(transaction_1.TransactionItemFields.Item) > 0) {
            (0, transactionClientLib_1.setDefaultItemCfops)(currentRecord);
        }
    };
    exports.setTransactionNature = setTransactionNature;
    var setCertEDocSeries = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionFields.CertifiedDocumentSeries);
    };
    exports.setCertEDocSeries = setCertEDocSeries;
    function subsidiaryEntityFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
            var subsidiaryId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
            if (subsidiaryId && !(0, subsidiaryEntity_1.getSubsidiaryHasInventoryAdjustmentAccount)(subsidiaryId)) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MISSING_INV_ADJST_ACCOUNT_MSG, [(0, subsidiaryEntity_1.getSubsidiaryName)(subsidiaryId)]));
            }
        }
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, exports.setSeriesAndSendingPreferences)(context);
            (0, transactionClientLib_1.clearTermField)(context.currentRecord);
        }
    }
    var setSeriesAndSendingPreferences = function (context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
        if (eDocumentCategoryId) {
            var isServicesCategory = false;
            (0, exports.getTaxAuthoritySeriesData)(isServicesCategory, context, isCopy);
            var eDocumentTemplate = context.currentRecord.getValue(transaction_1.TransactionEIFields.Template);
            var eDocumentSendingMethod = context.currentRecord.getValue(transaction_1.TransactionEIFields.SendingMethod);
            if (!eDocumentTemplate && !eDocumentSendingMethod) {
                (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods, context, taxAuthority_1.OperationTypeEnum["Send E-Document"]);
            }
        }
    };
    exports.setSeriesAndSendingPreferences = setSeriesAndSendingPreferences;
    var getTaxAuthoritySeriesData = function (isServicesCategory, context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        var seriesField = context.currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries });
        (0, fieldUtilsLib_1.clearList)(seriesField);
        if (subsidiaryId) {
            var series = (0, taxAuthorityClientLib_1.getTaxAuthoritySeries)(subsidiaryId, isServicesCategory);
            if (series) {
                (0, transactionClientLib_1.populateSeriesList)(series, context, isServicesCategory, isCopy);
            }
        }
    };
    exports.getTaxAuthoritySeriesData = getTaxAuthoritySeriesData;
    var transformIntoCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve) {
            (0, transactionClientLib_1.createCorrectionLetter)(transactionId).then(function (returnedUrl) {
                window.location.href = returnedUrl;
                resolve();
            });
        });
    };
    exports.transformIntoCorrectionLetter = transformIntoCorrectionLetter;
    var cancelOutboundDelivery = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_out_dlvr_transform",
                    deploymentId: "customdeploy_brl_ss_out_dlvr_transform",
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
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_OUT_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_TITLE);
                        msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_OUT_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_MSG);
                    }
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: title,
                        message: msg,
                        duration: 10000
                    });
                    log.error("Error occurred on E-Document Cancellation transform", reason);
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelOutboundDelivery = cancelOutboundDelivery;
    var assignNewNumber = function (transactionId, seriesId, currentNumber, transactionType) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!!isProcessingAssignNewNumber) return [3 /*break*/, 2];
                    isProcessingAssignNewNumber = true;
                    return [4 /*yield*/, (0, transactionClientLib_1.assignNewEDocumentNumber)(transactionId, seriesId, currentNumber, transactionType)];
                case 1:
                    _a.sent();
                    isProcessingAssignNewNumber = false;
                    _a.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    }); };
    exports.assignNewNumber = assignNewNumber;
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
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, outboundDelivery_1.OutboundDeliveryCustomTransactionType, resolve, reject);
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
