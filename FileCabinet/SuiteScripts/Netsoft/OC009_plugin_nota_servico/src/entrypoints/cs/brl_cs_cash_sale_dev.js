/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "../../lib/transactionClientLib", "../../types/transaction", "../../lib/transactionLib", "../../translator/translator", "../../const/translationKeys", "../../lib/fieldUtilsLib", "../../entity/eDocumentCategoryEntity", "../../lib/carrierShippingFormClientLib", "../../lib/federalTaxRegClientUtilsLib", "../../const/constants", "N/ui/message", "N/https", "N/log", "N/url", "N/ui/dialog", "./BannerHandler", "../../lib/taxAuthorityClientLib", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/eDocumentCancellation"], function (require, exports, tslib_1, transactionClientLib_1, transaction_1, transactionLib_1, translator_1, translationKeys_1, fieldUtilsLib_1, eDocumentCategoryEntity_1, carrierShippingFormClientLib_1, federalTaxRegClientUtilsLib_1, constants_1, message, https, log, url, dialog, BannerHandler_1, taxAuthorityClientLib_1, customError_1, gnreSubsidiaryPreferencesEntity_1, eDocumentCancellation_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateGnre = exports.cancelCashSale = exports.transformIntoCorrectionLetter = exports.clearShippingTabFields = exports.setGoodsFieldsVisibility = exports.getTaxAuthoritySeriesData = exports.setSeriesAndSendingPreferences = exports.setTransactionNature = exports.isGoods = exports.handleCertifiedEDocumentFields = exports.setCertEDocSeries = exports.transactionNatureFieldChanged = exports.eDocumentCategoryFieldChanged = exports.validateLine = exports.validateField = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    var SatCashReceiptMandatoryFields = [
        transaction_1.TransactionCustpageFields.EDocumentModel,
        transaction_1.TransactionFields.SatCashReceiptAccessKey,
        transaction_1.TransactionFields.SatCashReceiptDate,
        transaction_1.TransactionFields.SatCashReceiptNumber,
        transaction_1.TransactionFields.SatCashReceiptSerialNumber
    ];
    var SatCashReceiptFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], SatCashReceiptMandatoryFields, true), [transaction_1.TransactionFields.SatCashReceiptPisWithheld, transaction_1.TransactionFields.SatCashReceiptCofinsWithheld], false);
    var CertifiedEDocumentFields = [
        transaction_1.TransactionCustpageFields.TransactionNature,
        transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
        transaction_1.TransactionFields.CertifiedDocumentNumber,
        transaction_1.TransactionFields.CertificationDate,
        transaction_1.TransactionFields.ReferencedElectronicInvoice
    ];
    var transactionNatures = [];
    var isProcessingCancellation = false;
    var isProcessingGnre = false;
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures, true);
            (0, exports.setSeriesAndSendingPreferences)(context);
            handleSatFields(context.currentRecord);
            (0, exports.handleCertifiedEDocumentFields)(context.currentRecord);
            (0, exports.setGoodsFieldsVisibility)(context);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        (0, exports.eDocumentCategoryFieldChanged)(context);
        (0, exports.transactionNatureFieldChanged)(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, transaction_1.CashSaleRecordType))
            return false;
        (0, exports.setTransactionNature)(context.currentRecord, true);
        (0, exports.setCertEDocSeries)(context.currentRecord);
        return validateSatFields(context);
    }
    exports.saveRecord = saveRecord;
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
    function handleSatFields(currentRecord) {
        var satCashReceipt = (0, transactionLib_1.isSatCashReceipt)(currentRecord);
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(currentRecord, SatCashReceiptMandatoryFields, satCashReceipt);
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(currentRecord, SatCashReceiptFields, !satCashReceipt);
    }
    function validateSatFields(context) {
        if ((0, transactionLib_1.isSatCashReceipt)(context.currentRecord)) {
            var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.currentRecord, SatCashReceiptMandatoryFields);
            if (fieldsWithoutValue.length > 0) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]));
                return false;
            }
        }
        return true;
    }
    var eDocumentCategoryFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.EDocumentCategory) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.EDocumentCategory, transaction_1.TransactionFields.EDocumentCategory);
            handleSatFields(context.currentRecord);
            (0, exports.handleCertifiedEDocumentFields)(context.currentRecord);
            if (!(0, transactionLib_1.isSatCashReceipt)(context.currentRecord)) {
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, SatCashReceiptFields);
            }
            if ((0, exports.isGoods)(context.currentRecord)) {
                (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures);
                (0, exports.setSeriesAndSendingPreferences)(context);
                (0, exports.setCertEDocSeries)(context.currentRecord);
            }
            else {
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, CertifiedEDocumentFields);
                (0, exports.clearShippingTabFields)(context);
            }
            (0, exports.setGoodsFieldsVisibility)(context);
        }
    };
    exports.eDocumentCategoryFieldChanged = eDocumentCategoryFieldChanged;
    var transactionNatureFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, exports.setTransactionNature)(context.currentRecord);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
        }
    };
    exports.transactionNatureFieldChanged = transactionNatureFieldChanged;
    var setCertEDocSeries = function (currentRecord) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionFields.CertifiedDocumentSeries);
    };
    exports.setCertEDocSeries = setCertEDocSeries;
    var handleCertifiedEDocumentFields = function (currentRecord) {
        (0, fieldUtilsLib_1.setFieldsDisabled)(CertifiedEDocumentFields, !(0, exports.isGoods)(currentRecord), currentRecord);
    };
    exports.handleCertifiedEDocumentFields = handleCertifiedEDocumentFields;
    var isGoods = function (currentRecord) {
        return (0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(currentRecord.getValue({ fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory }));
    };
    exports.isGoods = isGoods;
    var setTransactionNature = function (currentRecord, isSaveRecord) {
        if (isSaveRecord === void 0) { isSaveRecord = false; }
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature);
        if (currentRecord.getLineCount(transaction_1.TransactionItemFields.Item) > 0 && !isSaveRecord) {
            (0, transactionClientLib_1.setDefaultItemCfops)(currentRecord);
        }
    };
    exports.setTransactionNature = setTransactionNature;
    var setSeriesAndSendingPreferences = function (context) {
        if ((0, exports.isGoods)(context.currentRecord)) {
            (0, exports.getTaxAuthoritySeriesData)(false, context);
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
    var setGoodsFieldsVisibility = function (context) {
        var isDisabled = !(0, exports.isGoods)(context.currentRecord);
        var fieldIds = [
            transaction_1.TransactionFields.MarketplacePlatformIntermediary,
            transaction_1.TransactionCarrierInformationFields.ShippingVendor,
            transaction_1.TransactionCarrierInformationFields.ShippingVendor,
            transaction_1.TransactionCarrierInformationFields.Name,
            transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
            transaction_1.TransactionCarrierInformationFields.ANTTCode,
            transaction_1.TransactionCarrierInformationFields.LicensePlate,
            transaction_1.TransactionCarrierInformationFields.LicensePlateState,
            transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            transaction_1.TransactionCarrierInformationFields.Address,
            transaction_1.TransactionCarrierInformationFields.City,
            transaction_1.TransactionCarrierInformationFields.State,
            transaction_1.TransactionCarrierInformationFields.StateTaxRegistration,
            transaction_1.TransactionShipmentInformationFields.Quantity,
            transaction_1.TransactionShipmentInformationFields.Species,
            transaction_1.TransactionShipmentInformationFields.Brand,
            transaction_1.TransactionShipmentInformationFields.Numbering,
            transaction_1.TransactionShipmentInformationFields.GrossWeight,
            transaction_1.TransactionShipmentInformationFields.NetWeight
        ];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, isDisabled, context.currentRecord);
    };
    exports.setGoodsFieldsVisibility = setGoodsFieldsVisibility;
    var clearShippingTabFields = function (context) {
        (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionFields.MarketplacePlatformIntermediary]);
        (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
    };
    exports.clearShippingTabFields = clearShippingTabFields;
    var transformIntoCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve) {
            (0, transactionClientLib_1.createCorrectionLetter)(transactionId).then(function (returnedUrl) {
                window.location.href = returnedUrl;
                resolve();
            });
        });
    };
    exports.transformIntoCorrectionLetter = transformIntoCorrectionLetter;
    var cancelCashSale = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCancellation) {
                isProcessingCancellation = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCEL_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_invoice_transform",
                    deploymentId: "customdeploy_brl_ss_invoice_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionType: transaction_1.TransactionTypes.CashSale,
                        sourceTransactionId: transactionId,
                        targetRecordType: eDocumentCancellation_1.EDocumentCancellationCustomTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    window.location.href = response.body;
                    isProcessingCancellation = false;
                    // Resolves cancelCashSale promise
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
                        title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_INVOICE_CANCEL_TRANSFORM_ERROR_BANNER_TITLE);
                        msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_INVOICE_CANCEL_TRANSFORM_ERROR_BANNER_MSG);
                    }
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: title,
                        message: msg,
                        duration: 10000
                    });
                    log.error("Error occurred on E-Document Cancellation transform", reason);
                    // Rejects cancelCashSale promise
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelCashSale = cancelCashSale;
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
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, transaction_1.CashSaleRecordType, resolve, reject);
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
