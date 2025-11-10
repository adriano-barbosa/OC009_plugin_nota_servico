/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/translationKeys", "../../dao/dao", "../../types/transaction", "../../entity/goodsReturnEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../lib/carrierShippingFormLib", "../../lib/eDocumentFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionUserEventLib", "../../runtime/runtime", "../../translator/translator", "../../lib/entityFormLib", "../../lib/taxAuthorityLib", "../../types/goodsReturn"], function (require, exports, runtime_1, translationKeys_1, dao_1, transaction_1, goodsReturnEntity_1, certifiedEDocumentStatusEnum_1, arrayLib_1, carrierShippingFormLib_1, eDocumentFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionUserEventLib_1, runtime_2, translator_1, entityFormLib_1, taxAuthorityLib_1, goodsReturn_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.clearFieldsWhenCopy = exports.increaseCertifiedDocumentNumber = exports.clearEDocValues = exports.fillDefaultValueWhenCreateOrCopy = exports.afterSubmit = exports.beforeSubmit = exports.populateEDocumentSeriesList = exports.beforeLoad = void 0;
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    function beforeLoad(context) {
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_goods_return.js", "cancelGoodsReturn");
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_goods_return.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, transactionUserEventLib_1.addAssignNewNumberButton)(context, "brl_cs_goods_return.js", transaction_1.TransactionTypes.BrlGoodsReturn);
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
            var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
            (0, transactionUserEventLib_1.createPostIncomingEDocumentCustpages)(context);
            if (context.type !== context.UserEventType.VIEW) {
                populateEDocumentSeriesList(context);
            }
            (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Goods Return UE Error", 'Could not find tab "E-Document" tab on Goods Return transaction', [
                transaction_1.TransactionFields.PostIncomingEDocument,
                transaction_1.TransactionFields.CertifiedDocumentSeries,
                transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
                transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming,
                transaction_1.TransactionCustpageFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.EDocumentStatus,
                transaction_1.TransactionCustpageFields.EDocumentModel,
                transaction_1.TransactionCustpageFields.CertificationDate,
                transaction_1.TransactionFields.CertificationProtocol,
                transaction_1.TransactionCustpageFields.AccessKey,
                transaction_1.TransactionFields.EDocumentXmlFile,
                transaction_1.TransactionFields.EDocumentReturnMessage,
                transaction_1.TransactionFields.CancellationDate,
                edocCertificationReturn.id,
                transaction_1.TransactionFields.EDocumentPdfFile,
                transaction_1.TransactionFields.ReferencedElectronicInvoice
            ]);
            hideEDocumentFields(context.form);
            (0, carrierShippingFormLib_1.createShippingFieldGroups)(context.form);
            (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.ReferencedElectronicInvoice], true, context.form);
            if (!isPostIncomingEDocument) {
                (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_goods_return.js");
            }
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            if (context.type === context.UserEventType.VIEW) {
                (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming]);
                (0, transactionUserEventLib_1.showAssignNewNumberBanner)(context);
            }
            if (context.type === context.UserEventType.EDIT) {
                if (isPostIncomingEDocument) {
                    context.newRecord.setValue({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, value: "" });
                }
                else {
                    context.newRecord.setValue({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming, value: "" });
                }
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context, transaction_1.TransactionFields.Memo);
        }
        (0, exports.fillDefaultValueWhenCreateOrCopy)(context);
        (0, formUtilsLib_1.disableApplySublistFields)(context.form);
    }
    exports.beforeLoad = beforeLoad;
    function populateEDocumentSeriesList(context) {
        var selectedSeries = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries });
        var seriesField = context.form.getField({ id: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries });
        var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
        var selectedItem = null;
        if (seriesList) {
            if (selectedSeries) {
                selectedItem = (0, arrayLib_1.findObjectByKey)(seriesList, "series", selectedSeries);
            }
            if (selectedItem == null) {
                selectedItem = (0, arrayLib_1.findObjectByKey)(seriesList, "isDefault", true);
            }
            (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
                field: seriesField,
                array: seriesList,
                selectedItem: selectedItem === null || selectedItem === void 0 ? void 0 : selectedItem.id,
                textProperty: "series",
                valueProperty: "id",
                addBlankOption: false
            });
        }
    }
    exports.populateEDocumentSeriesList = populateEDocumentSeriesList;
    function beforeSubmit(context) {
        (0, transactionUserEventLib_1.setEDocFieldsWhenIsPostIncomingDocument)(context);
        (0, eDocumentFormLib_1.validateReferencedElectronicInvoice)(context.newRecord);
        (0, transactionUserEventLib_1.validateAccessKeyDuplicity)(context, translationKeys_1.TranslationKeys.CUSTOMSALE_BRL_GOODS_RETURN_NAME, false, true);
        (0, transactionUserEventLib_1.validatePostIncomingEDocumentFields)(context);
        (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, transactionUserEventLib_1.setDefaultAdditionalInformation)(context.newRecord);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        (0, transactionUserEventLib_1.setInventoryDetailOriginCode)(context);
        (0, exports.increaseCertifiedDocumentNumber)(context);
        (0, transactionUserEventLib_1.setEDocumentNumberEmptyIfVoided)(context, transaction_1.TransactionTypes.BrlGoodsReturn);
    }
    exports.afterSubmit = afterSubmit;
    var fillDefaultValueWhenCreateOrCopy = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            var notStartedStatus = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
            var notStartedStatusMsg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG);
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: notStartedStatusMsg
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentStatus,
                value: notStartedStatus
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreEDocumentReturnMessage,
                value: notStartedStatusMsg
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreEDocumentStatus,
                value: notStartedStatus
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnrePdfFile,
                value: null
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreXmlFile,
                value: null
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreReturnRecord,
                value: null
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.TransactionStatus,
                value: goodsReturn_1.GoodsReturnStatusEnum.NotStarted
            });
        }
    };
    exports.fillDefaultValueWhenCreateOrCopy = fillDefaultValueWhenCreateOrCopy;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.CertifiedEDocumentLink,
            transaction_1.TransactionFields.EDocumentStatus,
            transaction_1.TransactionFields.EDocumentReturnMessage,
            transaction_1.TransactionFields.EDocumentModel,
            transaction_1.TransactionCustpageFields.EDocumentModel,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.CancellationDate,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentCertificationReturnLink,
            transaction_1.TransactionFields.EDocumentBulkNumber,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.ReferencedElectronicInvoice,
            transaction_1.TransactionFields.GnreEDocumentStatus,
            transaction_1.TransactionFields.GnreEDocumentReturnMessage,
            transaction_1.TransactionFields.GnrePdfFile,
            transaction_1.TransactionFields.GnreXmlFile,
            transaction_1.TransactionFields.GnreReturnRecord
        ];
        (0, fieldUtilsLib_1.setFieldsAsNull)(newRecord, fieldIds);
    };
    exports.clearEDocValues = clearEDocValues;
    var increaseCertifiedDocumentNumber = function (context) {
        var _a, _b;
        var certifiedDocumentNumber = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber });
        var isPostIncomingEDocument = context.newRecord.getValue(transaction_1.TransactionFields.PostIncomingEDocument);
        var series = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries });
        var oldSeries = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries });
        var eDocStatus = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if ((0, goodsReturnEntity_1.isGoodsReturnEditable)(eDocStatus) && (!certifiedDocumentNumber || series !== oldSeries) && !isPostIncomingEDocument) {
            var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
            if (seriesList) {
                var seriesId = (_b = (0, arrayLib_1.findObjectByKey)(seriesList, "series", series)) === null || _b === void 0 ? void 0 : _b.id;
                if (seriesId) {
                    (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, goodsReturn_1.GoodsReturnCustomTransactionType);
                }
            }
        }
    };
    exports.increaseCertifiedDocumentNumber = increaseCertifiedDocumentNumber;
    function hideEDocumentFields(form) {
        (0, formUtilsLib_1.hideFieldsIfExist)(form, [transaction_1.TransactionFields.EDocumentCategory]);
    }
    var clearFieldsWhenCopy = function (context) {
        if (context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
    };
    exports.clearFieldsWhenCopy = clearFieldsWhenCopy;
});
