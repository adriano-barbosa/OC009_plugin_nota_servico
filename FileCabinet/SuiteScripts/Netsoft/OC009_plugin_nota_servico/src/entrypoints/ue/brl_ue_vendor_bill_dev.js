/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/format", "N/log", "N/suiteAppInfo", "N/runtime", "N/ui/serverWidget", "../../const/translationKeys", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../entity/vendorBillEntity", "../../entity/vendorPaymentPreferencesEntity", "../../lib/accessKeyLib", "../../lib/eDocumentFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionClientLib", "../../lib/transactionLib", "../../lib/transactionUserEventLib", "../../lib/validationLib", "../../runtime/runtime", "../../translator/translator", "../../types/installment", "../../types/vendorBill", "../../const/constants", "../../entity/paymentMethodEntity", "../../types/paymentMethod", "../../entity/cnabDeliveryFileEntity"], function (require, exports, format, log, suiteAppInfo, runtime_1, serverWidget, translationKeys_1, transaction_1, eDocumentCategoryEntity_1, vendorBillEntity_1, vendorPaymentPreferencesEntity_1, accessKeyLib_1, eDocumentFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionClientLib_1, transactionLib_1, transactionUserEventLib_1, validationLib_1, runtime_2, translator_1, installment_1, vendorBill_1, constants_1, paymentMethodEntity_1, paymentMethod_1, cnabDeliveryFileEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.copyBrlFieldsToBis = exports.handleBisSublistFields = exports.positionShippingFields = exports.clearFieldsWhenCopy = exports.clearEDocValues = exports.validateCnabPaymentBarCode = exports.disableCnabIfTermIsInInstallments = exports.setupInstallmentFields = exports.setDefaultVendorPaymentPreferences = exports.showInstallmentFields = exports.hideElectronicInvoicingFields = exports.isGoods = exports.isService = exports.getMandatoryFields = exports.validateMandatoryFields = exports.setRecordValues = exports.createCustpages = exports.handleAccessKey = exports.hideRpsCustpageFields = exports.hideRpsFields = exports.positionEDocumentCategoryField = exports.createEDocCertificationSubtab = exports.beforeSubmit = exports.afterSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var FIRST_HIDDEN_FIELD = "custpage_brl_rps_hidden_field";
    var SECOND_HIDDEN_FIELD = "custpage_brl_edoc_hidden_field";
    var SHIPPING_INFORMATION_HIDDEN_FIELD = "custpage_brl_ship_info_hidden_field";
    var SHIPPING_TAB = "custpage_brl_shipping_tab";
    var BILLING_TAB = "billingtab";
    // Stryker restore all
    function beforeLoad(context) {
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.hideElectronicInvoicingFields)(context.form);
            (0, exports.createEDocCertificationSubtab)(context);
            (0, exports.positionEDocumentCategoryField)(context);
            (0, exports.showInstallmentFields)(context.form);
            (0, transactionUserEventLib_1.positionCnabPaymentFieldsInOrder)(context);
            (0, exports.disableCnabIfTermIsInInstallments)(context);
            if (context.type === context.UserEventType.VIEW ||
                context.type === context.UserEventType.CREATE ||
                context.type === context.UserEventType.EDIT ||
                context.type === context.UserEventType.COPY) {
                (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context, false, true, true);
                (0, exports.createCustpages)(context);
                (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Terms, [transaction_1.TransactionFields.BankingInformation], true);
                (0, exports.positionShippingFields)(context.form);
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, exports.setupInstallmentFields)(context);
                (0, exports.hideRpsCustpageFields)(context);
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context);
            handleBisSublistFields(context.form);
        }
        if (context.type === context.UserEventType.COPY) {
            (0, transactionUserEventLib_1.setCnabPaymentFieldsDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function afterSubmit(context) {
        (0, transactionUserEventLib_1.setInventoryDetailOriginCode)(context);
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, transactionLib_1.calculateInstallmentsAndOverride)(context.newRecord, true);
            (0, transactionUserEventLib_1.setCsrfIrrfPjWithheldValues)(context.newRecord);
        }
    }
    exports.afterSubmit = afterSubmit;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setRecordValues)(context.newRecord);
        }
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        if (context.type !== context.UserEventType.DELETE) {
            (0, exports.handleAccessKey)(context);
            if (context.type !== context.UserEventType.XEDIT) {
                (0, exports.validateMandatoryFields)(context.newRecord);
                (0, transactionUserEventLib_1.setDefaultPaymentMethods)(context.newRecord, transaction_1.TransactionTypes.VendorBill);
                (0, exports.setDefaultVendorPaymentPreferences)(context.newRecord);
                (0, transactionUserEventLib_1.setDefaultPaymentFileStatusWhenEmpty)(context.newRecord, transaction_1.TransactionTypes.VendorBill);
            }
        }
        (0, transactionUserEventLib_1.validateInstallmentSublist)(context.newRecord);
        (0, exports.validateCnabPaymentBarCode)(context.newRecord);
        copyBrlFieldsToBis(context);
    }
    exports.beforeSubmit = beforeSubmit;
    var createEDocCertificationSubtab = function (context) {
        var edocSubtab = (0, eDocumentFormLib_1.findEDocumentSubtab)(context.form);
        if (edocSubtab) {
            var newEDocCertificationSubtab = (0, eDocumentFormLib_1.createEDocCertSubtab)(edocSubtab, context.form);
            if (context.type != context.UserEventType.CREATE) {
                (0, eDocumentFormLib_1.adjustEDocSubtabOrder)(newEDocCertificationSubtab, context.form);
            }
            if ((0, transactionUserEventLib_1.showRpsFieldGroup)(context)) {
                createRpsFieldGroup(context);
            }
            else {
                (0, exports.hideRpsFields)(context);
            }
            createEDocFieldGroup(context);
        }
        else {
            log.error("BRL Vendor Bill UE Error", 'Could not find tab "E-Document" tab in Vendor Bill transaction');
        }
    };
    exports.createEDocCertificationSubtab = createEDocCertificationSubtab;
    function createRpsFieldGroup(context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_RPS, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_RPS_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, FIRST_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_RPS);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, FIRST_HIDDEN_FIELD, [transaction_1.TransactionFields.RpsSeries, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsDate]);
    }
    function createEDocFieldGroup(context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_EDOC_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, SECOND_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, SECOND_HIDDEN_FIELD, [
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.CertifiedDocumentSeries,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.EDocumentModel,
            transaction_1.TransactionFields.CertifiedDocumentNumber
        ]);
    }
    var positionEDocumentCategoryField = function (context) {
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionFields.Memo, [transaction_1.TransactionFields.EDocumentCategory], true);
    };
    exports.positionEDocumentCategoryField = positionEDocumentCategoryField;
    var hideRpsFields = function (context) {
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries]);
    };
    exports.hideRpsFields = hideRpsFields;
    var hideRpsCustpageFields = function (context) {
        if (!(0, exports.isService)(context.newRecord)) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [vendorBill_1.VendorBillCustpageFields.RpsDate, vendorBill_1.VendorBillCustpageFields.RpsNumber, vendorBill_1.VendorBillCustpageFields.RpsSeries]);
        }
    };
    exports.hideRpsCustpageFields = hideRpsCustpageFields;
    var handleAccessKey = function (context) {
        var accessKey = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.AccessKey });
        if (accessKey) {
            validateAccessKeyDuplicity(context);
            if (!(0, exports.isService)(context.newRecord)) {
                if (accessKey.length !== accessKeyLib_1.ACCESS_KEY_LENGTH) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_LENGTH_ERROR_MSG);
                }
                if (!(0, validationLib_1.checkValueIsDigitsOnly)(accessKey)) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_DIGITS_ERROR_MSG);
                }
            }
            if (context.type === context.UserEventType.CREATE && runtime_2.Runtime.getExecutionContext() !== runtime_1.ContextType.USER_INTERFACE) {
                setAccessKeyValues(context.newRecord, accessKey);
            }
        }
    };
    exports.handleAccessKey = handleAccessKey;
    var createCustpages = function (context) {
        var fieldArray = [
            {
                fieldId: transaction_1.TransactionFields.RpsSeries,
                custPageId: vendorBill_1.VendorBillCustpageFields.RpsSeries,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_RPS_SERIES_HELP),
                isMandatory: false
            },
            {
                fieldId: transaction_1.TransactionFields.RpsNumber,
                custPageId: vendorBill_1.VendorBillCustpageFields.RpsNumber,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_RPS_NUMBER_HELP),
                isMandatory: false
            },
            {
                fieldId: transaction_1.TransactionFields.RpsDate,
                custPageId: vendorBill_1.VendorBillCustpageFields.RpsDate,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_RPS_DATE_HELP),
                isMandatory: false,
                fieldType: serverWidget.FieldType.DATE
            },
            {
                fieldId: transaction_1.TransactionFields.AccessKey,
                custPageId: vendorBill_1.VendorBillCustpageFields.AccessKey,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_ACCESS_KEY_HELP),
                isMandatory: false
            },
            {
                fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_EDOCUMENT_SERIES_HELP),
                isMandatory: false
            },
            {
                fieldId: transaction_1.TransactionFields.CertificationDate,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertificationDate,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_EDOCUMENT_CERTIFICATION_DATE_HELP),
                isMandatory: false,
                fieldType: serverWidget.FieldType.DATE
            },
            {
                fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_EDOCUMENT_NUMBER_HELP),
                isMandatory: false
            },
            {
                fieldId: transaction_1.TransactionFields.EDocumentModel,
                custPageId: vendorBill_1.VendorBillCustpageFields.EDocumentModel,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_EDOCUMENT_MODEL_HELP),
                isMandatory: false
            }
        ];
        for (var _i = 0, fieldArray_1 = fieldArray; _i < fieldArray_1.length; _i++) {
            var field = fieldArray_1[_i];
            (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, field);
        }
    };
    exports.createCustpages = createCustpages;
    var setRecordValues = function (newRecord) {
        var formatDateFunction = function (date) {
            return format.parse({
                value: date,
                type: format.Type.DATE
            });
        };
        var fields = [
            { fieldId: transaction_1.TransactionFields.RpsSeries, custPageId: vendorBill_1.VendorBillCustpageFields.RpsSeries },
            { fieldId: transaction_1.TransactionFields.RpsNumber, custPageId: vendorBill_1.VendorBillCustpageFields.RpsNumber },
            {
                fieldId: transaction_1.TransactionFields.RpsDate,
                custPageId: vendorBill_1.VendorBillCustpageFields.RpsDate,
                formatFunction: formatDateFunction
            },
            { fieldId: transaction_1.TransactionFields.AccessKey, custPageId: vendorBill_1.VendorBillCustpageFields.AccessKey },
            {
                fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentSeries
            },
            {
                fieldId: transaction_1.TransactionFields.CertificationDate,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertificationDate,
                formatFunction: formatDateFunction
            },
            {
                fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
                custPageId: vendorBill_1.VendorBillCustpageFields.CertifiedDocumentNumber
            },
            { fieldId: transaction_1.TransactionFields.EDocumentModel, custPageId: vendorBill_1.VendorBillCustpageFields.EDocumentModel },
            { fieldId: transaction_1.TransactionFields.EDocumentCategory, custPageId: transaction_1.TransactionCustpageFields.EDocumentCategory }
        ];
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(newRecord, field.custPageId, field.fieldId, false, field.formatFunction);
        }
    };
    exports.setRecordValues = setRecordValues;
    var validateMandatoryFields = function (newRecord) {
        var mandatoryFields = (0, exports.getMandatoryFields)(newRecord);
        var unfilledFields = [];
        for (var _i = 0, mandatoryFields_1 = mandatoryFields; _i < mandatoryFields_1.length; _i++) {
            var fieldId = mandatoryFields_1[_i];
            if (!newRecord.getValue({ fieldId: fieldId })) {
                var field = newRecord.getField({ fieldId: fieldId });
                unfilledFields.push(field.label);
            }
        }
        if (unfilledFields.length > 0) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_MANDATORY_FIELDS_ERROR_MSG, [unfilledFields.join(", ")]);
        }
    };
    exports.validateMandatoryFields = validateMandatoryFields;
    var getMandatoryFields = function (newRecord) {
        var mandatoryFields = [];
        var eDocumentCategoryId = newRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
        if (!eDocumentCategoryId) {
            return mandatoryFields;
        }
        if ((0, exports.isService)(newRecord)) {
            return [transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries];
        }
        if ((0, exports.isGoods)(newRecord)) {
            return [
                transaction_1.TransactionFields.AccessKey,
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.CertifiedDocumentSeries,
                transaction_1.TransactionFields.CertificationDate
            ];
        }
        return mandatoryFields;
    };
    exports.getMandatoryFields = getMandatoryFields;
    var isService = function (newRecord) {
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(newRecord);
        if (eDocumentCategoryId) {
            return (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
        }
        return false;
    };
    exports.isService = isService;
    var isGoods = function (newRecord) {
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(newRecord);
        if (eDocumentCategoryId) {
            return (0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(eDocumentCategoryId);
        }
        return false;
    };
    exports.isGoods = isGoods;
    function setAccessKeyValues(currentRecord, accessKey) {
        var accessKeyData = (0, accessKeyLib_1.parseAccessKey)(accessKey);
        if (accessKeyData) {
            currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentModel,
                value: String(accessKeyData.model)
            });
            currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
                value: String(accessKeyData.series)
            });
            currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber,
                value: String(accessKeyData.documentNumber)
            });
        }
    }
    function validateAccessKeyDuplicity(context) {
        var vendorBillId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Id });
        var accessKey = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.AccessKey });
        var federalTaxRegistration = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.VendorFederalTaxRegistration });
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
        if (isServicesCategory) {
            if ((0, vendorBillEntity_1.hasVendorBillWithAccessKey)(vendorBillId, accessKey, federalTaxRegistration)) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_DUPLICATED_ACCESS_KEY_SERVICES);
            }
        }
        else if ((0, vendorBillEntity_1.hasVendorBillWithAccessKey)(vendorBillId, accessKey)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_DUPLICATED_ACCESS_KEY_GOODS);
        }
    }
    var hideElectronicInvoicingFields = function (form) {
        var fieldIds = [
            transaction_1.TransactionEIFields.Template,
            transaction_1.TransactionEIFields.Status,
            transaction_1.TransactionEIFields.SendingMethod,
            transaction_1.TransactionEIFields.GeneratePdf,
            transaction_1.TransactionEIFields.GeneratedEDocument,
            transaction_1.TransactionEIFields.EIContent,
            transaction_1.TransactionEIFields.IsDigitallySigned,
            transaction_1.TransactionEIFields.Package,
            transaction_1.TransactionEIFields.PDFFileReference,
            transaction_1.TransactionEIFields.TemplateHelp
        ];
        (0, formUtilsLib_1.hideFieldsIfExist)(form, fieldIds);
    };
    exports.hideElectronicInvoicingFields = hideElectronicInvoicingFields;
    var showInstallmentFields = function (form) {
        var fieldIds = [installment_1.InstallmentFields.BarcodeNumber];
        (0, formUtilsLib_1.updateDisplaySublistFieldsIfExist)(form, installment_1.InstallmentsSublistId, fieldIds, serverWidget.FieldDisplayType.NORMAL);
    };
    exports.showInstallmentFields = showInstallmentFields;
    var setDefaultVendorPaymentPreferences = function (currentRecord) {
        var vendorId = currentRecord.getValue(transaction_1.TransactionFields.Entity);
        var vendorPaymentPreferences = (0, vendorPaymentPreferencesEntity_1.getDefaultVendorPaymentPreferencesByVendorId)(vendorId);
        if (vendorPaymentPreferences) {
            var lineCount = currentRecord.getLineCount(installment_1.InstallmentRecordType);
            for (var i = 0; i < lineCount; i++) {
                if (!currentRecord.getSublistValue(installment_1.InstallmentRecordType, installment_1.InstallmentFields.VendorPaymentPreferences, i)) {
                    currentRecord.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.Vendor,
                        line: i,
                        value: vendorId
                    });
                    currentRecord.setSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.VendorPaymentPreferences,
                        line: i,
                        value: vendorPaymentPreferences
                    });
                }
            }
        }
    };
    exports.setDefaultVendorPaymentPreferences = setDefaultVendorPaymentPreferences;
    var setupInstallmentFields = function (context) {
        var installmentSubList = context.form.getSublist({
            id: installment_1.InstallmentsSublistId
        });
        if (installmentSubList) {
            (0, transactionUserEventLib_1.addPaymentFileStatusField)(installmentSubList);
            var deliveryFileStatusMapping = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileStatusMappingByTransactionTypeAndId)(context.newRecord.type, context.newRecord.id);
            for (var i = 0; i < installmentSubList.lineCount; i++) {
                (0, transactionUserEventLib_1.setPaymentFileStatusValue)(context, deliveryFileStatusMapping, i);
            }
        }
    };
    exports.setupInstallmentFields = setupInstallmentFields;
    var disableCnabIfTermIsInInstallments = function (context) {
        if (context.type === context.UserEventType.EDIT) {
            var termId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
            if ((0, transactionLib_1.isThereInstallment)(termId)) {
                transaction_1.VendorBillCnab240Fields.forEach(function (fieldName) {
                    context.form.getField({ id: fieldName }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
                });
            }
        }
    };
    exports.disableCnabIfTermIsInInstallments = disableCnabIfTermIsInInstallments;
    var validateCnabPaymentBarCode = function (newRecord) {
        var evaluateBarcode = (0, transactionClientLib_1.evaluateBarCodeNumber)(newRecord);
        var termId = newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        if (!(0, transactionLib_1.isThereInstallment)(termId) && !evaluateBarcode.valid) {
            throw (0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey);
        }
    };
    exports.validateCnabPaymentBarCode = validateCnabPaymentBarCode;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [
            transaction_1.TransactionFields.RpsNumber,
            transaction_1.TransactionFields.RpsDate,
            transaction_1.TransactionFields.RpsSeries,
            transaction_1.TransactionFields.CertifiedDocumentSeries,
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.EDocumentModel
        ];
        (0, fieldUtilsLib_1.setFieldsAsNull)(newRecord, fieldIds);
    };
    exports.clearEDocValues = clearEDocValues;
    var clearFieldsWhenCopy = function (context) {
        if (context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
    };
    exports.clearFieldsWhenCopy = clearFieldsWhenCopy;
    var positionShippingFields = function (form) {
        var shippingTab = form.addTab({ id: SHIPPING_TAB, label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBTAB_SHIPPING) });
        form.insertTab({
            tab: shippingTab,
            nexttab: BILLING_TAB
        });
        (0, formUtilsLib_1.createHiddenField)(form, SHIPPING_INFORMATION_HIDDEN_FIELD, "Hidden Field", SHIPPING_TAB);
        (0, formUtilsLib_1.positionFieldsInOrder)(form, SHIPPING_INFORMATION_HIDDEN_FIELD, [
            transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
            transaction_1.TransactionFields.ShippingNatureIndication
        ]);
    };
    exports.positionShippingFields = positionShippingFields;
    function handleBisSublistFields(form) {
        if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            (0, formUtilsLib_1.updateSublistFieldLabelIfExist)(form, installment_1.InstallmentsSublistId, installment_1.InstallmentFields.PaymentMethod, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SUBSTITUTE_PAYMENT_METHOD_LABEL));
            (0, formUtilsLib_1.updateSublistFieldLabelIfExist)(form, installment_1.InstallmentsSublistId, installment_1.InstallmentFields.BarcodeNumber, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SUBSTITUTE_BARCODE_LABEL));
            (0, formUtilsLib_1.positionSublistFieldsInOrder)(form, installment_1.InstallmentsSublistId, installment_1.InstallmentFields.SubsidiaryBankingInformation, [installment_1.InstallmentFields.PaymentMethod, installment_1.InstallmentFields.BarcodeNumber], true);
            (0, formUtilsLib_1.hideSublistFieldsIfExist)(form, installment_1.InstallmentsSublistId, [installment_1.InstallmentFields.BisPaymentMethod, installment_1.InstallmentFields.BisBarCode]);
        }
    }
    exports.handleBisSublistFields = handleBisSublistFields;
    function copyBrlFieldsToBis(context) {
        if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            var installmentsLineCount = context.newRecord.getLineCount({ sublistId: installment_1.InstallmentsSublistId });
            for (var i = 0; i < installmentsLineCount; i++) {
                var paymentMethodId = context.newRecord.getSublistValue({
                    fieldId: installment_1.InstallmentFields.PaymentMethod,
                    line: i,
                    sublistId: installment_1.InstallmentsSublistId
                });
                var barCode = context.newRecord.getSublistValue({
                    fieldId: installment_1.InstallmentFields.BarcodeNumber,
                    line: i,
                    sublistId: installment_1.InstallmentsSublistId
                });
                var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(paymentMethodId);
                if ((currentPaymentMethod === null || currentPaymentMethod === void 0 ? void 0 : currentPaymentMethod.externalId) == paymentMethod_1.BisPaymentMethods.BankSlip) {
                    context.newRecord.setSublistValue({
                        fieldId: installment_1.InstallmentFields.BisPaymentMethod,
                        line: i,
                        sublistId: installment_1.InstallmentsSublistId,
                        value: paymentMethodId
                    });
                    context.newRecord.setSublistValue({
                        fieldId: installment_1.InstallmentFields.BisBarCode,
                        line: i,
                        sublistId: installment_1.InstallmentsSublistId,
                        value: barCode
                    });
                }
                else {
                    context.newRecord.setSublistValue({
                        fieldId: installment_1.InstallmentFields.BisPaymentMethod,
                        line: i,
                        sublistId: installment_1.InstallmentsSublistId,
                        value: null
                    });
                    context.newRecord.setSublistValue({
                        fieldId: installment_1.InstallmentFields.BisBarCode,
                        line: i,
                        sublistId: installment_1.InstallmentsSublistId,
                        value: null
                    });
                }
            }
        }
    }
    exports.copyBrlFieldsToBis = copyBrlFieldsToBis;
});
