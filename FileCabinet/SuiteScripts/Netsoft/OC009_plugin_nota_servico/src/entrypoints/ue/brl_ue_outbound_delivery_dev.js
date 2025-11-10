/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/translationKeys", "../../dao/dao", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../entity/outboundDeliveryEntity", "../../entity/transactionNatureEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../lib/carrierShippingFormLib", "../../lib/eDocumentFormLib", "../../lib/entityFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionLib", "../../lib/transactionUserEventLib", "../../runtime/runtime", "../../translator/translator", "../../entity/inventoryAdjustmentEntity", "../../lib/taxAuthorityLib", "../../types/eDocumentCategory", "../../types/outboundDelivery", "../../types/transactionNature"], function (require, exports, runtime_1, translationKeys_1, dao_1, transaction_1, eDocumentCategoryEntity_1, outboundDeliveryEntity_1, transactionNatureEntity_1, certifiedEDocumentStatusEnum_1, arrayLib_1, carrierShippingFormLib_1, eDocumentFormLib_1, entityFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionLib_1, transactionUserEventLib_1, runtime_2, translator_1, inventoryAdjustmentEntity_1, taxAuthorityLib_1, eDocumentCategory_1, outboundDelivery_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.clearFieldsWhenCopy = exports.increaseCertifiedDocumentNumber = exports.clearEDocValues = exports.fillDefaultValueWhenCreateOrCopy = exports.setupFields = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    function beforeLoad(context) {
        var _a;
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setupFields)(context);
            (0, carrierShippingFormLib_1.createShippingFieldGroups)(context.form);
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_outbound_delivery.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_outbound_delivery.js", "cancelOutboundDelivery");
            (0, transactionUserEventLib_1.addAssignNewNumberButton)(context, "brl_cs_outbound_delivery.js", transaction_1.TransactionTypes.BrlOutboundDelivery);
            (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_outbound_delivery.js");
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            if (context.type === context.UserEventType.VIEW) {
                (0, transactionUserEventLib_1.showAssignNewNumberBanner)(context);
            }
            var transactionNatureOptions = (0, transactionNatureEntity_1.getTransactionNaturesByEDocumentCategory)((_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id);
            (0, transactionUserEventLib_1.createTransactionNatureField)(context, transaction_1.TransactionFields.CreatedFrom, transactionNatureOptions);
        }
        (0, exports.fillDefaultValueWhenCreateOrCopy)(context);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
        (0, eDocumentFormLib_1.validateReferencedElectronicInvoice)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
        (0, transactionUserEventLib_1.clearTermField)(context.newRecord);
        (0, transactionUserEventLib_1.setOriginCode)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        (0, exports.increaseCertifiedDocumentNumber)(context);
        (0, transactionUserEventLib_1.setEDocumentNumberEmptyIfVoided)(context, transaction_1.TransactionTypes.BrlOutboundDelivery);
        var isAdjustmentDisabled = context.newRecord.getValue(transaction_1.TransactionFields.DisableInventoryAdjustment);
        if (context.type === context.UserEventType.DELETE || isAdjustmentDisabled) {
            (0, inventoryAdjustmentEntity_1.removeInventoryAdjustment)(context.newRecord.getValue(transaction_1.TransactionStandardFields.Id));
        }
        else if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY || context.type === context.UserEventType.EDIT) {
            (0, inventoryAdjustmentEntity_1.handleInventoryAdjustment)((0, transactionUserEventLib_1.getInventoryAdjustmentCreationDataFromTransaction)(context.newRecord));
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            // We need to do this because clearing the term on 'beforeSubmit' didn't work as expected. The field is empty, but the installment list remains.
            (0, outboundDeliveryEntity_1.setTermFieldAsEmpty)(context.newRecord.id);
        }
    }
    exports.afterSubmit = afterSubmit;
    var setupFields = function (context) {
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
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [
            transaction_1.TransactionFields.Terms,
            transaction_1.TransactionFields.OverrideInstallments,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.CertifiedDocumentSeries
        ]);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [transaction_1.TransactionFields.CreatedFrom], true);
        if (context.newRecord.getValue(transaction_1.TransactionFields.CreatedFrom) > 0) {
            (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.DisableInventoryAdjustment], true, context.form);
        }
    };
    exports.setupFields = setupFields;
    var fillDefaultValueWhenCreateOrCopy = function (context) {
        var _a;
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.TransactionStatus,
                value: outboundDelivery_1.OutboundDeliveryStatusEnum.NotStarted
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentCategory,
                value: (_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id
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
            var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalRemessa);
            if (defaultTransactionNature === null || defaultTransactionNature === void 0 ? void 0 : defaultTransactionNature.isActive) {
                if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
                    context.newRecord.setValue({
                        fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                        value: defaultTransactionNature.id
                    });
                }
                context.newRecord.setValue({
                    fieldId: transaction_1.TransactionFields.TransactionNature,
                    value: defaultTransactionNature.id
                });
            }
            (0, transactionUserEventLib_1.clearTermField)(context.newRecord);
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
        var series = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries });
        var oldSeries = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue({ fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries });
        var eDocStatus = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if ((0, outboundDeliveryEntity_1.isOutboundDeliveryEditable)(eDocStatus) && (!certifiedDocumentNumber || series !== oldSeries)) {
            var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
            if (seriesList) {
                var seriesId = (_b = (0, arrayLib_1.findObjectByKey)(seriesList, "series", series)) === null || _b === void 0 ? void 0 : _b.id;
                if (seriesId) {
                    (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, outboundDelivery_1.OutboundDeliveryCustomTransactionType);
                }
            }
        }
    };
    exports.increaseCertifiedDocumentNumber = increaseCertifiedDocumentNumber;
    var clearFieldsWhenCopy = function (context) {
        if (context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
    };
    exports.clearFieldsWhenCopy = clearFieldsWhenCopy;
});
