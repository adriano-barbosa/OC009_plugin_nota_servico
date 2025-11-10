/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "../../lib/fieldUtilsLib", "../../lib/arrayLib", "../../lib/validationLib", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../lib/transactionClientLib", "../../translator/translator", "../../const/translationKeys", "../../entity/transactionNatureEntity", "../../lib/accessKeyLib", "../../lib/installmentsLib", "../../lib/barcodeNumberLib", "../../entity/paymentMethodEntity", "../../entity/vendorPaymentPreferencesEntity", "../../lib/transactionLib", "../../entity/paymentFileStatusEntity", "../../enum/shippingServiceEnum", "../../enum/shippingNatureIndicationEnum", "./BannerHandler", "../../types/cnabDeliveryFile", "../../types/eDocumentCategory", "../../types/installment", "../../types/paymentMethod", "../../types/transactionNature", "../../types/vendorBill"], function (require, exports, message, fieldUtilsLib_1, arrayLib_1, validationLib_1, transaction_1, eDocumentCategoryEntity_1, transactionClientLib_1, translator_1, translationKeys_1, transactionNatureEntity_1, accessKeyLib_1, installmentsLib_1, barcodeNumberLib_1, paymentMethodEntity_1, vendorPaymentPreferencesEntity_1, transactionLib_1, paymentFileStatusEntity_1, shippingServiceEnum_1, shippingNatureIndicationEnum_1, BannerHandler_1, cnabDeliveryFile_1, eDocumentCategory_1, installment_1, paymentMethod_1, transactionNature_1, vendorBill_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleShippingFields = exports.setDefaultTransactionNature = exports.eDocumentCategoryFieldChanged = exports.evaluateBarcodeNumberIfNeeded = exports.getSelectedEDocumentCategory = exports.isBillOfLading = exports.isGoods = exports.isService = exports.getMandatoryFields = exports.handleAccessKey = exports.validateAccessKey = exports.validateMandatoryFields = exports.setupEDocumentFields = exports.showErrorMessage = exports.isAccessKeyLengthValid = exports.setServiceAndGoodsFieldsVisibility = exports.setGoodsFieldsVisibility = exports.setServiceFieldsVisibility = exports.lineInit = exports.saveRecord = exports.validateField = exports.validateLine = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var eDocumentCategories = [];
    var overriddenInstallments = {
        installments: [],
        message: null
    };
    var arrInstallmentsSubsidiaryBankingInformation = [];
    var arrInstallmentsVendorPaymentPreferences = [];
    function pageInit(context) {
        if (context.mode !== "view") {
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories, true, true);
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures, true);
            var eDocumentCategoryId = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
            });
            if (eDocumentCategoryId && ((0, exports.isService)(context.currentRecord) || (0, exports.isGoods)(context.currentRecord))) {
                (0, exports.setupEDocumentFields)(context.currentRecord);
            }
            else {
                (0, exports.setServiceAndGoodsFieldsVisibility)(context.currentRecord);
            }
            (0, exports.handleShippingFields)(eDocumentCategoryId, context.currentRecord);
            var isInstallmentsOverriddenByBRL = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl });
            if (isInstallmentsOverriddenByBRL) {
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionFields.OverrideInstallments,
                    value: false,
                    ignoreFieldChange: true
                });
            }
            loadFilteredFieldValuesInInstallments(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        subsidiaryEntityFieldChanged(context);
        (0, exports.eDocumentCategoryFieldChanged)(context);
        accessKeyFieldChanged(context);
        transactionNatureFieldChanged(context);
        installmentsFieldChanged(context);
        paymentMethodFieldChanged(context);
        installmentAmountFieldChanged(context);
        installmentSubsidiaryBankingInformationFieldChanged(context);
        installmentVendorPaymentPreferencesFieldChanged(context);
        termsFieldChanged(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
        (0, transactionClientLib_1.locationFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    var validateLine = function (context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        if (context.sublistId === installment_1.InstallmentsSublistId) {
            var evaluateBarcode = (0, exports.evaluateBarcodeNumberIfNeeded)(context.currentRecord);
            if (!evaluateBarcode.valid) {
                alert((0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey));
                return false;
            }
        }
        var isValidateItemOriginField = (0, transactionClientLib_1.validateLineItemOriginField)(context);
        if (!isValidateItemOriginField) {
            return false;
        }
        return true;
    };
    exports.validateLine = validateLine;
    function validateField(context) {
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    function saveRecord(context) {
        var isInstallmentsOverriddenByBRL = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl });
        if (isInstallmentsOverriddenByBRL) {
            context.currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.OverrideInstallments,
                value: true,
                ignoreFieldChange: true
            });
        }
        var termId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        var evaluateBarcode = (0, transactionClientLib_1.evaluateBarCodeNumber)(context.currentRecord);
        if (!(0, transactionLib_1.isThereInstallment)(termId) && !evaluateBarcode.valid) {
            alert((0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey));
            return false;
        }
        return (0, exports.validateMandatoryFields)(context.currentRecord);
    }
    exports.saveRecord = saveRecord;
    function lineInit(context) {
        if (context.sublistId === installment_1.InstallmentsSublistId) {
            setInstallmentSubsidiary(context.currentRecord);
            setInstallmentVendor(context.currentRecord);
        }
    }
    exports.lineInit = lineInit;
    var setServiceFieldsVisibility = function (isServicesCategory, currentRecord) {
        var fieldIds = [vendorBill_1.VendorBillCustpageFields.RpsDate, vendorBill_1.VendorBillCustpageFields.RpsSeries, vendorBill_1.VendorBillCustpageFields.RpsNumber];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, !isServicesCategory, currentRecord);
        (0, fieldUtilsLib_1.setFieldsMandatory)(fieldIds, isServicesCategory, currentRecord);
        if (!isServicesCategory) {
            (0, fieldUtilsLib_1.setFieldsBlank)(currentRecord, fieldIds);
        }
    };
    exports.setServiceFieldsVisibility = setServiceFieldsVisibility;
    var setGoodsFieldsVisibility = function (isServicesCategory, currentRecord) {
        var fieldIds = [
            vendorBill_1.VendorBillCustpageFields.AccessKey,
            vendorBill_1.VendorBillCustpageFields.EDocumentModel,
            vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries,
            vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber,
            vendorBill_1.VendorBillCustpageFields.CertificationDate
        ];
        (0, fieldUtilsLib_1.setFieldsMandatory)(fieldIds, !isServicesCategory, currentRecord);
    };
    exports.setGoodsFieldsVisibility = setGoodsFieldsVisibility;
    var setServiceAndGoodsFieldsVisibility = function (currentRecord) {
        var fieldIds = [
            vendorBill_1.VendorBillCustpageFields.RpsDate,
            vendorBill_1.VendorBillCustpageFields.RpsSeries,
            vendorBill_1.VendorBillCustpageFields.RpsNumber,
            vendorBill_1.VendorBillCustpageFields.AccessKey,
            vendorBill_1.VendorBillCustpageFields.EDocumentModel,
            vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries,
            vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber,
            vendorBill_1.VendorBillCustpageFields.CertificationDate
        ];
        (0, fieldUtilsLib_1.setFieldsMandatory)(fieldIds, false, currentRecord);
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, false, currentRecord);
    };
    exports.setServiceAndGoodsFieldsVisibility = setServiceAndGoodsFieldsVisibility;
    var isAccessKeyLengthValid = function (accessKey) {
        return !(accessKey && accessKey.length !== accessKeyLib_1.ACCESS_KEY_LENGTH);
    };
    exports.isAccessKeyLengthValid = isAccessKeyLengthValid;
    var showErrorMessage = function (text, title) {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            message: text,
            title: title,
            type: message.Type.ERROR,
            duration: 10000
        });
    };
    exports.showErrorMessage = showErrorMessage;
    var setupEDocumentFields = function (currentRecord) {
        var isServicesCategory = (0, exports.isService)(currentRecord);
        (0, exports.setServiceFieldsVisibility)(isServicesCategory, currentRecord);
        (0, exports.setGoodsFieldsVisibility)(isServicesCategory, currentRecord);
    };
    exports.setupEDocumentFields = setupEDocumentFields;
    var validateMandatoryFields = function (currentRecord) {
        var mandatoryFields = (0, exports.getMandatoryFields)(currentRecord);
        var unfilledFields = [];
        for (var _i = 0, mandatoryFields_1 = mandatoryFields; _i < mandatoryFields_1.length; _i++) {
            var fieldId = mandatoryFields_1[_i];
            if (!currentRecord.getValue(fieldId)) {
                var field = currentRecord.getField({ fieldId: fieldId });
                unfilledFields.push(field.label);
            }
        }
        if (unfilledFields.length > 0) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_MANDATORY_FIELDS_ERROR_MSG, [unfilledFields.join(", ")]));
            return false;
        }
        if (!(0, transactionClientLib_1.isAllInstallmentsPaymentMethodsSelected)(currentRecord)) {
            (0, transactionClientLib_1.showAllPaymentMethodsMustBeSelectedMessage)();
            return false;
        }
        if ((0, transactionClientLib_1.hasEmptyBarcodeOnPaymentMethodWithBankSlip)(currentRecord)) {
            (0, transactionClientLib_1.showAllBarcodesMustBeFilledMessage)();
            return false;
        }
        if (!(0, exports.isService)(currentRecord) && currentRecord.getValue(vendorBill_1.VendorBillCustpageFields.AccessKey)) {
            return (0, exports.validateAccessKey)(currentRecord);
        }
        return true;
    };
    exports.validateMandatoryFields = validateMandatoryFields;
    var validateAccessKey = function (currentRecord) {
        var accessKey = currentRecord.getValue(vendorBill_1.VendorBillCustpageFields.AccessKey);
        if (!(0, exports.isAccessKeyLengthValid)(accessKey)) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_LENGTH_ERROR_MSG));
            return false;
        }
        if (!(0, validationLib_1.checkValueIsDigitsOnly)(accessKey)) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_DIGITS_ERROR_MSG));
            return false;
        }
        return true;
    };
    exports.validateAccessKey = validateAccessKey;
    var handleAccessKey = function (currentRecord) {
        var accessKey = currentRecord.getValue(vendorBill_1.VendorBillCustpageFields.AccessKey);
        if (accessKey) {
            if (!(0, exports.isAccessKeyLengthValid)(accessKey)) {
                (0, exports.showErrorMessage)((0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_LENGTH_ERROR_MSG), (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_LENGTH_ERROR_TITLE));
                return;
            }
            if (!(0, validationLib_1.checkValueIsDigitsOnly)(accessKey)) {
                (0, exports.showErrorMessage)((0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_DIGITS_ERROR_MSG), (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_DIGITS_ERROR_TITLE));
                return;
            }
            setAccessKeyValues(currentRecord, accessKey);
        }
    };
    exports.handleAccessKey = handleAccessKey;
    var getMandatoryFields = function (currentRecord) {
        var mandatoryFields = [];
        var eDocumentCategoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        if (!eDocumentCategoryId) {
            return mandatoryFields;
        }
        if ((0, exports.isService)(currentRecord)) {
            return mandatoryFields.concat([vendorBill_1.VendorBillCustpageFields.RpsDate, vendorBill_1.VendorBillCustpageFields.RpsNumber, vendorBill_1.VendorBillCustpageFields.RpsSeries]);
        }
        if ((0, exports.isGoods)(currentRecord)) {
            return mandatoryFields.concat([
                vendorBill_1.VendorBillCustpageFields.AccessKey,
                vendorBill_1.VendorBillCustpageFields.EDocumentModel,
                vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber,
                vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries,
                vendorBill_1.VendorBillCustpageFields.CertificationDate
            ]);
        }
        return mandatoryFields;
    };
    exports.getMandatoryFields = getMandatoryFields;
    var isService = function (currentRecord) {
        var selectedEDocumentCategory = (0, exports.getSelectedEDocumentCategory)(currentRecord);
        return selectedEDocumentCategory == eDocumentCategory_1.EDocumentCategoryExternalId.Services;
    };
    exports.isService = isService;
    var isGoods = function (currentRecord) {
        var selectedEDocumentCategory = (0, exports.getSelectedEDocumentCategory)(currentRecord);
        return selectedEDocumentCategory == eDocumentCategory_1.EDocumentCategoryExternalId.Goods;
    };
    exports.isGoods = isGoods;
    var isBillOfLading = function (currentRecord) {
        var selectedEDocumentCategory = (0, exports.getSelectedEDocumentCategory)(currentRecord);
        return selectedEDocumentCategory == eDocumentCategory_1.EDocumentCategoryExternalId.BillOfLading;
    };
    exports.isBillOfLading = isBillOfLading;
    var getSelectedEDocumentCategory = function (currentRecord) {
        var _a;
        var eDocumentCategoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        if (!eDocumentCategoryId)
            return null;
        return (_a = (0, arrayLib_1.findObjectByKey)(eDocumentCategories, "id", Number.parseInt(eDocumentCategoryId))) === null || _a === void 0 ? void 0 : _a.externalId;
    };
    exports.getSelectedEDocumentCategory = getSelectedEDocumentCategory;
    var evaluateBarcodeNumberIfNeeded = function (currentRecord) {
        var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(getPaymentMethodValue(currentRecord));
        if ((0, transactionClientLib_1.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.BankSlip, currentPaymentMethod) ||
            (0, transactionClientLib_1.isPaymentMethodGivenType)(paymentMethod_1.BisPaymentMethods.BankSlip, currentPaymentMethod)) {
            return (0, barcodeNumberLib_1.isBarcodeNumberValid)(getBarcodeNumberValue(currentRecord), true);
        }
        if ((0, transactionClientLib_1.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode, currentPaymentMethod)) {
            return (0, barcodeNumberLib_1.isBarcodeValidForTaxOrUtilityBill)(getBarcodeNumberValue(currentRecord), true);
        }
        return {
            valid: true
        };
    };
    exports.evaluateBarcodeNumberIfNeeded = evaluateBarcodeNumberIfNeeded;
    function setAccessKeyValues(currentRecord, accessKey) {
        var accessKeyData = (0, accessKeyLib_1.parseAccessKey)(accessKey);
        if (accessKeyData) {
            currentRecord.setValue({
                fieldId: vendorBill_1.VendorBillCustpageFields.EDocumentModel,
                value: accessKeyData.model
            });
            currentRecord.setValue({
                fieldId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries,
                value: accessKeyData.series
            });
            currentRecord.setValue({
                fieldId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber,
                value: accessKeyData.documentNumber
            });
        }
    }
    function subsidiaryEntityFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, transactionClientLib_1.setNullCfopWhenEntityChanged)(context.currentRecord);
        }
        if (context.fieldId === transaction_1.TransactionFields.Entity) {
            loadFilteredFieldValuesInInstallments(context.currentRecord);
        }
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
            var lineCount = context.currentRecord.getLineCount({ sublistId: installment_1.InstallmentsSublistId });
            var transactionSubsidiary = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionFields.Subsidiary
            });
            arrInstallmentsSubsidiaryBankingInformation = [];
            for (var i = 0; i < lineCount; i++) {
                context.currentRecord.selectLine({ sublistId: installment_1.InstallmentsSublistId, line: i });
                context.currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentsSublistId,
                    fieldId: installment_1.InstallmentFields.SubsidiaryBankingInformation,
                    value: null,
                    forceSyncSourcing: true,
                    ignoreFieldChange: true
                });
                context.currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentsSublistId,
                    fieldId: installment_1.InstallmentFields.Subsidiary,
                    value: transactionSubsidiary,
                    forceSyncSourcing: true
                });
                context.currentRecord.commitLine({ sublistId: installment_1.InstallmentsSublistId });
            }
        }
    }
    var eDocumentCategoryFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.EDocumentCategory) {
            var eDocumentCategoryId = context.currentRecord.getValue({
                fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory
            });
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures);
            if (eDocumentCategoryId && ((0, exports.isService)(context.currentRecord) || (0, exports.isGoods)(context.currentRecord))) {
                (0, exports.setupEDocumentFields)(context.currentRecord);
            }
            else {
                (0, exports.setServiceAndGoodsFieldsVisibility)(context.currentRecord);
            }
            (0, exports.handleShippingFields)(eDocumentCategoryId, context.currentRecord);
            (0, exports.setDefaultTransactionNature)(context.currentRecord);
        }
    };
    exports.eDocumentCategoryFieldChanged = eDocumentCategoryFieldChanged;
    var setDefaultTransactionNature = function (currentRecord) {
        var categoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        if ((0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(categoryId)) {
            var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFicalDeCompra);
            if (defaultTransactionNature === null || defaultTransactionNature === void 0 ? void 0 : defaultTransactionNature.isActive) {
                currentRecord.setValue({
                    fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                    value: defaultTransactionNature.id
                });
            }
        }
    };
    exports.setDefaultTransactionNature = setDefaultTransactionNature;
    var handleShippingFields = function (eDocumentCategoryId, currentRecord) {
        var disableShippingFields = !eDocumentCategoryId || !(0, exports.isBillOfLading)(currentRecord);
        var fieldIds = [transaction_1.TransactionCarrierInformationFields.ShippingServiceType, transaction_1.TransactionFields.ShippingNatureIndication];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldIds, disableShippingFields, currentRecord);
        if (disableShippingFields) {
            currentRecord.setValue({
                fieldId: transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
                value: (0, shippingServiceEnum_1.getShippingServiceTypeIdByScriptId)(shippingServiceEnum_1.ShippingServiceTypeEnum.SemOcorrenciaTransporte),
                ignoreFieldChange: true
            });
            currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.ShippingNatureIndication,
                value: (0, shippingNatureIndicationEnum_1.getNatureIndicationIdByScriptId)(shippingNatureIndicationEnum_1.ShippingNatureIndicationEnum.Others),
                ignoreFieldChange: true
            });
        }
    };
    exports.handleShippingFields = handleShippingFields;
    function accessKeyFieldChanged(context) {
        if (context.fieldId === vendorBill_1.VendorBillCustpageFields.AccessKey) {
            if (!(0, exports.isService)(context.currentRecord)) {
                (0, exports.handleAccessKey)(context.currentRecord);
            }
        }
    }
    function transactionNatureFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
            if (context.currentRecord.getLineCount(transaction_1.TransactionItemFields.Item) > 0) {
                (0, transactionClientLib_1.setDefaultItemCfops)(context.currentRecord);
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
    }
    function paymentMethodFieldChanged(context) {
        if (context.sublistId === installment_1.InstallmentRecordType && context.fieldId === installment_1.InstallmentFields.PaymentMethod) {
            if (context.line === 0) {
                (0, transactionClientLib_1.setEmptyInstallmentPaymentMethodsWithValue)(context.currentRecord);
            }
            if (getBarcodeNumberValue(context.currentRecord) !== "") {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentRecordType,
                    fieldId: installment_1.InstallmentFields.BarcodeNumber,
                    value: ""
                });
            }
            (0, transactionClientLib_1.setPaymentFileStatus)(context.currentRecord, transaction_1.TransactionTypes.VendorBill);
        }
    }
    function getPaymentMethodValue(currentRecord) {
        return currentRecord.getCurrentSublistValue({
            sublistId: installment_1.InstallmentRecordType,
            fieldId: installment_1.InstallmentFields.PaymentMethod
        });
    }
    function getBarcodeNumberValue(currentRecord) {
        return currentRecord.getCurrentSublistValue({
            sublistId: installment_1.InstallmentRecordType,
            fieldId: installment_1.InstallmentFields.BarcodeNumber
        });
    }
    function setDefaultVendorPaymentPreferences(currentRecord) {
        var vendorId = currentRecord.getValue(transaction_1.TransactionFields.Entity);
        var vendorPaymentPreferences = (0, vendorPaymentPreferencesEntity_1.getDefaultVendorPaymentPreferencesByVendorId)(vendorId);
        if (vendorPaymentPreferences) {
            var currentPaymentPreferences = currentRecord.getCurrentSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.VendorPaymentPreferences
            });
            if (!currentPaymentPreferences) {
                currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentRecordType,
                    fieldId: installment_1.InstallmentFields.VendorPaymentPreferences,
                    value: vendorPaymentPreferences
                });
            }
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
            setDefaultVendorPaymentPreferences(context.currentRecord);
        }
    }
    function showOverriddenInstallmentsMessage() {
        if (overriddenInstallments === null || overriddenInstallments === void 0 ? void 0 : overriddenInstallments.message) {
            alert(overriddenInstallments.message);
        }
    }
    function loadFilteredFieldValuesInInstallments(currentRecord) {
        var installmentsCount = currentRecord.getLineCount({
            sublistId: installment_1.InstallmentsSublistId
        });
        arrInstallmentsSubsidiaryBankingInformation = [];
        arrInstallmentsVendorPaymentPreferences = [];
        for (var i = 0; i < installmentsCount; i++) {
            arrInstallmentsSubsidiaryBankingInformation[i] = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentsSublistId,
                fieldId: installment_1.InstallmentFields.SubsidiaryBankingInformation,
                line: i
            });
            arrInstallmentsVendorPaymentPreferences[i] = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentsSublistId,
                fieldId: installment_1.InstallmentFields.VendorPaymentPreferences,
                line: i
            });
        }
    }
    function installmentSubsidiaryBankingInformationFieldChanged(context) {
        if (context.sublistId === installment_1.InstallmentsSublistId && context.fieldId === installment_1.InstallmentFields.SubsidiaryBankingInformation) {
            var installmentSubsidiaryBankingInformationValue = context.currentRecord.getCurrentSublistValue({
                sublistId: installment_1.InstallmentsSublistId,
                fieldId: installment_1.InstallmentFields.SubsidiaryBankingInformation
            });
            var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(getPaymentMethodValue(context.currentRecord));
            // handles invonlutary fieldchange that erroneously clears the field
            if (installmentSubsidiaryBankingInformationValue) {
                arrInstallmentsSubsidiaryBankingInformation[context.line] = installmentSubsidiaryBankingInformationValue;
                // allows setting blank to subsidiary banking information when BIS payment method is selected
            }
            else if (arrInstallmentsSubsidiaryBankingInformation[context.line] && !(0, transactionClientLib_1.isBisPaymentMethod)(currentPaymentMethod)) {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentsSublistId,
                    fieldId: installment_1.InstallmentFields.SubsidiaryBankingInformation,
                    value: arrInstallmentsSubsidiaryBankingInformation[context.line],
                    ignoreFieldChange: true
                });
            }
        }
    }
    function installmentVendorPaymentPreferencesFieldChanged(context) {
        if (context.sublistId === installment_1.InstallmentsSublistId && context.fieldId === installment_1.InstallmentFields.VendorPaymentPreferences) {
            var installmentVendorPaymentPreferencesValue = context.currentRecord.getCurrentSublistValue({
                sublistId: installment_1.InstallmentsSublistId,
                fieldId: installment_1.InstallmentFields.VendorPaymentPreferences
            });
            if (installmentVendorPaymentPreferencesValue) {
                arrInstallmentsVendorPaymentPreferences[context.line] = installmentVendorPaymentPreferencesValue;
            }
            else if (arrInstallmentsVendorPaymentPreferences[context.line]) {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentsSublistId,
                    fieldId: installment_1.InstallmentFields.VendorPaymentPreferences,
                    value: arrInstallmentsVendorPaymentPreferences[context.line],
                    ignoreFieldChange: true
                });
            }
        }
    }
    function setInstallmentSubsidiary(currentRecord) {
        var transactionSubsidiary = currentRecord.getValue({
            fieldId: transaction_1.TransactionFields.Subsidiary
        });
        currentRecord.setCurrentSublistValue({
            sublistId: installment_1.InstallmentsSublistId,
            fieldId: installment_1.InstallmentFields.Subsidiary,
            value: transactionSubsidiary
        });
    }
    function setInstallmentVendor(currentRecord) {
        var transactionEntity = currentRecord.getValue({
            fieldId: transaction_1.TransactionFields.Entity
        });
        currentRecord.setCurrentSublistValue({
            sublistId: installment_1.InstallmentsSublistId,
            fieldId: installment_1.InstallmentFields.Vendor,
            value: transactionEntity
        });
    }
    function termsFieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionFields.Terms) {
            var termId = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
            if ((0, transactionLib_1.isThereInstallment)(termId)) {
                transaction_1.VendorBillCnab240Fields.forEach(function (fieldName) {
                    context.currentRecord.getField({ fieldId: fieldName }).isDisabled = true;
                    context.currentRecord.setValue({ fieldId: fieldName, value: "", ignoreFieldChange: true });
                });
            }
            else {
                transaction_1.VendorBillCnab240Fields.forEach(function (fieldName) {
                    context.currentRecord.getField({ fieldId: fieldName }).isDisabled = false;
                    if (fieldName === transaction_1.TransactionCnabPaymentFields.PaymentFileStatus) {
                        var paymentFileStatusValue = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration);
                        context.currentRecord.setValue({ fieldId: fieldName, value: paymentFileStatusValue.id });
                    }
                });
            }
        }
    }
});
