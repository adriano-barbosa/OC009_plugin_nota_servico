/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "N/https", "N/log", "N/ui/message", "N/ui/dialog", "N/url", "../../const/constants", "../../const/translationKeys", "../../types/transaction", "../../entity/paymentFileStatusEntity", "../../entity/eDocumentCategoryEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../lib/federalTaxRegClientUtilsLib", "../../lib/fieldUtilsLib", "../../lib/installmentsLib", "../../lib/taxAuthorityLib", "../../lib/transactionClientLib", "../../lib/transactionLib", "../../translator/translator", "../../lib/carrierShippingFormClientLib", "../../entity/termEntity", "./BannerHandler", "../../lib/taxAuthorityClientLib", "../../error/customError", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/eDocumentCancellation", "../../types/eDocumentCategory", "../../types/goodsReturn", "../../types/installment", "../../types/taxAuthority", "../../types/cnabDeliveryFile", "N/suiteAppInfo"], function (require, exports, tslib_1, https, log, message, dialog, url, constants_1, translationKeys_1, transaction_1, paymentFileStatusEntity_1, eDocumentCategoryEntity_1, certifiedEDocumentStatusEnum_1, arrayLib_1, federalTaxRegClientUtilsLib_1, fieldUtilsLib_1, installmentsLib_1, taxAuthorityLib_1, transactionClientLib_1, transactionLib_1, translator_1, carrierShippingFormClientLib_1, termEntity_1, BannerHandler_1, taxAuthorityClientLib_1, customError_1, gnreSubsidiaryPreferencesEntity_1, eDocumentCancellation_1, eDocumentCategory_1, goodsReturn_1, installment_1, taxAuthority_1, cnabDeliveryFile_1, suiteAppInfo) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleBisPaymentMethod = exports.assignNewNumber = exports.setupBillablesFields = exports.transformIntoCorrectionLetter = exports.createGoodsReturn = exports.cancelInvoice = exports.generateGnre = exports.setGoodsFieldsVisibility = exports.setServiceFieldsVisibility = exports.getTaxAuthoritySeriesData = exports.setTransactionNature = exports.isService = exports.validateLine = exports.saveRecord = exports.validateField = exports.fieldChanged = exports.pageInit = void 0;
    var isProcessingCancellation = false;
    var isProcessingGoodsReturn = false;
    var isProcessingAssignNewNumber = false;
    var isProcessingGnre = false;
    var transactionNatures = [];
    var eDocumentCategories = [];
    var overriddenInstallments = {
        installments: [],
        message: null
    };
    var paymentFileStatusExternalIdMapping = {};
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
            paymentFileStatusExternalIdMapping = (0, paymentFileStatusEntity_1.getPaymentFileStatusExternalIdMapping)();
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures, true);
            var eDocumentCategoryId = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
            });
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, exports.isService)(context.currentRecord);
                (0, exports.getTaxAuthoritySeriesData)(isServicesCategory, context, context.mode === "copy");
                (0, exports.setServiceFieldsVisibility)(isServicesCategory, context);
                (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
                if (isServicesCategory) {
                    (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
                }
            }
            (0, transactionClientLib_1.loadCustomerFederalTaxRegistration)(context.currentRecord);
            (0, transactionClientLib_1.loadSubsidiaryFederalTaxRegistration)(context.currentRecord);
            var isInstallmentsOverriddenByBRL = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl });
            if (isInstallmentsOverriddenByBRL) {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionFields.OverrideInstallments,
                    value: false,
                    ignoreFieldChange: true
                });
            }
            (0, exports.setupBillablesFields)(transaction_1.TransactionSublists.BillableItem, context);
            (0, exports.setupBillablesFields)(transaction_1.TransactionSublists.BillableExpense, context);
            (0, exports.setupBillablesFields)(transaction_1.TransactionSublists.BillableTime, context);
            (0, carrierShippingFormClientLib_1.disableFilledInVendorCarrierInformation)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        // TODO: Maybe a more performing way would be create a switch case based on context.fieldId, but depending on field quantity it would exceed max complexity
        subsidiaryEntityFieldChanged(context);
        eDocumentCategoryFieldChanged(context);
        transactionNatureFieldChanged(context);
        seriesFieldChanged(context);
        // TODO: Check if there is a way to improve this. This is a fix in order to reapply the tax authority sending preferences after EI setting template and sending method as blank
        eiPackagedFieldChanged(context);
        (0, federalTaxRegClientUtilsLib_1.federalTaxRegistrationFieldChanged)(context);
        installmentsFieldChanged(context);
        paymentMethodFieldChanged(context);
        (0, transactionClientLib_1.referencedElectronicInvoiceFieldChanged)(context);
        (0, transactionClientLib_1.additionalInformationPresetFieldChanged)(context);
        installmentAmountFieldChanged(context);
        cfopCodeForResaleFieldChanged(context, transaction_1.TransactionSublists.BillableItem);
        cfopCodeForResaleFieldChanged(context, transaction_1.TransactionSublists.BillableExpense);
        cfopCodeForResaleFieldChanged(context, transaction_1.TransactionSublists.BillableTime);
        applyBillableFieldChanged(context, transaction_1.TransactionSublists.BillableItem);
        applyBillableFieldChanged(context, transaction_1.TransactionSublists.BillableExpense);
        applyBillableFieldChanged(context, transaction_1.TransactionSublists.BillableTime);
        termsFieldChanged(context);
        (0, carrierShippingFormClientLib_1.shippingVendorFieldChanged)(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
        bankAccountDetailsFieldChanged(context);
        bankingInformationFieldChanged(context);
    }
    exports.fieldChanged = fieldChanged;
    function validateField(context) {
        if (context.sublistId === installment_1.InstallmentRecordType && context.fieldId === installment_1.InstallmentFields.PaymentMethod) {
            var isValidPayment = (0, transactionClientLib_1.validatePaymentMethod)(context, paymentFileStatusExternalIdMapping);
            if (!isValidPayment) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_CANNOT_BE_CHANGED_ERROR_MSG));
                return false;
            }
            return validatePaymentMethodForIntegration(context);
        }
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function saveRecord(context) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!(0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, transaction_1.InvoiceRecordType))
            return false;
        var isInstallmentsOverriddenByBRL = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl });
        if (isInstallmentsOverriddenByBRL) {
            context.currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.OverrideInstallments,
                value: true,
                ignoreFieldChange: true
            });
        }
        if (!(0, transactionClientLib_1.isAllInstallmentsPaymentMethodsSelected)(context.currentRecord)) {
            (0, transactionClientLib_1.showAllPaymentMethodsMustBeSelectedMessage)();
            return false;
        }
        if (hasInvalidPaymentMethod(context.currentRecord)) {
            return false;
        }
        if (!(0, transactionClientLib_1.validateReferencedElectronicInvoice)(context.currentRecord, true)) {
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    function validateLine(context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        (0, transactionClientLib_1.setOriginCode)(context.currentRecord);
        return true;
    }
    exports.validateLine = validateLine;
    var isService = function (currentRecord) {
        var eDocumentCategoryId = currentRecord.getValue({
            fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
        });
        if (!eDocumentCategoryId)
            return false;
        eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
        var selectedEDocumentCategory = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId));
        return (selectedEDocumentCategory === null || selectedEDocumentCategory === void 0 ? void 0 : selectedEDocumentCategory.externalId) == eDocumentCategory_1.EDocumentCategoryExternalId.Services;
    };
    exports.isService = isService;
    var setTransactionNature = function (context) {
        var tranNatureCustPage = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.TransactionNature);
        context.currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.TransactionNature,
            value: tranNatureCustPage,
            ignoreFieldChange: true
        });
    };
    exports.setTransactionNature = setTransactionNature;
    var getTaxAuthoritySeriesData = function (isServicesCategory, context, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var subsidiaryId = context.currentRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        (0, transactionClientLib_1.resetSeriesList)(context, isServicesCategory);
        if (subsidiaryId) {
            var series = (0, taxAuthorityClientLib_1.getTaxAuthoritySeries)(subsidiaryId, isServicesCategory);
            (0, transactionClientLib_1.populateSeriesList)(series, context, isServicesCategory, isCopy);
            (0, exports.setServiceFieldsVisibility)(isServicesCategory, context);
            (0, exports.setGoodsFieldsVisibility)(isServicesCategory, context);
            if (isServicesCategory) {
                (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
            }
        }
    };
    exports.getTaxAuthoritySeriesData = getTaxAuthoritySeriesData;
    var setServiceFieldsVisibility = function (isServicesCategory, context) {
        var isDisabled = !isServicesCategory;
        var fieldIds = [transaction_1.TransactionCustpageFields.RpsSeries, transaction_1.TransactionFields.RpsSeries];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, isDisabled, context.currentRecord);
        var statusId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        var statusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        if (isDisabled || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected) {
            (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.RpsNumber], isDisabled, context.currentRecord);
        }
    };
    exports.setServiceFieldsVisibility = setServiceFieldsVisibility;
    var setGoodsFieldsVisibility = function (isServicesCategory, context) {
        var isDisabled = isServicesCategory;
        var fieldIds = [
            transaction_1.TransactionFields.CertifiedDocumentSeries,
            transaction_1.TransactionFields.ReferencedElectronicInvoice,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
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
        if (isDisabled) {
            (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionFields.ReferencedElectronicInvoice]);
        }
    };
    exports.setGoodsFieldsVisibility = setGoodsFieldsVisibility;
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
                        (0, transactionClientLib_1.postGnreRequest)(context.transactionId, context.subsidiaryId, transaction_1.InvoiceRecordType, resolve, reject);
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
    var cancelInvoice = function (transactionId) {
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
                        sourceTransactionType: transaction_1.TransactionTypes.Invoice,
                        sourceTransactionId: transactionId,
                        targetRecordType: eDocumentCancellation_1.EDocumentCancellationCustomTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    window.location.href = response.body;
                    isProcessingCancellation = false;
                    // Resolves cancelInvoice promise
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
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.cancelInvoice = cancelInvoice;
    var createGoodsReturn = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingGoodsReturn) {
                isProcessingGoodsReturn = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_TRANSFORM_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_TRANSFORM_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_invoice_transform",
                    deploymentId: "customdeploy_brl_ss_invoice_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionId: transactionId,
                        targetRecordType: goodsReturn_1.GoodsReturnCustomTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    window.location.href = response.body;
                    isProcessingGoodsReturn = false;
                    // Resolves createGoodsReturn promise
                    resolve();
                })
                    .catch(function onRejected(reason) {
                    reason = (0, transactionClientLib_1.decodeSuiteScriptErrorMessage)(reason);
                    isProcessingGoodsReturn = false;
                    var errorMessage = getGoodsReturnErrorMessage(reason);
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: errorMessage.title,
                        message: errorMessage.message,
                        duration: 10000
                    });
                    log.error("Error occurred on Goods Return transform", reason);
                    // Rejects createGoodsReturn promise
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.createGoodsReturn = createGoodsReturn;
    function getGoodsReturnErrorMessage(reason) {
        var msg;
        var title;
        if (reason.name === constants_1.Constants.RETURN_GOODS_ACCOUNT_NOT_FOUND) {
            var errorBody = JSON.parse(reason.message);
            title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.RETURN_GOODS_ACCOUNT_NOT_FOUND_TITLE);
            msg = errorBody.message;
        }
        else {
            title = (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_TRANSFORM_ERROR_BANNER_TITLE);
            msg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_TRANSFORM_ERROR_BANNER_MSG);
        }
        return {
            title: title,
            message: msg
        };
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
    var setupBillablesFields = function (sublistId, context) {
        var _a;
        if (context.mode === "edit") {
            var lineCount = (_a = context.currentRecord.getLineCount({ sublistId: sublistId })) !== null && _a !== void 0 ? _a : 0;
            for (var line = 0; line < lineCount; line++) {
                var applyValue = context.currentRecord.getSublistValue({
                    sublistId: sublistId,
                    fieldId: transaction_1.TransactionBillablesFields.Apply,
                    line: line
                });
                var cfopCodeResaleValue = context.currentRecord.getSublistValue({
                    sublistId: sublistId,
                    fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId),
                    line: line
                });
                if (applyValue && !cfopCodeResaleValue) {
                    (0, transactionClientLib_1.setDefaultCfopForResaleInCurrentBillables)(sublistId, context.currentRecord, line);
                }
            }
        }
    };
    exports.setupBillablesFields = setupBillablesFields;
    function subsidiaryEntityFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, transactionClientLib_1.setNullCfopWhenEntityChanged)(context.currentRecord);
            (0, transactionLib_1.setEDocumentCategoryBySubsidiary)(context.currentRecord);
            if (context.fieldId === transaction_1.TransactionFields.Entity) {
                (0, transactionClientLib_1.loadCustomerFederalTaxRegistration)(context.currentRecord);
            }
            if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
                (0, transactionClientLib_1.loadSubsidiaryFederalTaxRegistration)(context.currentRecord);
            }
            (0, transactionClientLib_1.resetFieldsIfEmptySubsidiaryEntity)(context.currentRecord);
        }
    }
    function eDocumentCategoryFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.EDocumentCategory) {
            var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures);
            if (eDocumentCategoryId) {
                var isServicesCategory = (0, exports.isService)(context.currentRecord);
                (0, exports.getTaxAuthoritySeriesData)(isServicesCategory, context);
                var eDocumentCategory = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId));
                (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory.externalId, context, taxAuthority_1.OperationTypeEnum["Send E-Document"]);
                if (isServicesCategory) {
                    (0, carrierShippingFormClientLib_1.clearShippingFields)(context.currentRecord);
                }
            }
        }
    }
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
            (0, transactionClientLib_1.setDefaultAdditionalInformation)(context.currentRecord, transactionNatures);
            if (context.currentRecord.getLineCount(transaction_1.TransactionSublists.Item) > 0) {
                (0, transactionClientLib_1.setDefaultItemCfops)(context.currentRecord);
            }
        }
    }
    function seriesFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.RpsSeries) {
            (0, transactionClientLib_1.setRpsSeries)(context);
        }
        if (context.fieldId === transaction_1.TransactionCustpageFields.CertifiedDocumentSeries) {
            (0, transactionClientLib_1.setCertEDocSeries)(context);
        }
    }
    function eiPackagedFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionEIFields.Package) {
            var eDocumentCategoryId = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
            if (eDocumentCategoryId) {
                var eDocumentCategory = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId));
                (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory.externalId, context, taxAuthority_1.OperationTypeEnum["Send E-Document"]);
            }
        }
    }
    function installmentsFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.OverrideInstallments) {
            var isInstallmentsOverriddenByUser = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallments });
            if (isInstallmentsOverriddenByUser) {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl,
                    value: false,
                    ignoreFieldChange: true
                });
            }
        }
        if (context.sublistId === installment_1.InstallmentRecordType && context.line === 0 && context.fieldId === installment_1.InstallmentFields.PaymentMethod) {
            (0, transactionClientLib_1.setEmptyInstallmentPaymentMethodsWithValue)(context.currentRecord);
        }
    }
    function paymentMethodFieldChanged(context) {
        if (context.sublistId === installment_1.InstallmentRecordType && context.fieldId === installment_1.InstallmentFields.PaymentMethod) {
            (0, transactionClientLib_1.setPaymentFileStatus)(context.currentRecord, transaction_1.TransactionTypes.Invoice);
        }
    }
    function installmentAmountFieldChanged(context) {
        var _a;
        if (context.sublistId === installment_1.InstallmentsSublistId && context.fieldId === installment_1.InstallmentFields.Amount) {
            var isInstallmentsOverriddenByUser = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallments });
            if (!isInstallmentsOverriddenByUser) {
                var currentLine = context.currentRecord.getCurrentSublistIndex({ sublistId: installment_1.InstallmentsSublistId });
                if ((0, transactionClientLib_1.shouldOverrideInstallments)(context.currentRecord)) {
                    overriddenInstallments = (0, installmentsLib_1.overrideInstallments)(context.currentRecord, false);
                    showOverriddenInstallmentsMessage();
                }
                if (overriddenInstallments.installments && overriddenInstallments.installments.length > 0) {
                    if (((_a = overriddenInstallments.installments[currentLine]) === null || _a === void 0 ? void 0 : _a.amount) > 0) {
                        context.currentRecord.setCurrentSublistValue({
                            sublistId: installment_1.InstallmentsSublistId,
                            fieldId: installment_1.InstallmentFields.Amount,
                            value: overriddenInstallments.installments[currentLine].amount,
                            ignoreFieldChange: true
                        });
                    }
                    context.currentRecord.setValue({
                        fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl,
                        value: true,
                        ignoreFieldChange: true
                    });
                }
            }
            (0, transactionClientLib_1.setDefaultPaymentMethods)(context.currentRecord);
        }
    }
    function cfopCodeForResaleFieldChanged(context, sublistId) {
        if (context.sublistId === sublistId && context.fieldId === (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId)) {
            var applyValue = context.currentRecord.getCurrentSublistValue({
                sublistId: sublistId,
                fieldId: transaction_1.TransactionBillablesFields.Apply
            });
            var cfopCodeResaleValue = context.currentRecord.getCurrentSublistValue({
                sublistId: sublistId,
                fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId)
            });
            if (applyValue) {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: sublistId,
                    fieldId: transaction_1.TransactionItemFields.CFOP,
                    value: cfopCodeResaleValue
                });
            }
        }
    }
    function applyBillableFieldChanged(context, sublistId) {
        if (context.sublistId === sublistId && context.fieldId === transaction_1.TransactionBillablesFields.Apply) {
            var sublistIndex = context.currentRecord.getCurrentSublistIndex({ sublistId: sublistId });
            var applyValue = context.currentRecord.getCurrentSublistValue({
                sublistId: sublistId,
                fieldId: transaction_1.TransactionBillablesFields.Apply
            });
            var cfopCodeResaleField = context.currentRecord.getSublistField({
                sublistId: sublistId,
                fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId),
                line: sublistIndex
            });
            var cfopCodeResaleValue = context.currentRecord.getCurrentSublistValue({
                sublistId: sublistId,
                fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId)
            });
            if (applyValue && cfopCodeResaleField && !cfopCodeResaleValue) {
                (0, transactionClientLib_1.setDefaultCfopForResaleInCurrentBillables)(sublistId, context.currentRecord, sublistIndex);
            }
        }
    }
    function showOverriddenInstallmentsMessage() {
        if (overriddenInstallments === null || overriddenInstallments === void 0 ? void 0 : overriddenInstallments.message) {
            alert(overriddenInstallments.message);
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
    function termsFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Terms) {
            var termId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
            (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.BankingInformation], false, context.currentRecord);
            if ((0, transactionLib_1.isThereInstallment)(termId)) {
                transaction_1.InvoiceCnab400and750Fields.forEach(function (fieldName) {
                    context.currentRecord.getField({ fieldId: fieldName }).isDisabled = true;
                    context.currentRecord.setValue({ fieldId: fieldName, value: "", ignoreFieldChange: true });
                });
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionCnabPaymentFields.Fine, transaction_1.TransactionCnabPaymentFields.DailyInterest]);
                handleBisPaymentMethod(context, true);
            }
            else {
                transaction_1.InvoiceCnab400and750Fields.forEach(function (fieldName) {
                    context.currentRecord.getField({ fieldId: fieldName }).isDisabled = false;
                    if (fieldName === transaction_1.TransactionCnabPaymentFields.PaymentFileStatus) {
                        var paymentFileStatusValue = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration);
                        context.currentRecord.setValue({ fieldId: fieldName, value: paymentFileStatusValue.id });
                    }
                });
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionFields.BankingInformation], true);
                (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.BankingInformation], true, context.currentRecord);
                setFineAndDailyInterestFields(context.currentRecord);
                handleBisPaymentMethod(context, false);
            }
        }
    }
    function setFineAndDailyInterestFields(currentRecord) {
        var termData = (0, termEntity_1.getTermData)(currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms }));
        if (termData) {
            currentRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.Fine, value: termData.fine || "" });
            currentRecord.setValue({
                fieldId: transaction_1.TransactionCnabPaymentFields.DailyInterest,
                value: termData.dailyInterest || ""
            });
        }
        else {
            (0, fieldUtilsLib_1.setFieldsBlank)(currentRecord, [transaction_1.TransactionCnabPaymentFields.Fine, transaction_1.TransactionCnabPaymentFields.DailyInterest]);
        }
    }
    function bankAccountDetailsFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.BisBankAccount &&
            suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            var termsId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
            var termsHasInstallments = (0, transactionLib_1.isThereInstallment)(termsId);
            var fieldsToClear = tslib_1.__spreadArray(tslib_1.__spreadArray([], transaction_1.InvoiceCnab400and750Fields.filter(function (field) { return field !== transaction_1.TransactionCnabPaymentFields.PaymentFileStatus; }), true), [
                transaction_1.TransactionFields.BankingInformation
            ], false);
            (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, fieldsToClear, true);
            (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.BankingInformation], !termsHasInstallments, context.currentRecord);
        }
    }
    function bankingInformationFieldChanged(context) {
        if ((context.fieldId === transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation || context.fieldId === transaction_1.TransactionFields.BankingInformation) &&
            suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionFields.BisBankAccount, transaction_1.TransactionFields.BisPaymentMethod], true);
        }
    }
    function handleBisPaymentMethod(context, hasInstallments) {
        if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            if (hasInstallments) {
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionFields.BisPaymentMethod], true);
            }
            (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.BisPaymentMethod], hasInstallments, context.currentRecord);
        }
    }
    exports.handleBisPaymentMethod = handleBisPaymentMethod;
    function validatePaymentMethodForIntegration(context) {
        var paymentMethodId = context.currentRecord.getCurrentSublistValue({
            fieldId: installment_1.InstallmentFields.PaymentMethod,
            sublistId: installment_1.InstallmentRecordType
        });
        if (!paymentMethodId) {
            return true;
        }
        var paymentMethodName = context.currentRecord.getCurrentSublistText({
            fieldId: installment_1.InstallmentFields.PaymentMethod,
            sublistId: installment_1.InstallmentRecordType
        });
        var isBisInstalled = suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID });
        if ((0, transactionClientLib_1.hasInvalidPaymentMethodForBIS)(context.currentRecord, isBisInstalled)) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_WITH_BIS, [paymentMethodName]));
            return false;
        }
        if ((0, transactionClientLib_1.hasInvalidPaymentMethodForCNAB)(context.currentRecord, isBisInstalled)) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_WITH_CNAB, [paymentMethodName]));
            return false;
        }
        return true;
    }
    function hasInvalidPaymentMethod(currentRecord) {
        var isBisInstalled = suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID });
        for (var i = 0; i < currentRecord.getLineCount({ sublistId: installment_1.InstallmentRecordType }); i++) {
            var paymentMethodId = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                line: i
            });
            if (paymentMethodId) {
                var paymentMethodName = currentRecord.getSublistText({
                    sublistId: installment_1.InstallmentRecordType,
                    fieldId: installment_1.InstallmentFields.PaymentMethod,
                    line: i
                });
                if ((0, transactionClientLib_1.hasInvalidPaymentMethodForBIS)(currentRecord, isBisInstalled, i)) {
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_SAVE_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_WITH_BIS_SAVE_ERROR_MSG, [paymentMethodName]),
                        type: message.Type.ERROR,
                        duration: 10000
                    });
                    return true;
                }
                if ((0, transactionClientLib_1.hasInvalidPaymentMethodForCNAB)(currentRecord, isBisInstalled, i)) {
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_SAVE_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PAYMENT_METHOD_NOT_SUPPORTED_WITH_CNAB_SAVE_ERROR_MSG, [paymentMethodName]),
                        type: message.Type.ERROR,
                        duration: 10000
                    });
                    return true;
                }
            }
        }
        return false;
    }
});
