/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../lib/transactionUserEventLib", "../../lib/eDocumentFormLib", "../../types/transaction", "../../lib/formUtilsLib", "../../translator/translator", "../../const/translationKeys", "N/ui/serverWidget", "../../lib/fieldUtilsLib", "../../lib/transactionLib", "../../lib/carrierShippingFormLib", "../../lib/entityFormLib", "../../dao/dao", "../../enum/certifiedEDocumentStatusEnum", "../../entity/eDocumentCategoryEntity", "../../lib/taxAuthorityLib"], function (require, exports, runtime_1, runtime_2, transactionUserEventLib_1, eDocumentFormLib_1, transaction_1, formUtilsLib_1, translator_1, translationKeys_1, serverWidget_1, fieldUtilsLib_1, transactionLib_1, carrierShippingFormLib_1, entityFormLib_1, dao_1, certifiedEDocumentStatusEnum_1, eDocumentCategoryEntity_1, taxAuthorityLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleCorrectionLetterAndCancelButton = exports.clearFieldsWhenCopy = exports.clearEDocValues = exports.fillDefaultValueWhenCreateOrCopy = exports.setRecordValues = exports.setupFields = exports.increaseSeriesDocumentNumber = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    // Stryker restore all
    function beforeLoad(context) {
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, transactionUserEventLib_1.positionEDocumentCategoryField)(context);
            (0, exports.setupFields)(context);
            (0, exports.handleCorrectionLetterAndCancelButton)(context);
            (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_cash_sale.js");
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.COPY) {
                (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context, true);
            }
            if (context.type === context.UserEventType.COPY) {
                (0, fieldUtilsLib_1.setFieldsBlank)(context.newRecord, [
                    transaction_1.TransactionCustpageFields.EDocumentModel,
                    transaction_1.TransactionFields.SatCashReceiptNumber,
                    transaction_1.TransactionFields.SatCashReceiptDate,
                    transaction_1.TransactionFields.SatCashReceiptAccessKey,
                    transaction_1.TransactionFields.SatCashReceiptSerialNumber,
                    transaction_1.TransactionFields.SatCashReceiptPisWithheld,
                    transaction_1.TransactionFields.SatCashReceiptCofinsWithheld
                ]);
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context);
            (0, formUtilsLib_1.positionFieldsInOrderWhenReferenceFound)(context.form, [transaction_1.TransactionStandardFields.HandlingCost, transaction_1.TransactionFields.ShippingCarrier], [transaction_1.TransactionFields.MarketplacePlatformIntermediary], true);
            if (context.type === context.UserEventType.EDIT) {
                (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, transaction_1.CashSaleRecordType);
            }
        }
        (0, exports.fillDefaultValueWhenCreateOrCopy)(context);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setRecordValues)(context.newRecord);
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            setEIFieldsBlankWhenIsSatCashReceipt(context);
            validateSatFields(context);
            (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
            (0, transactionUserEventLib_1.setDefaultAdditionalInformation)(context.newRecord);
        }
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        (0, carrierShippingFormLib_1.clearShippingFieldsWhenServiceCategory)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, transactionUserEventLib_1.setOriginCode)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        if ((0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(context.newRecord.getValue(transaction_1.TransactionFields.EDocumentCategory))) {
            (0, exports.increaseSeriesDocumentNumber)(context);
        }
    }
    exports.afterSubmit = afterSubmit;
    var increaseSeriesDocumentNumber = function (context) {
        var documentNumberValue = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentNumber });
        if (!documentNumberValue) {
            var seriesId = (0, transactionUserEventLib_1.getTaxAuthoritySeriesData)(context, false);
            if (seriesId) {
                (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, transaction_1.TransactionTypes.CashSale);
            }
        }
    };
    exports.increaseSeriesDocumentNumber = increaseSeriesDocumentNumber;
    var setupFields = function (context) {
        var edocSeries = (0, eDocumentFormLib_1.getCertDocSeriesField)(context);
        var edocAccessKey = (0, eDocumentFormLib_1.createAccessKeyLinkField)(context);
        var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
        (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Cash Sale UE Error", 'Could not find tab "E-Document" tab on Cash Sale transaction', [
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
            transaction_1.TransactionFields.EDocumentPdfFile
        ]);
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, {
            fieldId: transaction_1.TransactionFields.EDocumentModel,
            custPageId: transaction_1.TransactionCustpageFields.EDocumentModel,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANS_SAT_EDOCUMENT_MODEL_HELP),
            isMandatory: false,
            fieldType: serverWidget_1.FieldType.TEXT
        });
        (0, eDocumentFormLib_1.createSATCashReceiptFieldGroup)(context, [
            transaction_1.TransactionCustpageFields.EDocumentModel,
            transaction_1.TransactionFields.SatCashReceiptNumber,
            transaction_1.TransactionFields.SatCashReceiptDate,
            transaction_1.TransactionFields.SatCashReceiptAccessKey,
            transaction_1.TransactionFields.SatCashReceiptSerialNumber,
            transaction_1.TransactionFields.SatCashReceiptPisWithheld,
            transaction_1.TransactionFields.SatCashReceiptCofinsWithheld
        ]);
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries, transaction_1.TransactionFields.AccessKey]);
        if (context.type !== context.UserEventType.VIEW) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.CertifiedDocumentSeries]);
            (0, carrierShippingFormLib_1.createShippingFieldGroups)(context.form);
        }
        else {
            (0, carrierShippingFormLib_1.setupShippingFields)(context);
        }
    };
    exports.setupFields = setupFields;
    var setRecordValues = function (newRecord) {
        var fields = [
            {
                fieldId: transaction_1.TransactionFields.EDocumentModel,
                custPageId: transaction_1.TransactionCustpageFields.EDocumentModel
            },
            {
                fieldId: transaction_1.TransactionFields.EDocumentCategory,
                custPageId: transaction_1.TransactionCustpageFields.EDocumentCategory
            }
        ];
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(newRecord, field.custPageId, field.fieldId, false);
        }
    };
    exports.setRecordValues = setRecordValues;
    function validateSatFields(context) {
        if ((0, transactionLib_1.isSatCashReceipt)(context.newRecord)) {
            var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.newRecord, [
                transaction_1.TransactionFields.EDocumentModel,
                transaction_1.TransactionFields.SatCashReceiptNumber,
                transaction_1.TransactionFields.SatCashReceiptDate,
                transaction_1.TransactionFields.SatCashReceiptAccessKey,
                transaction_1.TransactionFields.SatCashReceiptSerialNumber
            ]);
            if (fieldsWithoutValue.length > 0) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]);
            }
        }
    }
    function setEIFieldsBlankWhenIsSatCashReceipt(context) {
        if ((0, transactionLib_1.isSatCashReceipt)(context.newRecord)) {
            (0, fieldUtilsLib_1.setFieldsBlank)(context.newRecord, [transaction_1.TransactionEIFields.Template, transaction_1.TransactionEIFields.SendingMethod, transaction_1.TransactionEIFields.Status]);
        }
    }
    var fillDefaultValueWhenCreateOrCopy = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
            });
            var notStartedEDocumentStatusValue = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentStatus,
                value: notStartedEDocumentStatusValue
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreEDocumentStatus,
                value: notStartedEDocumentStatusValue
            });
        }
    };
    exports.fillDefaultValueWhenCreateOrCopy = fillDefaultValueWhenCreateOrCopy;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.CertifiedDocumentSeries,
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
            transaction_1.TransactionFields.EDocumentModel,
            transaction_1.TransactionFields.SatCashReceiptNumber,
            transaction_1.TransactionFields.SatCashReceiptDate,
            transaction_1.TransactionFields.SatCashReceiptAccessKey,
            transaction_1.TransactionFields.SatCashReceiptSerialNumber,
            transaction_1.TransactionFields.SatCashReceiptPisWithheld,
            transaction_1.TransactionFields.SatCashReceiptCofinsWithheld,
            transaction_1.TransactionFields.GnreEDocumentStatus,
            transaction_1.TransactionFields.GnreEDocumentReturnMessage,
            transaction_1.TransactionFields.GnrePdfFile,
            transaction_1.TransactionFields.GnreXmlFile,
            transaction_1.TransactionFields.GnreReturnRecord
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
    var handleCorrectionLetterAndCancelButton = function (context) {
        if ((0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(context.newRecord.getValue(transaction_1.TransactionFields.EDocumentCategory))) {
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_cash_sale.js", "cancelCashSale");
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_cash_sale.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
        }
    };
    exports.handleCorrectionLetterAndCancelButton = handleCorrectionLetterAndCancelButton;
});
