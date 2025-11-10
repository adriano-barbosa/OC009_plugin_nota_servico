/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/format", "N/log", "N/runtime", "N/ui/serverWidget", "N/ui/serverWidget", "../../const/translationKeys", "../../types/paymentFileStatus", "../../dao/dao", "../../types/transaction", "../../entity/paymentFileStatusEntity", "../../entity/eDocumentCategoryEntity", "../../entity/fileEntity", "../../entity/invoiceEntity", "../../entity/transactionEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/carrierShippingFormLib", "../../lib/eDocumentFormLib", "../../lib/entityFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionLib", "../../lib/transactionUserEventLib", "../../runtime/runtime", "../../translator/translator", "../../entity/cfopEntity", "../../entity/termEntity", "../../lib/taxAuthorityLib", "../../lib/centerLib", "../../types/installment", "N/suiteAppInfo", "../../const/constants", "../../entity/cnabDeliveryFileEntity", "../../entity/installmentEntity", "../../dao/fileDAO"], function (require, exports, format, log, runtime_1, serverWidget, serverWidget_1, translationKeys_1, paymentFileStatus_1, dao_1, transaction_1, paymentFileStatusEntity_1, eDocumentCategoryEntity_1, fileEntity_1, invoiceEntity_1, transactionEntity_1, certifiedEDocumentStatusEnum_1, carrierShippingFormLib_1, eDocumentFormLib_1, entityFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionLib_1, transactionUserEventLib_1, runtime_2, translator_1, cfopEntity_1, termEntity_1, taxAuthorityLib_1, centerLib_1, installment_1, suiteAppInfo, constants_1, cnabDeliveryFileEntity_1, installmentEntity_1, fileDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.disableCnabIfTermIsInInstallments = exports.positionCnabFieldsInOrder = exports.addOutgoingCFOPOptions = exports.setupBillablesFields = exports.setCfopValueInBillablesSublist = exports.setupCnabPaymentBankSlipField = exports.setupInstallmentFields = exports.setEDocumentCategoryValue = exports.hideAccessKeyTransactionBodyField = exports.addGoodsReturnButton = exports.clearEDocValues = exports.updateRpsDate = exports.disabledRpsAndCertifiedDocumentFields = exports.toggleRpsNumberDisabled = exports.hideRpsFields = exports.fillEDocumentCategoryBySubsidiary = exports.fillDefaultValues = exports.resetDocumentNumber = exports.increaseSeriesDocumentNumber = exports.saveSeriesDocumentNumber = exports.createEDocCertificationSubtab = exports.beforeLoad = exports.beforeSubmit = exports.afterSubmit = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    var GOODS_RETURN_BUTTON_ID = "custpage_brl_goods_return_btn";
    // Stryker restore all
    function afterSubmit(context) {
        var subsidiaryId = context.newRecord.getValue(transaction_1.TransactionFields.Subsidiary);
        var eDocStatus = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        var invoiceEditable = (0, invoiceEntity_1.isInvoiceEditable)(eDocStatus);
        if (subsidiaryId && invoiceEditable) {
            (0, transactionEntity_1.updateBulkNumber)(context.newRecord.id, subsidiaryId);
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, transactionLib_1.calculateInstallmentsAndOverride)(context.newRecord, true, context);
            (0, transactionUserEventLib_1.setCsrfIrrfPjWithheldValues)(context.newRecord);
        }
        if (invoiceEditable) {
            (0, exports.saveSeriesDocumentNumber)(context);
        }
        (0, transactionUserEventLib_1.setEDocumentNumberEmptyIfVoided)(context, transaction_1.TransactionTypes.Invoice);
    }
    exports.afterSubmit = afterSubmit;
    function beforeSubmit(context) {
        var eDocStatus = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if ((0, invoiceEntity_1.isInvoiceEditable)(eDocStatus)) {
            (0, exports.resetDocumentNumber)(context);
            (0, transactionUserEventLib_1.setDefaultAdditionalInformation)(context.newRecord);
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, exports.updateRpsDate)(context.newRecord);
            (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
        }
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
        (0, exports.setEDocumentCategoryValue)(context);
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        if (context.type !== context.UserEventType.XEDIT && context.type !== context.UserEventType.DELETE) {
            (0, transactionUserEventLib_1.setDefaultPaymentMethods)(context.newRecord, transaction_1.TransactionTypes.Invoice);
            (0, transactionUserEventLib_1.setDefaultPaymentFileStatusWhenEmpty)(context.newRecord, transaction_1.TransactionTypes.Invoice);
        }
        (0, carrierShippingFormLib_1.clearShippingFieldsWhenServiceCategory)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, eDocumentFormLib_1.validateReferencedElectronicInvoice)(context.newRecord);
        (0, exports.setCfopValueInBillablesSublist)(context, transaction_1.TransactionSublists.BillableItem);
        (0, exports.setCfopValueInBillablesSublist)(context, transaction_1.TransactionSublists.BillableExpense);
        (0, exports.setCfopValueInBillablesSublist)(context, transaction_1.TransactionSublists.BillableTime);
        setFineAndDailyInterestFieldsFromTerm(context);
        (0, transactionUserEventLib_1.setOriginCode)(context);
        copyPaymentMethodToBis(context);
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (context.type === context.UserEventType.COPY) {
            (0, exports.clearEDocValues)(context.newRecord);
        }
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_invoice.js", "cancelInvoice");
            (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_invoice.js");
            (0, transactionUserEventLib_1.addAssignNewNumberButton)(context, "brl_cs_invoice.js", transaction_1.TransactionTypes.Invoice);
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_invoice.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, exports.addGoodsReturnButton)(context);
            (0, exports.createEDocCertificationSubtab)(context);
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, transactionUserEventLib_1.positionEDocumentCategoryField)(context);
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Terms, [transaction_1.TransactionFields.BankingInformation], true);
            (0, exports.positionCnabFieldsInOrder)(context);
            (0, formUtilsLib_1.positionFieldsInOrderWhenReferenceFound)(context.form, [transaction_1.TransactionStandardFields.HandlingCost, transaction_1.TransactionFields.ShippingCarrier], [transaction_1.TransactionFields.MarketplacePlatformIntermediary], true);
            (0, exports.disableCnabIfTermIsInInstallments)(context);
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            (0, transactionUserEventLib_1.disableBankingInformationField)(context);
            (0, transactionUserEventLib_1.handleBisPaymentMethod)(context);
            handlePaymentMethodSublistField(context.form);
            switch (context.type) {
                case context.UserEventType.VIEW:
                    (0, exports.setupInstallmentFields)(context);
                    (0, exports.setupCnabPaymentBankSlipField)(context);
                    (0, carrierShippingFormLib_1.setupShippingFields)(context);
                    (0, transactionUserEventLib_1.showAssignNewNumberBanner)(context);
                    break;
                case context.UserEventType.EDIT:
                    (0, exports.disabledRpsAndCertifiedDocumentFields)(context);
                    (0, exports.toggleRpsNumberDisabled)(context.newRecord);
                    (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context);
                    (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, transaction_1.InvoiceRecordType);
                    disableFineAndDailyInterestFields(context);
                    break;
                case context.UserEventType.XEDIT:
                    (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, transaction_1.InvoiceRecordType);
                    break;
                case context.UserEventType.CREATE:
                    (0, exports.disabledRpsAndCertifiedDocumentFields)(context);
                    (0, exports.toggleRpsNumberDisabled)(context.newRecord);
                    (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context);
                    break;
                case context.UserEventType.COPY:
                    (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context);
                    break;
            }
            if (context.type !== context.UserEventType.VIEW) {
                (0, carrierShippingFormLib_1.createShippingFieldGroups)(context.form);
                (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.RpsSeries, transaction_1.TransactionFields.CertifiedDocumentSeries]);
            }
            (0, exports.setupBillablesFields)(context, transaction_1.TransactionSublists.BillableItem);
            (0, exports.setupBillablesFields)(context, transaction_1.TransactionSublists.BillableExpense);
            (0, exports.setupBillablesFields)(context, transaction_1.TransactionSublists.BillableTime);
            (0, transactionUserEventLib_1.createTransactionNatureField)(context);
        }
        if (context.type === context.UserEventType.CREATE) {
            (0, exports.fillDefaultValues)(context.newRecord);
        }
        (0, exports.fillEDocumentCategoryBySubsidiary)(context);
        if (context.type == context.UserEventType.COPY) {
            (0, transactionUserEventLib_1.setCnabPaymentFieldsDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var createEDocCertificationSubtab = function (context) {
        var edocSubtab = (0, eDocumentFormLib_1.findEDocumentSubtab)(context.form);
        if (edocSubtab) {
            var newEDocCertificationSubtab = (0, eDocumentFormLib_1.createEDocCertSubtab)(edocSubtab, context.form);
            if (context.type != context.UserEventType.CREATE) {
                (0, eDocumentFormLib_1.adjustEDocSubtabOrder)(newEDocCertificationSubtab, context.form);
            }
            if ((0, centerLib_1.isUnsupportedRole)() || (0, transactionUserEventLib_1.showRpsFieldGroup)(context)) {
                (0, eDocumentFormLib_1.createRpsFieldGroup)(context);
            }
            else {
                (0, exports.hideRpsFields)(context);
            }
            (0, exports.hideAccessKeyTransactionBodyField)(context.form);
            var edocSeries = (0, eDocumentFormLib_1.getCertDocSeriesField)(context);
            var edocAccessKey = (0, eDocumentFormLib_1.createAccessKeyLinkField)(context);
            var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
            (0, eDocumentFormLib_1.createEDocFieldGroup)(context, [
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
            (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate], true, context.form);
        }
        else {
            log.error("BRL Invoice UE Error", 'Could not find tab "E-Document" tab on Invoice transaction');
        }
    };
    exports.createEDocCertificationSubtab = createEDocCertificationSubtab;
    var saveSeriesDocumentNumber = function (context) {
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        if (eDocumentCategoryId) {
            var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
            if (isServicesCategory) {
                (0, exports.increaseSeriesDocumentNumber)(context, isServicesCategory, transaction_1.TransactionFields.RpsNumber);
            }
            else {
                (0, exports.increaseSeriesDocumentNumber)(context, isServicesCategory, transaction_1.TransactionFields.CertifiedDocumentNumber);
            }
        }
    };
    exports.saveSeriesDocumentNumber = saveSeriesDocumentNumber;
    var increaseSeriesDocumentNumber = function (context, isServicesCategory, numberFieldId) {
        var documentNumberValue = context.newRecord.getValue({ fieldId: numberFieldId });
        if (!documentNumberValue) {
            var seriesId = (0, transactionUserEventLib_1.getTaxAuthoritySeriesData)(context, isServicesCategory);
            if (seriesId) {
                (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, numberFieldId, transaction_1.InvoiceRecordType);
            }
        }
    };
    exports.increaseSeriesDocumentNumber = increaseSeriesDocumentNumber;
    var resetDocumentNumber = function (context) {
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        if (eDocumentCategoryId) {
            var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
            var resetSeriesFieldId = null;
            var resetNumberFieldId = null;
            if (isServicesCategory) {
                resetSeriesFieldId = transaction_1.TransactionFields.CertifiedDocumentSeries;
                resetNumberFieldId = transaction_1.TransactionFields.CertifiedDocumentNumber;
            }
            else {
                resetSeriesFieldId = transaction_1.TransactionFields.RpsSeries;
                resetNumberFieldId = transaction_1.TransactionFields.RpsNumber;
            }
            context.newRecord.setValue({ fieldId: resetSeriesFieldId, value: null, ignoreFieldChange: true });
            context.newRecord.setValue({ fieldId: resetNumberFieldId, value: null, ignoreFieldChange: true });
        }
    };
    exports.resetDocumentNumber = resetDocumentNumber;
    var fillDefaultValues = function (newRecord) {
        var eDocReturnMessage = newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentReturnMessage });
        if (!eDocReturnMessage) {
            newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
            });
        }
        var eDocStatus = newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (!eDocStatus) {
            newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentStatus,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
            });
        }
        var gnreEdocStatus = newRecord.getValue({ fieldId: transaction_1.TransactionFields.GnreEDocumentStatus });
        if (!gnreEdocStatus) {
            newRecord.setValue({
                fieldId: transaction_1.TransactionFields.GnreEDocumentStatus,
                value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
            });
        }
    };
    exports.fillDefaultValues = fillDefaultValues;
    var fillEDocumentCategoryBySubsidiary = function (context) {
        if (context.type === context.UserEventType.CREATE) {
            var eDocumentCategoryValue = context.newRecord.getValue(transaction_1.TransactionFields.EDocumentCategory);
            if (!eDocumentCategoryValue) {
                (0, transactionLib_1.setEDocumentCategoryBySubsidiary)(context.newRecord, runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE ? transaction_1.TransactionCustpageFields.EDocumentCategory : transaction_1.TransactionFields.EDocumentCategory);
            }
        }
    };
    exports.fillEDocumentCategoryBySubsidiary = fillEDocumentCategoryBySubsidiary;
    var hideRpsFields = function (context) {
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries]);
    };
    exports.hideRpsFields = hideRpsFields;
    var toggleRpsNumberDisabled = function (newRecord) {
        var eDocStatus = newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if (eDocStatus) {
            var disable = !(0, invoiceEntity_1.isInvoiceEditable)(eDocStatus);
            (0, fieldUtilsLib_1.setFieldsDisabled)([transaction_1.TransactionFields.RpsNumber], disable, newRecord);
        }
    };
    exports.toggleRpsNumberDisabled = toggleRpsNumberDisabled;
    var disabledRpsAndCertifiedDocumentFields = function (context) {
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.CertifiedDocumentNumber], true, context.form);
    };
    exports.disabledRpsAndCertifiedDocumentFields = disabledRpsAndCertifiedDocumentFields;
    var updateRpsDate = function (newRecord) {
        var eDocStatus = newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if ((0, invoiceEntity_1.isInvoiceEditable)(eDocStatus)) {
            var currentDate = format.parse({
                value: new Date(),
                type: format.Type.DATE
            });
            newRecord.setValue({ fieldId: transaction_1.TransactionFields.RpsDate, value: currentDate });
        }
    };
    exports.updateRpsDate = updateRpsDate;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [
            transaction_1.TransactionFields.RpsNumber,
            transaction_1.TransactionFields.RpsDate,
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
            transaction_1.TransactionFields.EDocumentBulkNumber,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.ReferencedElectronicInvoice,
            transaction_1.TransactionFields.GnreEDocumentStatus,
            transaction_1.TransactionFields.GnreEDocumentReturnMessage,
            transaction_1.TransactionFields.GnrePdfFile,
            transaction_1.TransactionFields.GnreXmlFile,
            transaction_1.TransactionFields.GnreReturnRecord,
            transaction_1.TransactionEIFields.CertifiedEDocument,
            transaction_1.TransactionEIFields.GeneratedPdfDocument
        ];
        (0, fieldUtilsLib_1.setFieldsAsNull)(newRecord, fieldIds);
        (0, exports.fillDefaultValues)(newRecord);
    };
    exports.clearEDocValues = clearEDocValues;
    /**
     * Adds the Create Goods Return button if applicable
     * @param context {EntryPoints.UserEvent.beforeLoadContext} the beforeLoad context
     */
    var addGoodsReturnButton = function (context) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        var eDocumentStatus = (0, transactionEntity_1.getEDocumentStatus)(context.newRecord.id);
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        if (eDocumentCategoryId) {
            var isGoodsCategory = !(0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
            if (eDocumentStatus == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified && context.type == context.UserEventType.VIEW && isGoodsCategory) {
                var cloneScriptId = (0, fileEntity_1.getFileIdByName)("brl_cs_invoice.js");
                context.form.clientScriptFileId = cloneScriptId;
                var goodsReturnButton = context.form.addButton({
                    id: GOODS_RETURN_BUTTON_ID,
                    label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.RETURN_GOODS_BUTTON_LABEL),
                    functionName: "createGoodsReturn(".concat(context.newRecord.id, ")")
                });
                goodsReturnButton.isHidden = (0, transactionEntity_1.hasNotCanceledGoodsReturn)(context.newRecord.id.toString());
            }
        }
    };
    exports.addGoodsReturnButton = addGoodsReturnButton;
    /**
     * Hides the Access Key transaction body field
     * @param form
     */
    var hideAccessKeyTransactionBodyField = function (form) {
        var accessKeyField = form.getField({
            id: transaction_1.TransactionFields.AccessKey
        });
        if (accessKeyField) {
            accessKeyField.updateDisplayType({
                displayType: serverWidget_1.FieldDisplayType.HIDDEN
            });
        }
    };
    exports.hideAccessKeyTransactionBodyField = hideAccessKeyTransactionBodyField;
    var setEDocumentCategoryValue = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT || context.type == context.UserEventType.COPY) {
                context.newRecord.setValue({
                    fieldId: transaction_1.TransactionFields.EDocumentCategory,
                    value: context.newRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory)
                });
            }
        }
    };
    exports.setEDocumentCategoryValue = setEDocumentCategoryValue;
    var setupInstallmentFields = function (context) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        var installmentSubList = context.form.getSublist({
            id: installment_1.InstallmentsSublistId
        });
        if (installmentSubList) {
            (0, transactionUserEventLib_1.addPaymentFileStatusField)(installmentSubList);
            addBankSlipUrlField(installmentSubList);
            var paymentFileStatusMapping = (0, paymentFileStatusEntity_1.getPaymentFileStatusExternalIdMapping)();
            var deliveryFileStatusMapping = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileStatusMappingByTransactionTypeAndId)(context.newRecord.type, context.newRecord.id);
            var installmentBankSlipUrlMap = (0, installmentEntity_1.getInstallmentBankSlipUrlsMapByTransactionId)(context.newRecord.id);
            for (var i = 0; i < installmentSubList.lineCount; i++) {
                var paymentFileStatus = installmentSubList.getSublistValue({
                    id: installment_1.InstallmentFields.PaymentFileStatus,
                    line: i
                });
                if (isBankSlipAvailableForDownload(paymentFileStatusMapping[paymentFileStatus])) {
                    var installmentNumber = installmentSubList.getSublistValue({
                        id: installment_1.QueryInstallmentFields.InstallmentNumber,
                        line: i
                    });
                    var bankSlipUrl = installmentBankSlipUrlMap[installmentNumber];
                    if (bankSlipUrl) {
                        installmentSubList.setSublistValue({
                            id: installment_1.InstallmentFields.BankSlipDownload,
                            line: i,
                            value: bankSlipUrl
                        });
                    }
                }
                (0, transactionUserEventLib_1.setPaymentFileStatusValue)(context, deliveryFileStatusMapping, i);
            }
        }
    };
    exports.setupInstallmentFields = setupInstallmentFields;
    var setupCnabPaymentBankSlipField = function (context) {
        var paymentFileStatus = context.newRecord.getValue({
            fieldId: transaction_1.TransactionCnabPaymentFields.PaymentFileStatus
        });
        var paymentFileStatusMapping = (0, paymentFileStatusEntity_1.getPaymentFileStatusExternalIdMapping)();
        if (isBankSlipAvailableForDownload(paymentFileStatusMapping[paymentFileStatus])) {
            addCnabPaymentBankSlipUrlField(context);
            var bankSlipFileId = context.newRecord.getValue({
                fieldId: transaction_1.TransactionFields.BankSlipFileId
            });
            if (bankSlipFileId) {
                context.newRecord.setValue({
                    fieldId: transaction_1.TransactionCnabPaymentCustpageFields.BankSlipDownload,
                    value: (0, fileDAO_1.queryFileUrlFromId)(bankSlipFileId)
                });
            }
        }
    };
    exports.setupCnabPaymentBankSlipField = setupCnabPaymentBankSlipField;
    var setCfopValueInBillablesSublist = function (context, sublistId) {
        var _a;
        if (context.type === context.UserEventType.EDIT) {
            var lineCount = (_a = context.newRecord.getLineCount({
                sublistId: sublistId
            })) !== null && _a !== void 0 ? _a : 0;
            for (var line = 0; line < lineCount; line++) {
                var applyValue = context.newRecord.getSublistValue({
                    sublistId: sublistId,
                    fieldId: transaction_1.TransactionBillablesFields.Apply,
                    line: line
                });
                if (applyValue) {
                    var cfopResaleValue = context.newRecord.getSublistValue({
                        fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId),
                        sublistId: sublistId,
                        line: line
                    });
                    context.newRecord.setSublistValue({
                        fieldId: transaction_1.TransactionItemFields.CFOP,
                        sublistId: sublistId,
                        value: cfopResaleValue,
                        line: line
                    });
                    var docBillable = context.newRecord.getSublistValue({
                        fieldId: transaction_1.TransactionBillablesFields.Doc,
                        sublistId: sublistId,
                        line: line
                    });
                    var lineBillable = context.newRecord.getSublistValue({
                        fieldId: transaction_1.TransactionBillablesFields.Line,
                        sublistId: sublistId,
                        line: line
                    });
                    context.newRecord.setSublistValue({
                        fieldId: transaction_1.TransactionBillablesFields.UniqueKey,
                        sublistId: sublistId,
                        value: "".concat(docBillable, "-").concat(lineBillable),
                        line: line
                    });
                }
            }
        }
    };
    exports.setCfopValueInBillablesSublist = setCfopValueInBillablesSublist;
    var setupBillablesFields = function (context, sublistId) {
        var _a;
        if (context.type === context.UserEventType.EDIT) {
            var billableSublist = context.form.getSublist({ id: sublistId });
            if (billableSublist) {
                var cfopCodeSaleFieldId = (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId);
                var cfopCodeSaleField = billableSublist.addField({
                    id: cfopCodeSaleFieldId,
                    label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_TRAN_L_CFOP_CODE_SALE_LABEL),
                    type: serverWidget_1.FieldType.SELECT
                });
                (0, exports.addOutgoingCFOPOptions)(cfopCodeSaleField);
                var lineCount = (_a = context.newRecord.getLineCount({ sublistId: sublistId })) !== null && _a !== void 0 ? _a : 0;
                var billableItems = (0, transactionEntity_1.getBillableByTransactionLine)(context.newRecord.id);
                for (var line = 0; line < lineCount; line++) {
                    var docBillable = context.newRecord.getSublistValue({
                        sublistId: sublistId,
                        fieldId: transaction_1.TransactionBillablesFields.Doc,
                        line: line
                    });
                    var lineBillable = context.newRecord.getSublistValue({
                        sublistId: sublistId,
                        fieldId: transaction_1.TransactionBillablesFields.Line,
                        line: line
                    });
                    if (billableItems === null || billableItems === void 0 ? void 0 : billableItems["".concat(docBillable, "-").concat(lineBillable)]) {
                        context.newRecord.setSublistValue({
                            fieldId: cfopCodeSaleFieldId,
                            sublistId: sublistId,
                            value: billableItems["".concat(docBillable, "-").concat(lineBillable)],
                            line: line
                        });
                    }
                }
            }
        }
    };
    exports.setupBillablesFields = setupBillablesFields;
    var addOutgoingCFOPOptions = function (field) {
        var allCfops = (0, cfopEntity_1.getAllCfopsSorted)();
        field.addSelectOption({
            text: "",
            value: "",
            isSelected: false
        });
        if (allCfops) {
            for (var _i = 0, allCfops_1 = allCfops; _i < allCfops_1.length; _i++) {
                var cfop = allCfops_1[_i];
                if ((0, cfopEntity_1.isOutgoingCfop)(cfop.code)) {
                    field.addSelectOption({
                        text: cfop.name,
                        value: cfop.id.toString()
                    });
                }
            }
        }
    };
    exports.addOutgoingCFOPOptions = addOutgoingCFOPOptions;
    var addBankSlipUrlField = function (subList) {
        var urlField = subList.addField({
            id: installment_1.InstallmentFields.BankSlipDownload,
            type: serverWidget_1.FieldType.URL,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_BANK_SLIP_DOWNLOAD)
        });
        urlField.linkText = "Download";
    };
    var addCnabPaymentBankSlipUrlField = function (context) {
        var urlField = context.form.addField({
            id: transaction_1.TransactionCnabPaymentCustpageFields.BankSlipDownload,
            type: serverWidget_1.FieldType.URL,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_BANK_SLIP_DOWNLOAD)
        });
        urlField.linkText = "Download";
        urlField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_BANK_SLIP_DOWNLOAD_HELP) });
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionCnabPaymentFields.Fine, [transaction_1.TransactionCnabPaymentCustpageFields.BankSlipDownload], true);
    };
    var isBankSlipAvailableForDownload = function (paymentFileStatusScriptId) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return false;
        return paymentFileStatusScriptId === paymentFileStatus_1.PaymentFileStatusValues.Registered || paymentFileStatusScriptId === paymentFileStatus_1.PaymentFileStatusValues.Paid;
    };
    var positionCnabFieldsInOrder = function (context) {
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionCnabPaymentFields.PaymentMethod, [
            transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation,
            transaction_1.TransactionCnabPaymentFields.DeliveryFile,
            transaction_1.TransactionCnabPaymentFields.PaymentFileStatus,
            transaction_1.TransactionCnabPaymentFields.PixTransferMethod,
            transaction_1.TransactionCnabPaymentFields.PixKey
        ], true);
    };
    exports.positionCnabFieldsInOrder = positionCnabFieldsInOrder;
    var disableCnabIfTermIsInInstallments = function (context) {
        if (context.type === context.UserEventType.EDIT) {
            var termId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
            if ((0, transactionLib_1.isThereInstallment)(termId)) {
                transaction_1.InvoiceCnab400and750Fields.forEach(function (fieldName) {
                    context.form.getField({ id: fieldName }).updateDisplayType({ displayType: serverWidget.FieldDisplayType.DISABLED });
                });
            }
        }
    };
    exports.disableCnabIfTermIsInInstallments = disableCnabIfTermIsInInstallments;
    var disableFineAndDailyInterestFields = function (context) {
        var termId = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        if (!(0, transactionLib_1.isThereInstallment)(termId)) {
            var paymentFileStatus = (0, paymentFileStatusEntity_1.getPaymentFileStatusById)(context.newRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.PaymentFileStatus }));
            if ((paymentFileStatus === null || paymentFileStatus === void 0 ? void 0 : paymentFileStatus.scriptId) !== paymentFileStatus_1.PaymentFileStatusValues.ReadyforGeneration && (paymentFileStatus === null || paymentFileStatus === void 0 ? void 0 : paymentFileStatus.scriptId) !== paymentFileStatus_1.PaymentFileStatusValues.Rejected) {
                (0, formUtilsLib_1.updateDisplayFieldsIfExist)(context.form, [transaction_1.TransactionCnabPaymentFields.Fine, transaction_1.TransactionCnabPaymentFields.DailyInterest], serverWidget_1.FieldDisplayType.DISABLED);
            }
        }
    };
    var setFineAndDailyInterestFieldsFromTerm = function (context) {
        if ((context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) &&
            runtime_2.Runtime.getExecutionContext() !== runtime_1.ContextType.USER_INTERFACE) {
            var termData = (0, termEntity_1.getTermData)(context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms }));
            if (!(termData === null || termData === void 0 ? void 0 : termData.installment)) {
                if (context.type === context.UserEventType.CREATE) {
                    setFineAndInterestIfEmpty(context, termData);
                }
                else if (context.type === context.UserEventType.EDIT) {
                    setFineAndInterestIfTermChanged(context, termData);
                }
            }
            else {
                setFineAndInterestEmpty(context);
            }
        }
    };
    function setFineAndInterestIfEmpty(context, termData) {
        var fineFieldValue = context.newRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.Fine });
        var dailyInterestFieldValue = context.newRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.DailyInterest });
        if (!fineFieldValue) {
            context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.Fine, value: termData ? termData.fine : "" });
        }
        if (!dailyInterestFieldValue) {
            context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.DailyInterest, value: termData ? termData.dailyInterest : "" });
        }
    }
    function setFineAndInterestIfTermChanged(context, termData) {
        var _a;
        var oldTerm = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        var newTerm = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        if (oldTerm !== newTerm) {
            context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.Fine, value: termData ? termData.fine : "" });
            context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.DailyInterest, value: termData ? termData.dailyInterest : "" });
        }
    }
    function setFineAndInterestEmpty(context) {
        context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.Fine, value: "" });
        context.newRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.DailyInterest, value: "" });
    }
    function handlePaymentMethodSublistField(form) {
        (0, formUtilsLib_1.updateSublistFieldLabelIfExist)(form, installment_1.InstallmentsSublistId, installment_1.InstallmentFields.PaymentMethod, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SUBSTITUTE_PAYMENT_METHOD_LABEL));
        if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID })) {
            (0, formUtilsLib_1.hideSublistFieldsIfExist)(form, installment_1.InstallmentsSublistId, [installment_1.InstallmentFields.BisPaymentMethod, installment_1.InstallmentFields.BisBarCode]);
        }
    }
    function copyPaymentMethodToBis(context) {
        if (suiteAppInfo.isSuiteAppInstalled({ suiteAppId: constants_1.Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID }) &&
            context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.BisBankAccount })) {
            var installmentsLineCount = context.newRecord.getLineCount({ sublistId: installment_1.InstallmentsSublistId });
            for (var i = 0; i < installmentsLineCount; i++) {
                var paymentMethodId = context.newRecord.getSublistValue({
                    fieldId: installment_1.InstallmentFields.PaymentMethod,
                    line: i,
                    sublistId: installment_1.InstallmentsSublistId
                });
                context.newRecord.setSublistValue({
                    fieldId: installment_1.InstallmentFields.BisPaymentMethod,
                    line: i,
                    sublistId: installment_1.InstallmentsSublistId,
                    value: paymentMethodId
                });
            }
        }
    }
});
