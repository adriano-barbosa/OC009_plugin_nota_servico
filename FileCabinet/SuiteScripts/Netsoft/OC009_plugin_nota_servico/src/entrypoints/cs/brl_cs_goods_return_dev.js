/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "N/https", "N/url", "N/log", "N/ui/message", "N/ui/dialog", "../../const/translationKeys", "../../types/transaction", "../../lib/federalTaxRegClientUtilsLib", "../../lib/fieldUtilsLib", "../../lib/transactionClientLib", "../../lib/carrierShippingFormClientLib", "../../translator/translator", "../../const/constants", "./BannerHandler", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/cancellationJournal", "../../types/goodsReturn"], function (require, exports, tslib_1, https, url, log, message, dialog, translationKeys_1, transaction_1, federalTaxRegClientUtilsLib_1, fieldUtilsLib_1, transactionClientLib_1, carrierShippingFormClientLib_1, translator_1, constants_1, BannerHandler_1, customError_1, gnreSubsidiaryPreferencesEntity_1, cancellationJournal_1, goodsReturn_1) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateGnre = exports.cancelGoodsReturn = exports.assignNewNumber = exports.transformIntoCorrectionLetter = exports.setTransactionNature = exports.validateLine = exports.validateField = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var isProcessingAssignNewNumber = false;
    var isProcessingCancellation = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
            (0, transactionClientLib_1.setupPostIncomingEDocumentFields)(context);
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        transactionNatureFieldChanged(context);
        if (context.fieldId === transaction_1.TransactionCustpageFields.CertifiedDocumentSeries) {
            (0, transactionClientLib_1.setPostIncomingEDocumentRecordValues)(context.currentRecord);
        }
        if (context.fieldId === transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG,
                titleScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_TITLE,
                messageType: message.Type.ERROR
            });
        }
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, transactionClientLib_1.postIncomingEDocumentFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        (0, exports.setTransactionNature)(context.currentRecord);
        (0, transactionClientLib_1.setPostIncomingEDocumentRecordValues)(context.currentRecord);
        if (!(0, transactionClientLib_1.validateReferencedElectronicInvoice)(context.currentRecord, true)) {
            return false;
        }
        if (!(0, transactionClientLib_1.validatePostIncomingEDocumentFields)(context)) {
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    function validateField(context) {
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function validateLine(context) {
        return (0, transactionClientLib_1.validateLineItemOriginField)(context);
    }
    exports.validateLine = validateLine;
    var setTransactionNature = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
    };
    exports.setTransactionNature = setTransactionNature;
    var transformIntoCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve) {
            (0, transactionClientLib_1.createCorrectionLetter)(transactionId).then(function (returnedUrl) {
                window.location.href = returnedUrl;
                resolve();
            });
        });
    };
    exports.transformIntoCorrectionLetter = transformIntoCorrectionLetter;
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, exports.setTransactionNature)(context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    }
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
    var cancelGoodsReturn = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_goods_ret_transform",
                    deploymentId: "customdeploy_brl_ss_goods_ret_transform",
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
                    if (reason.name === constants_1.Constants.CANCELATION_ACCOUNT_NOT_FOUND) {
                        var errorBody = JSON.parse(reason.message);
                        BannerHandler_1.BannerHandler.getInstance().showBanner({
                            type: message.Type.ERROR,
                            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANCELED_SALES_ACCOUNT_NOT_FOUND_TITLE),
                            message: errorBody.message,
                            duration: 10000
                        });
                    }
                    else {
                        BannerHandler_1.BannerHandler.getInstance().showBanner({
                            type: message.Type.ERROR,
                            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_OUT_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_TITLE),
                            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_OUT_DLVR_CANCEL_TRANSFORM_ERROR_BANNER_MSG),
                            duration: 10000
                        });
                    }
                    log.error("Error occurred on E-Document Cancellation transform", reason);
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelGoodsReturn = cancelGoodsReturn;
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
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, goodsReturn_1.GoodsReturnCustomTransactionType, resolve, reject);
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
