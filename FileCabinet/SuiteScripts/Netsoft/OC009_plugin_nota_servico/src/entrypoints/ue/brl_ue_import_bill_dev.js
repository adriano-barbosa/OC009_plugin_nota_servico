/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/log", "N/runtime", "../../const/translationKeys", "../../dao/dao", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../entity/transactionNatureEntity", "../../enum/certifiedEDocumentStatusEnum", "../../lib/arrayLib", "../../lib/carrierShippingFormLib", "../../lib/eDocumentFormLib", "../../lib/entityFormLib", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../lib/transactionUserEventLib", "../../runtime/runtime", "../../translator/translator", "../../entity/expenseCategoryEntity", "../../entity/internationalTransportationMethodEntity", "../../lib/transactionClientLib", "../../lib/taxAuthorityLib", "../../types/eDocumentCategory", "../../types/expenseCategory", "../../types/importBill", "../../types/internationalTransportationMethod", "../../types/transactionNature"], function (require, exports, log, runtime_1, translationKeys_1, dao_1, transaction_1, eDocumentCategoryEntity_1, transactionNatureEntity_1, certifiedEDocumentStatusEnum_1, arrayLib_1, carrierShippingFormLib_1, eDocumentFormLib_1, entityFormLib_1, fieldUtilsLib_1, formUtilsLib_1, transactionUserEventLib_1, runtime_2, translator_1, expenseCategoryEntity_1, internationalTransportationMethodEntity_1, transactionClientLib_1, taxAuthorityLib_1, eDocumentCategory_1, expenseCategory_1, importBill_1, internationalTransportationMethod_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.clearFieldsWhenCopy = exports.increaseCertifiedDocumentNumber = exports.setupShippingTab = exports.createEDocFieldGroup = exports.setupFields = exports.clearEDocValues = exports.fillDefaultValueWhenCreateOrCopy = exports.createEDocCertificationSubtab = exports.createImportBillFieldGroups = exports.validateAfrmmExpense = exports.isTransportMethodMaritime = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var EDOC_HIDDEN_FIELD = "custpage_brl_edoc_hidden_field";
    var CORRECTION_LETTER_EDOC_BUTTON_ID = "custpage_brl_correction_letter_btn";
    var CLEARANCE_HIDDEN_FIELD = "custpage_brl_clearance_hidden_field";
    var SHIPMENT_HIDDEN_FIELD = "custpage_brl_shipment_hidden_field";
    var SHIPPING_TAB = "custpage_brl_shipping_tab";
    var BILLING_TAB = "billingtab";
    // Stryker restore all
    function beforeLoad(context) {
        (0, exports.clearFieldsWhenCopy)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.setupFields)(context);
            (0, transactionUserEventLib_1.addAssignNewNumberButton)(context, "brl_cs_import_bill.js", transaction_1.TransactionTypes.BrlImportBill);
            (0, eDocumentFormLib_1.addCancelButton)(context, "brl_cs_import_bill.js", "cancelImportBill");
            (0, eDocumentFormLib_1.addCorrectionLetterButton)(context, "brl_cs_import_bill.js", CORRECTION_LETTER_EDOC_BUTTON_ID);
            (0, eDocumentFormLib_1.addGenerateGnreButton)(context, "brl_cs_import_bill.js");
            (0, eDocumentFormLib_1.createGnreEDocSubtab)(context);
            (0, transactionUserEventLib_1.hideOriginCodeOnExpenseList)(context);
            if (context.type === context.UserEventType.EDIT) {
                (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, importBill_1.ImportBillTransactionType);
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, transactionUserEventLib_1.showAssignNewNumberBanner)(context);
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context, transaction_1.TransactionFields.Memo);
        }
        (0, exports.fillDefaultValueWhenCreateOrCopy)(context);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
        (0, eDocumentFormLib_1.validateReferencedElectronicInvoice)(context.newRecord);
        (0, exports.validateAfrmmExpense)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, entityFormLib_1.validateAndSetFederalTaxRegistrationForCNPJ)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionFields.AcquirerFederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_TRANS_ACQUIRER_FED_TAX_REG_ERROR
        });
        (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        (0, transactionUserEventLib_1.setInventoryDetailOriginCode)(context);
        (0, exports.increaseCertifiedDocumentNumber)(context);
        (0, transactionUserEventLib_1.setEDocumentNumberEmptyIfVoided)(context, transaction_1.TransactionTypes.BrlImportBill);
    }
    exports.afterSubmit = afterSubmit;
    var isTransportMethodMaritime = function (record) {
        var transportationMethodId = Number(record.getValue(transaction_1.TransactionFields.InternationalTransportationMethod));
        return (0, internationalTransportationMethodEntity_1.getInternationalTransportationMethodScriptId)(transportationMethodId) === internationalTransportationMethod_1.InternationalTransportationMethodValues.Maritime;
    };
    exports.isTransportMethodMaritime = isTransportMethodMaritime;
    var validateAfrmmExpense = function (record) {
        var afrmmExpenseId = (0, expenseCategoryEntity_1.getExpenseCategoryIdFromScriptId)(expenseCategory_1.ExpenseCategoryValues.AFRMM);
        if ((0, exports.isTransportMethodMaritime)(record) && (0, expenseCategoryEntity_1.getExpenseCategorySublistPosition)(record, afrmmExpenseId) < 0) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.MARITIME_IMPORT_WITHOUT_AFRMM_EXPENSE_ERROR_MSG);
        }
    };
    exports.validateAfrmmExpense = validateAfrmmExpense;
    var createImportBillFieldGroups = function (context) {
        //SHIPMENT
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_SHIPMENT, (0, translator_1.translate)(translationKeys_1.TranslationKeys.FIELD_GROUP_SHIPMENT));
        (0, formUtilsLib_1.createHiddenField)(context.form, SHIPMENT_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_SHIPMENT);
        var shipmentFields = [
            transaction_1.TransactionFields.ModeImport,
            transaction_1.TransactionFields.ImportType,
            transaction_1.TransactionFields.InternationalTransportationMethod,
            transaction_1.TransactionFields.ExporterCode,
            transaction_1.TransactionFields.ForeignManufacturerCode
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, SHIPMENT_HIDDEN_FIELD, shipmentFields);
        //CUSTOMS CLEARANCE
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_CUSTOMS_CLEARANCE, (0, translator_1.translate)(translationKeys_1.TranslationKeys.FIELD_GROUP_CUSTOMS_CLEARANCE));
        (0, formUtilsLib_1.createHiddenField)(context.form, CLEARANCE_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_CUSTOMS_CLEARANCE);
        var clearanceFields = [
            transaction_1.TransactionFields.PlaceClearance,
            transaction_1.TransactionFields.ClearanceDate,
            transaction_1.TransactionFields.AdditionNumber,
            transaction_1.TransactionFields.AdditionSequentialNumber,
            transaction_1.TransactionFields.NumberDrawbackConcessionAct,
            transaction_1.TransactionFields.FCIControlNumber
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, CLEARANCE_HIDDEN_FIELD, clearanceFields);
    };
    exports.createImportBillFieldGroups = createImportBillFieldGroups;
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
            log.error("BRL Import Bill UE Error", 'Could not find tab "E-Document" tab on Import Bill transaction');
        }
    };
    exports.createEDocCertificationSubtab = createEDocCertificationSubtab;
    var fillDefaultValueWhenCreateOrCopy = function (context) {
        var _a;
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            var notStartedStatusMsg = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG);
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
                fieldId: transaction_1.TransactionFields.GnreEDocumentReturnMessage,
                value: notStartedStatusMsg
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.TransactionStatus,
                value: importBill_1.ImportBillTStatusEnum.NotStarted
            });
            context.newRecord.setValue({
                fieldId: transaction_1.TransactionFields.EDocumentCategory,
                value: (_a = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id
            });
            var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalImportacaoBens);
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
        var mainFields = [
            transaction_1.TransactionFields.ImportRegistrationDate,
            transaction_1.TransactionFields.ImportLicenseNumber,
            transaction_1.TransactionFields.ImportDeclarationNumber,
            transaction_1.TransactionFields.ImportDeclarationType
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.DueDate, mainFields);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [transaction_1.TransactionFields.EDocumentCategory, transaction_1.TransactionFields.CreatedFrom]);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Subsidiary, [transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, transaction_1.TransactionFields.AcquirerFederalTaxRegistration, transaction_1.TransactionFields.StateOfTheAcquirer], true);
        (0, exports.createEDocCertificationSubtab)(context);
        (0, exports.createImportBillFieldGroups)(context);
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.EDocumentCategory, transaction_1.TransactionFields.RpsDate, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsSeries]);
        (0, exports.setupShippingTab)(context.form);
        (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, transaction_1.ExpenseSublistId, [
            transaction_1.TransactionItemFields.AdditionNumber,
            transaction_1.TransactionItemFields.AdditionSequentialNumber,
            transaction_1.TransactionItemFields.ForeignManufacturerCode
        ]);
    };
    exports.setupFields = setupFields;
    var createEDocFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_EDOC_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, EDOC_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC);
        var edocSeries = (0, eDocumentFormLib_1.getCertDocSeriesField)(context);
        var edocCertificationReturn = (0, eDocumentFormLib_1.createEDocCertificationReturnLinkField)(context);
        var certifiedEDocumentDetailsFields = [
            edocSeries.id,
            transaction_1.TransactionFields.CertifiedDocumentNumber,
            transaction_1.TransactionFields.EDocumentStatus,
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentReturnMessage,
            transaction_1.TransactionFields.CancellationDate,
            edocCertificationReturn.id,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.ReferencedElectronicInvoice
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, EDOC_HIDDEN_FIELD, certifiedEDocumentDetailsFields);
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate], true, context.form);
    };
    exports.createEDocFieldGroup = createEDocFieldGroup;
    var setupShippingTab = function (form) {
        var shippingTab = form.addTab({ id: SHIPPING_TAB, label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBTAB_SHIPPING) });
        if (form.getTab({ id: BILLING_TAB })) {
            form.insertTab({
                tab: shippingTab,
                nexttab: BILLING_TAB
            });
        }
        (0, carrierShippingFormLib_1.createShippingFieldGroups)(form, SHIPPING_TAB);
    };
    exports.setupShippingTab = setupShippingTab;
    var increaseCertifiedDocumentNumber = function (context) {
        var _a, _b;
        var certifiedDocumentNumber = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentNumber);
        var series = context.newRecord.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var oldSeries = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue(transaction_1.TransactionFields.CertifiedDocumentSeries);
        var eDocStatus = context.newRecord.getValue(transaction_1.TransactionFields.EDocumentStatus);
        if ((0, transactionClientLib_1.isImportBillEditable)(eDocStatus) && (!certifiedDocumentNumber || series !== oldSeries)) {
            var seriesList = (0, eDocumentFormLib_1.getTaxAuthoritySeriesListOptions)(context.newRecord);
            if (seriesList) {
                var seriesId = (_b = (0, arrayLib_1.findObjectByKey)(seriesList, "series", series)) === null || _b === void 0 ? void 0 : _b.id;
                if (seriesId) {
                    (0, taxAuthorityLib_1.incrementSeriesDocumentNumber)(context.newRecord.id, seriesId, transaction_1.TransactionFields.CertifiedDocumentNumber, importBill_1.ImportBillTransactionType);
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
