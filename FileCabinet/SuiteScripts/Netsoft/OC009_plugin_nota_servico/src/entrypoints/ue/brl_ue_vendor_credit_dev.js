/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../runtime/runtime", "../../entity/transactionNatureEntity", "../../lib/transactionUserEventLib", "../../lib/eDocumentFormLib", "../../lib/formUtilsLib", "../../lib/fieldUtilsLib", "../../translator/translator", "../../const/translationKeys", "../../dao/dao", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../entity/vendorCreditEntity", "../../entity/transactionEntity", "../../lib/carrierShippingFormLib", "../../lib/entityFormLib", "../../lib/taxAuthorityLib", "../../types/eDocumentCategory", "../../types/vendorCredit"], function (require, exports, runtime_1, transaction_1, eDocumentCategoryEntity_1, runtime_2, transactionNatureEntity_1, transactionUserEventLib_1, eDocumentFormLib_1, formUtilsLib_1, fieldUtilsLib_1, translator_1, translationKeys_1, dao_1, certifiedEDocumentStatusEnum_1, arrayLib_1, vendorCreditEntity_1, transactionEntity_1, carrierShippingFormLib_1, entityFormLib_1, taxAuthorityLib_1, eDocumentCategory_1, vendorCredit_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setupShippingTab = exports.increaseCertifiedDocumentNumber = exports.hideRpsFields = exports.clearEDocValues = exports.setupFields = exports.fillDefaultValues = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    var SHIPPING_TAB = "custpage_brl_shipping_tab";
    var BILLING_TAB = "billingtab";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setupFields)(context);
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_vendor_credit.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_vendor_credit.js");
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_vendor_credit.js", "cancelVendorCredit");
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            if (context.type === context.UserEventType.EDIT) {
                (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, vendorCredit_1.VendorCreditRecordType);
            }
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
        if (context.type === context.UserEventType.CREATE) {
            setReferencedElectronicInvoice(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function setReferencedElectronicInvoice(context) {
        var createdFromId = context.newRecord.getValue({ fieldId: transaction_1.TransactionStandardFields.CreatedFrom });
        var accessKey = (0, transactionEntity_1.getAcccessKeyFromTransaction)(createdFromId);
        if (accessKey) {
            context.newRecord.setValue({ fieldId: transaction_1.TransactionFields.ReferencedElectronicInvoice, value: accessKey });
        }
    }
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
            (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
                newRecord: context.newRecord,
                federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
            });
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        (0, exports.increaseCertifiedDocumentNumber)(context);
    }
    exports.afterSubmit = afterSubmit;
    var fillDefaultValues = function (newRecord) {
        var _a;
        var notStartedStatus = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
        var notStartedStatusMsg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG);
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentCategory,
            value: (_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id
        });
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
            value: notStartedStatusMsg
        });
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentStatus,
            value: notStartedStatus
        });
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.GnreEDocumentReturnMessage,
            value: notStartedStatusMsg
        });
        newRecord.setValue({
            fieldId: transaction_1.TransactionFields.GnreEDocumentStatus,
            value: notStartedStatus
        });
    };
    exports.fillDefaultValues = fillDefaultValues;
    var setupFields = function (context) {
        var _a;
        var transactionNatureOptions = (0, transactionNatureEntity_1.getTransactionNaturesByEDocumentCategory)((_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id);
        (0, transactionUserEventLib_1.createTransactionNatureField)(context, transaction_1.TransactionFields.Memo, transactionNatureOptions);
        var edocSeries = (0, eDocumentFormLib_1.getCertDocSeriesField)(context);
        var edocAccessKey = (0, eDocumentFormLib_1.createAccessKeyLinkField)(context);
        var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
        (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Outbound Delivery UE Error", 'Could not find tab "E-Document" tab on Outbound Delivery transaction', [
            edocSeries.id,
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.EDocumentStatus,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.CertificationProtocol,
            edocAccessKey.id,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentReturnMessage,
            transaction_1.TransactionFields.CancellationDate,
            edocCertificationReturn.id,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.ReferencedElectronicInvoice
        ]);
        if (context.type === context.UserEventType.VIEW) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.AccessKey]);
        }
        if (context.type === context.UserEventType.EDIT) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.AccessKey, transaction_1.TransactionFields.CertifiedDocumentSeries]);
        }
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate, transaction_1.TransactionFields.CertifiedDocumentNumber], true, context.form);
        (0, exports.hideRpsFields)(context);
        (0, exports.setupShippingTab)(context.form);
    };
    exports.setupFields = setupFields;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.CertifiedEDocumentLink,
            transaction_1.TransactionFields.EDocumentStatus,
            transaction_1.TransactionFields.EDocumentReturnMessage,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.CancellationDate,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentCertificationReturnLink,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.ReferencedElectronicInvoice,
            transaction_1.TransactionFields.GnrePdfFile,
            transaction_1.TransactionFields.GnreXmlFile,
            transaction_1.TransactionFields.GnreReturnRecord
        ];
        (0, fieldUtilsLib_1.setFieldsAsNull)(newRecord, fieldIds);
        (0, exports.fillDefaultValues)(newRecord);
    };
    exports.clearEDocValues = clearEDocValues;
    var hideRpsFields = function (context) {
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries]);
    };
    exports.hideRpsFields = hideRpsFields;
    var increaseCertifiedDocumentNumber = function (context) {
        var _a, _b;
        var certifiedDocumentNumber = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentNumber);
        var series = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var oldSeries = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var eDocStatus = context.newRecord.getValue(transaction_1.TransactionFields.EDocumentStatus);
        if ((0, vendorCreditEntity_1.isVendorCreditEditable)(eDocStatus) && (!certifiedDocumentNumber || series !== oldSeries)) {
            var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
            if (seriesList) {
                var seriesId = (_b = (0, arrayLib_1.findObjectByKey)(seriesList, "series", series)) === null || _b === void 0 ? void 0 : _b.id;
                if (seriesId) {
                    (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, vendorCredit_1.VendorCreditRecordType);
                }
            }
        }
    };
    exports.increaseCertifiedDocumentNumber = increaseCertifiedDocumentNumber;
    var setupShippingTab = function (form) {
        var shippingTab = form.addTab({ id: SHIPPING_TAB, label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBTAB_SHIPPING) });
        form.insertTab({
            tab: shippingTab,
            nexttab: BILLING_TAB
        });
        (0, carrierShippingFormLib_1.createShippingFieldGroups)(form, SHIPPING_TAB);
    };
    exports.setupShippingTab = setupShippingTab;
});
