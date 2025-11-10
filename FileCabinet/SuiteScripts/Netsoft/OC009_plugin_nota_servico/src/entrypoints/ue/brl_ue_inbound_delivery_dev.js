/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/log", "N/ui/message", "N/runtime", "../../const/translationKeys", "../../dao/dao", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../entity/inboundDeliveryEntity", "../../entity/transactionNatureEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../lib/carrierShippingFormLib", "../../lib/eDocumentFormLib", "../../lib/entityFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionLib", "../../lib/transactionUserEventLib", "../../runtime/runtime", "../../translator/translator", "../../entity/inventoryAdjustmentEntity", "../../lib/taxAuthorityLib", "../../types/eDocumentCategory", "../../types/inboundDelivery", "../../types/transactionNature"], function (require, exports, log, message, runtime_1, translationKeys_1, dao_1, transaction_1, eDocumentCategoryEntity_1, inboundDeliveryEntity_1, transactionNatureEntity_1, certifiedEDocumentStatusEnum_1, arrayLib_1, carrierShippingFormLib_1, eDocumentFormLib_1, entityFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionLib_1, transactionUserEventLib_1, runtime_2, translator_1, inventoryAdjustmentEntity_1, taxAuthorityLib_1, eDocumentCategory_1, inboundDelivery_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.showMessageIfCreatingRetiredInboundDeliveryTransaction = exports.clearFieldsWhenCopy = exports.setupShippingTab = exports.increaseCertifiedDocumentNumber = exports.createEDocFieldGroup = exports.setupFields = exports.clearEDocValues = exports.fillDefaultValueWhenCreateOrCopy = exports.createEDocCertificationSubtab = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var EDOC_HIDDEN_FIELD = "custpage_brl_edoc_hidden_field";
    var SHIPPING_TAB = "custpage_brl_shipping_tab";
    var BILLING_TAB = "billingtab";
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    // Stryker restore all
    function beforeLoad(context) {
        var _a;
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
            (0, exports.setupFields)(context);
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_inbound_delivery.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, transactionUserEventLib_1.addAssignNewNumberButton)(context, "brl_cs_inbound_delivery.js", context.newRecord.type);
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_inbound_delivery.js", "cancelInboundDelivery");
            if (!isPostIncomingEDocument) {
                (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_inbound_delivery.js");
            }
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, transactionUserEventLib_1.hideOriginCodeOnExpenseList)(context);
            if (context.type === context.UserEventType.EDIT && !isPostIncomingEDocument) {
                (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, context.newRecord.type);
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, transactionUserEventLib_1.showAssignNewNumberBanner)(context);
            }
            var transactionNatureOptions = (0, transactionNatureEntity_1.getTransactionNaturesByEDocumentCategory)((_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id);
            (0, transactionUserEventLib_1.createTransactionNatureField)(context, transaction_1.TransactionFields.CreatedFrom, transactionNatureOptions);
            (0, exports.showMessageIfCreatingRetiredInboundDeliveryTransaction)(context);
        }
        (0, exports.fillDefaultValueWhenCreateOrCopy)(context);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (isRetiredInboundDeliveryBeingCreated(context)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CANNOT_BE_SAVED_ERROR_MSG);
        }
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        (0, transactionUserEventLib_1.setEDocFieldsWhenIsPostIncomingDocument)(context);
        var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (!isPostIncomingEDocument) {
            (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
        }
        (0, eDocumentFormLib_1.validateReferencedElectronicInvoice)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, transactionUserEventLib_1.validateAccessKeyDuplicity)(context, getInboundDeliveryTranslationKey(context), true, true);
        (0, transactionUserEventLib_1.validatePostIncomingEDocumentFields)(context);
        (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
        (0, transactionUserEventLib_1.clearTermField)(context.newRecord);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        (0, transactionUserEventLib_1.setInventoryDetailOriginCode)(context);
        (0, exports.increaseCertifiedDocumentNumber)(context);
        (0, transactionUserEventLib_1.setEDocumentNumberEmptyIfVoided)(context, context.newRecord.type);
        var isAdjustmentDisabled = context.newRecord.getValue(transaction_1.TransactionFields.DisableInventoryAdjustment);
        if (context.type === context.UserEventType.DELETE || isAdjustmentDisabled) {
            (0, inventoryAdjustmentEntity_1.removeInventoryAdjustment)(context.newRecord.getValue(transaction_1.TransactionStandardFields.Id));
        }
        else if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY || context.type === context.UserEventType.EDIT) {
            (0, inventoryAdjustmentEntity_1.handleInventoryAdjustment)((0, transactionUserEventLib_1.getInventoryAdjustmentCreationDataFromTransaction)(context.newRecord));
        }
    }
    exports.afterSubmit = afterSubmit;
    var createEDocCertificationSubtab = function (context) {
        var edocSubtab = (0, eDocumentFormLib_1.findEDocumentSubtab)(context.form);
        if (edocSubtab) {
            var newEDocCertificationSubtab = (0, eDocumentFormLib_1.createEDocCertSubtab)(edocSubtab, context.form);
            if (context.type != context.UserEventType.CREATE) {
                (0, eDocumentFormLib_1.adjustEDocSubtabOrder)(newEDocCertificationSubtab, context.form);
            }
            (0, exports.createEDocFieldGroup)(context);
        }
        else {
            log.error("BRL Inbound Delivery UE Error", 'Could not find tab "E-Document" tab on Inbound Delivery transaction');
        }
    };
    exports.createEDocCertificationSubtab = createEDocCertificationSubtab;
    var fillDefaultValueWhenCreateOrCopy = function (context) {
        var _a;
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
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.TransactionStatus,
                value: inboundDelivery_1.InboundDeliveryStatusEnum.NotStarted
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentCategory,
                value: (_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id
            });
            var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalRetorno);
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
    var setupFields = function (context) {
        (0, exports.createEDocCertificationSubtab)(context);
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.BankingInformation]);
        (0, exports.setupShippingTab)(context.form);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [transaction_1.TransactionFields.CreatedFrom], true);
        if (context.newRecord.getValue(transaction_1.TransactionFields.CreatedFrom) > 0) {
            (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.DisableInventoryAdjustment], true, context.form);
        }
    };
    exports.setupFields = setupFields;
    var createEDocFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_EDOC_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, EDOC_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC);
        var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
        var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        (0, transactionUserEventLib_1.createPostIncomingEDocumentCustpages)(context);
        var certifiedEDocumentDetailsFields = [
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
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, EDOC_HIDDEN_FIELD, certifiedEDocumentDetailsFields);
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate], true, context.form);
        if (context.type === context.UserEventType.EDIT) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [
                isPostIncomingEDocument ? transaction_1.TransactionCustpageFields.CertifiedDocumentSeries : transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming
            ]);
        }
        else if (context.type === context.UserEventType.VIEW) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming]);
        }
    };
    exports.createEDocFieldGroup = createEDocFieldGroup;
    var increaseCertifiedDocumentNumber = function (context) {
        var _a, _b;
        var certifiedDocumentNumber = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentNumber);
        var isPostIncomingEDocument = context.newRecord.getValue(transaction_1.TransactionFields.PostIncomingEDocument);
        var series = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var oldSeries = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var eDocStatus = context.newRecord.getValue(transaction_1.TransactionFields.EDocumentStatus);
        if ((0, inboundDeliveryEntity_1.isInboundDeliveryEditable)(eDocStatus) && (!certifiedDocumentNumber || series !== oldSeries) && !isPostIncomingEDocument) {
            var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
            if (seriesList) {
                var seriesId = (_b = (0, arrayLib_1.findObjectByKey)(seriesList, "series", series)) === null || _b === void 0 ? void 0 : _b.id;
                if (seriesId) {
                    (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, context.newRecord.type);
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
    var clearFieldsWhenCopy = function (context) {
        if (context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
    };
    exports.clearFieldsWhenCopy = clearFieldsWhenCopy;
    var showMessageIfCreatingRetiredInboundDeliveryTransaction = function (context) {
        if (isRetiredInboundDeliveryBeingCreated(context)) {
            context.form.addPageInitMessage({
                type: message.Type.WARNING,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CANNOT_BE_CREATED_WARNING_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CANNOT_BE_CREATED_WARNING_MSG)
            });
        }
    };
    exports.showMessageIfCreatingRetiredInboundDeliveryTransaction = showMessageIfCreatingRetiredInboundDeliveryTransaction;
    var isRetiredInboundDeliveryBeingCreated = function (context) {
        return context.type === context.UserEventType.CREATE && context.newRecord.type === inboundDelivery_1.InboundDeliveryCustomTransactionType;
    };
    var getInboundDeliveryTranslationKey = function (context) {
        if (context.newRecord.type === inboundDelivery_1.InboundDeliveryCustomTransactionType) {
            return translationKeys_1.TranslationKeys.CUSTOMPURCHASE_BRL_INBOUND_DELIVERY_NAME;
        }
        return translationKeys_1.TranslationKeys.CUSTOMPURCHASE_BRL_INBOUND_DELIVERY_CREDIT_NAME;
    };
});
