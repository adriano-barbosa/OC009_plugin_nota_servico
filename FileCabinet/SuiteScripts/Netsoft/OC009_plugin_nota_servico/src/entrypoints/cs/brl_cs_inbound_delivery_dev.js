/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "../../types/transaction", "../../lib/fieldUtilsLib", "../../lib/transactionClientLib", "../../lib/taxAuthorityLib", "../../lib/federalTaxRegClientUtilsLib", "../../const/translationKeys", "../../translator/translator", "../../entity/subsidiaryEntity", "../../lib/carrierShippingFormClientLib", "../../lib/taxAuthorityClientLib", "./BannerHandler", "N/ui/message", "N/url", "N/https", "N/ui/dialog", "../../const/constants", "N/log", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/inboundDelivery", "../../types/cancellationJournal", "../../types/eDocumentCategory", "../../types/taxAuthority"], function (require, exports, tslib_1, transaction_1, fieldUtilsLib_1, transactionClientLib_1, taxAuthorityLib_1, federalTaxRegClientUtilsLib_1, translationKeys_1, translator_1, subsidiaryEntity_1, carrierShippingFormClientLib_1, taxAuthorityClientLib_1, BannerHandler_1, message, url, https, dialog, constants_1, log, customError_1, gnreSubsidiaryPreferencesEntity_1, inboundDelivery_1, cancellationJournal_1, eDocumentCategory_1, taxAuthority_1) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateIfCreatingTransaction = exports.generateGnre = exports.cancelInboundDelivery = exports.populateSeriesListWhenPostIncomingEDocumentFieldChanged = exports.assignNewNumber = exports.transformIntoCorrectionLetter = exports.getTaxAuthoritySeriesData = exports.eiPackagedFieldChanged = exports.setSeriesAndSendingPreferences = exports.setTransactionNature = exports.validateLine = exports.validateField = exports.postSourcing = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var isProcessingCancellation = false;
    var isProcessingAssignNewNumber = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode === "create") {
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
            if (!isPostIncomingEDocument) {
                (0, exports.setSeriesAndSendingPreferences)(context, context.mode === "copy");
            }
            (0, transactionClientLib_1.setupPostIncomingEDocumentFields)(context);
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
        if (context.mode === "edit") {
            (0, transactionClientLib_1.updateFieldsDisabledProperty)(context.currentRecord, [transaction_1.TransactionFields.PostIncomingEDocument], true);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        subsidiaryFieldChanged(context);
        transactionNatureFieldChanged(context);
        (0, exports.eiPackagedFieldChanged)(context);
        if (context.fieldId === transaction_1.TransactionCustpageFields.CertifiedDocumentSeries) {
            (0, transactionClientLib_1.setPostIncomingEDocumentRecordValues)(context.currentRecord);
        }
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, transactionClientLib_1.postIncomingEDocumentFieldChanged)(context);
        (0, exports.populateSeriesListWhenPostIncomingEDocumentFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        entityFieldChanged(context);
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        (0, exports.setTransactionNature)(context.currentRecord, true);
        (0, transactionClientLib_1.setPostIncomingEDocumentRecordValues)(context.currentRecord);
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, context.currentRecord.type, isPostIncomingEDocument)) {
            return false;
        }
        if (!(0, transactionClientLib_1.validatePostIncomingEDocumentFields)(context)) {
            return false;
        }
        if ((0, exports.validateIfCreatingTransaction)(context)) {
            return false;
        }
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
        return (0, transactionClientLib_1.validateLineItemOriginField)(context);
    }
    exports.validateLine = validateLine;
    var setTransactionNature = function (currentRecord, isSaveRecord) {
        if (isSaveRecord === void 0) { isSaveRecord = false; }
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
        if (currentRecord.getLineCount(transaction_1.TransactionItemFields.Item) > 0 && !isSaveRecord) {
            (0, transactionClientLib_1.setDefaultItemCfops)(currentRecord);
        }
    };
    exports.setTransactionNature = setTransactionNature;
    function subsidiaryFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
            var subsidiaryId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
            if (subsidiaryId && !(0, subsidiaryEntity_1.getSubsidiaryHasInventoryAdjustmentAccount)(subsidiaryId)) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MISSING_INV_ADJST_ACCOUNT_MSG, [(0, subsidiaryEntity_1.getSubsidiaryName)(subsidiaryId)]));
            }
            (0, exports.setSeriesAndSendingPreferences)(context);
        }
    }
    function entityFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, transactionClientLib_1.clearTermField)(context.currentRecord);
        }
    }
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, exports.setTransactionNature)(context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    }
    var setSeriesAndSendingPreferences = function (context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
        if (eDocumentCategoryId) {
            var isServicesCategory = false;
            (0, exports.getTaxAuthoritySeriesData)(isServicesCategory, context, isCopy);
            (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods, context, taxAuthority_1.OperationTypeEnum["Send E-Document"], true);
        }
    };
    exports.setSeriesAndSendingPreferences = setSeriesAndSendingPreferences;
    var eiPackagedFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionEIFields.Package) {
            (0, exports.setSeriesAndSendingPreferences)(context);
        }
    };
    exports.eiPackagedFieldChanged = eiPackagedFieldChanged;
    var getTaxAuthoritySeriesData = function (isServicesCategory, context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        var seriesField = context.currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries });
        if (seriesField === null || seriesField === void 0 ? void 0 : seriesField.isVisible) {
            (0, fieldUtilsLib_1.clearList)(seriesField);
            if (subsidiaryId) {
                var series = (0, taxAuthorityClientLib_1.getTaxAuthoritySeries)(subsidiaryId, isServicesCategory);
                if (series) {
                    (0, transactionClientLib_1.populateSeriesList)(series, context, isServicesCategory, isCopy);
                }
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
    var populateSeriesListWhenPostIncomingEDocumentFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.PostIncomingEDocument) {
            var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
            if (!isPostIncomingEDocument) {
                (0, exports.setSeriesAndSendingPreferences)(context);
            }
        }
    };
    exports.populateSeriesListWhenPostIncomingEDocumentFieldChanged = populateSeriesListWhenPostIncomingEDocumentFieldChanged;
    var cancelInboundDelivery = function (transactionId, transactionType) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_in_dlvr_transform",
                    deploymentId: "customdeploy_brl_ss_in_dlvr_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionId: transactionId,
                        targetRecordType: cancellationJournal_1.CancellationJournalTransactionType,
                        transactionType: transactionType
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
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_IN_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_TITLE);
                        msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_IN_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_MSG);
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
    exports.cancelInboundDelivery = cancelInboundDelivery;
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
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, context.transactionType, resolve, reject);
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
    var validateIfCreatingTransaction = function (context) {
        var isCreate = String(context.currentRecord.id) === "";
        var isRetiredInboundDelivery = context.currentRecord.type === inboundDelivery_1.InboundDeliveryCustomTransactionType;
        if (isCreate && isRetiredInboundDelivery) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CANNOT_BE_SAVED_ERROR_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CANNOT_BE_SAVED_ERROR_MSG),
                type: message.Type.ERROR,
                duration: 10000
            });
        }
        return isCreate && isRetiredInboundDelivery;
    };
    exports.validateIfCreatingTransaction = validateIfCreatingTransaction;
});
