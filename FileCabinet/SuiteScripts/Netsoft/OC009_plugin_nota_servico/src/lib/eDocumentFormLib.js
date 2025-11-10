/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/runtime", "N/ui/serverWidget", "../const/translationKeys", "../entity/correctionLetterEntity", "../entity/fileEntity", "../runtime/runtime", "../translator/translator", "./formUtilsLib", "../entity/transactionEntity", "../enum/certifiedEDocumentStatusEnum", "../dao/cancellationJournalDAO", "../entity/eDocumentCategoryEntity", "./taxAuthorityLib", "./centerLib", "./accessKeyLib", "../types/inboundDelivery", "../types/transaction"], function (require, exports, log, runtime_1, serverWidget_1, translationKeys_1, correctionLetterEntity_1, fileEntity_1, runtime_2, translator_1, formUtilsLib_1, transactionEntity_1, certifiedEDocumentStatusEnum_1, cancellationJournalDAO_1, eDocumentCategoryEntity_1, taxAuthorityLib_1, centerLib_1, accessKeyLib_1, inboundDelivery_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.positionGnreEDocFields = exports.createGnreEDocSubtab = exports.shouldDisplayGenerateGnreButton = exports.addGenerateGnreButton = exports.addCancelButton = exports.addCorrectionLetterButton = exports.validateReferencedElectronicInvoice = exports.createSATCashReceiptFieldGroup = exports.createEDocFieldGroup = exports.createEDocCertificationSubtab = exports.createRpsFieldGroup = exports.getRpsSeriesField = exports.showRpsSeriesCustBody = exports.showCertDocSeriesCustBody = exports.getCertDocSeriesField = exports.getTaxAuthoritySeriesListOptions = exports.createCertDocSeriesCustPage = exports.createRpsSeriesCustPage = exports.createSelectCustPage = exports.getEDocumentCategoryValue = exports.createAccessKeyLinkField = exports.createGnreCertificationReturnLinkField = exports.createEDocCertificationReturnLinkField = exports.getEDocumentCategoryOptions = exports.adjustEDocSubtabOrder = exports.createGnreSubtab = exports.createEDocCertSubtab = exports.findEDocumentSubtab = void 0;
    var EI_AUDIT_TRAIL_SUBTAB_ID = "recmachcustrecord_psg_ei_audit_transaction";
    var EDOC_HIDDEN_FIELD = "custpage_brl_edoc_hidden_field";
    var RPS_HIDDEN_FIELD = "custpage_brl_edoc_rps_hidden_field";
    var GNRE_HIDDEN_FIELD = "custpage_brl_gnre_hidden_field";
    var SAT_HIDDEN_FIELD = "custpage_brl_sat_hidden_field";
    var CANCEL_EDOC_BUTTON_ID = "custpage_brl_cancel_inv_btn";
    var GENERATE_GNRE_BUTTON_ID = "custpage_brl_generate_gnre_btn";
    var findEDocumentSubtab = function (form) {
        var tabs = form.getTabs();
        var labelTabMap = ["E-Document", "Documento electrónico", "Documento eletrônico", "Document électronique", "E-Dokument"];
        var customTab = null;
        for (var _i = 0, tabs_1 = tabs; _i < tabs_1.length; _i++) {
            var tab = tabs_1[_i];
            var currentTab = form.getTab({
                id: tab
            });
            if (labelTabMap.indexOf(currentTab.label) != -1) {
                customTab = tab;
                break;
            }
        }
        return customTab;
    };
    exports.findEDocumentSubtab = findEDocumentSubtab;
    var createEDocCertSubtab = function (edocSubtab, form) {
        return form.addSubtab({
            id: transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SUBTAB_EDOC_CERTIFICATION),
            tab: edocSubtab
        });
    };
    exports.createEDocCertSubtab = createEDocCertSubtab;
    var createGnreSubtab = function (edocSubtab, form) {
        return form.addSubtab({
            id: transaction_1.TransactionSubtabs.SUBTAB_GNRE,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBTAB_GNRE),
            tab: edocSubtab
        });
    };
    exports.createGnreSubtab = createGnreSubtab;
    var adjustEDocSubtabOrder = function (edocSubtab, form) {
        if (form.getSubtab({ id: EI_AUDIT_TRAIL_SUBTAB_ID })) {
            form.insertSubtab({
                subtab: edocSubtab,
                nextsub: EI_AUDIT_TRAIL_SUBTAB_ID
            });
        }
    };
    exports.adjustEDocSubtabOrder = adjustEDocSubtabOrder;
    var getEDocumentCategoryOptions = function (eDocumentCategories) {
        return eDocumentCategories === null || eDocumentCategories === void 0 ? void 0 : eDocumentCategories.map(function (option) { return ({ text: option.name, value: option.id }); });
    };
    exports.getEDocumentCategoryOptions = getEDocumentCategoryOptions;
    var createEDocCertificationReturnLinkField = function (context) {
        var eDocCertReturnLink = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentCertificationReturnLink });
        var fieldLink = context.form.addField({
            id: transaction_1.TransactionCustpageFields.EDocumentCertificationReturnLink,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_ECS_RETURN_RECORD_LABEL),
            type: serverWidget_1.FieldType.URL,
            container: transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC
        });
        if (context.type !== context.UserEventType.CREATE) {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
        }
        else {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        }
        fieldLink.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_ECS_RETURN_RECORD_HELP)
        });
        fieldLink.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_ECS_RETURN_RECORD_TEXT);
        fieldLink.defaultValue = eDocCertReturnLink;
        return fieldLink;
    };
    exports.createEDocCertificationReturnLinkField = createEDocCertificationReturnLinkField;
    var createGnreCertificationReturnLinkField = function (context) {
        var gnreCertReturnLink = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.GnreReturnRecord });
        var fieldLink = context.form.addField({
            id: transaction_1.TransactionCustpageFields.GnreCertificationReturnLink,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_GNRE_RET_RCRD_LABEL),
            type: serverWidget_1.FieldType.URL,
            container: transaction_1.TransactionSubtabs.SUBTAB_GNRE
        });
        if (context.type != context.UserEventType.CREATE) {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
        }
        else {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        }
        fieldLink.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_GNRE_RET_RCRD_HELP)
        });
        fieldLink.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_HL_GNRE_RET_RCRD_TEXT);
        fieldLink.defaultValue = gnreCertReturnLink;
        return fieldLink;
    };
    exports.createGnreCertificationReturnLinkField = createGnreCertificationReturnLinkField;
    var createAccessKeyLinkField = function (context) {
        var certifiedEDocumentLink = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CertifiedEDocumentLink });
        var accessKey = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.AccessKey });
        var fieldLink = null;
        if (certifiedEDocumentLink && context.type !== context.UserEventType.EDIT) {
            fieldLink = context.form.addField({
                id: transaction_1.TransactionCustpageFields.CertifiedEDocumentLink,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_T_ACCESS_KEY_LABEL),
                type: serverWidget_1.FieldType.URL,
                container: transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC
            });
            fieldLink.linkText = accessKey;
            fieldLink.defaultValue = certifiedEDocumentLink;
        }
        else {
            fieldLink = context.form.addField({
                id: transaction_1.TransactionCustpageFields.CertifiedEDocumentLink,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_T_ACCESS_KEY_LABEL),
                type: serverWidget_1.FieldType.TEXT,
                container: transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC
            });
            fieldLink.defaultValue = accessKey;
        }
        if (context.type != context.UserEventType.CREATE) {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
        }
        else {
            fieldLink.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        }
        fieldLink.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_T_ACCESS_KEY_HELP)
        });
        return fieldLink;
    };
    exports.createAccessKeyLinkField = createAccessKeyLinkField;
    /**
     * Gets the current e-document category value. If no value is present on custbody field, gets the value form custpage field.
     * @param record The newRecord from context
     * @returns The e-document category value
     */
    var getEDocumentCategoryValue = function (record) {
        var eDocumentCategoryId = record.getValue(transaction_1.TransactionFields.EDocumentCategory);
        if (!eDocumentCategoryId) {
            eDocumentCategoryId = record.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        }
        return eDocumentCategoryId;
    };
    exports.getEDocumentCategoryValue = getEDocumentCategoryValue;
    var createSelectCustPage = function (context, custPageData) {
        var oldValue = context.newRecord.getValue({ fieldId: custPageData.custbodyId });
        var newField = context.form.addField({
            id: custPageData.custpageId,
            label: (0, translator_1.translate)(custPageData.labelTranslationKey),
            type: serverWidget_1.FieldType.SELECT
        });
        newField.setHelpText({
            help: (0, translator_1.translate)(custPageData.helpTranslationKey)
        });
        newField.addSelectOption({
            value: "",
            text: ""
        });
        newField.defaultValue = oldValue;
        return newField;
    };
    exports.createSelectCustPage = createSelectCustPage;
    var createRpsSeriesCustPage = function (context) {
        return (0, exports.createSelectCustPage)(context, {
            custbodyId: transaction_1.TransactionFields.RpsSeries,
            custpageId: transaction_1.TransactionCustpageFields.RpsSeries,
            labelTranslationKey: translationKeys_1.TranslationKeys.BRL_TRAN_L_RPS_SERIES_LABEL,
            helpTranslationKey: translationKeys_1.TranslationKeys.BRL_TRAN_L_RPS_SERIES_HELP
        });
    };
    exports.createRpsSeriesCustPage = createRpsSeriesCustPage;
    var createCertDocSeriesCustPage = function (context) {
        return (0, exports.createSelectCustPage)(context, {
            custbodyId: transaction_1.TransactionFields.CertifiedDocumentSeries,
            custpageId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
            labelTranslationKey: translationKeys_1.TranslationKeys.BRL_TRAN_L_EDOC_SERIES_LABEL,
            helpTranslationKey: translationKeys_1.TranslationKeys.BRL_TRAN_L_EDOC_SERIES_HELP
        });
    };
    exports.createCertDocSeriesCustPage = createCertDocSeriesCustPage;
    var getTaxAuthoritySeriesListOptions = function (record) {
        var subsidiaryId = record.getValue(transaction_1.TransactionFields.Subsidiary);
        var isServicesCategory = false;
        var seriesList = null;
        if (subsidiaryId) {
            seriesList = (0, taxAuthorityLib_1.getTaxAuthoritySeriesWithApi)(subsidiaryId, isServicesCategory);
        }
        return seriesList;
    };
    exports.getTaxAuthoritySeriesListOptions = getTaxAuthoritySeriesListOptions;
    var getCertDocSeriesField = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type !== context.UserEventType.VIEW) {
            return (0, exports.createCertDocSeriesCustPage)(context);
        }
        (0, exports.showCertDocSeriesCustBody)(context);
        return context.form.getField({ id: transaction_1.TransactionFields.CertifiedDocumentSeries });
    };
    exports.getCertDocSeriesField = getCertDocSeriesField;
    var showCertDocSeriesCustBody = function (context) {
        (0, formUtilsLib_1.toggleCustBodyCustPageFieldVisibility)(context.form, transaction_1.TransactionCustpageFields.CertifiedDocumentSeries, transaction_1.TransactionFields.CertifiedDocumentSeries);
    };
    exports.showCertDocSeriesCustBody = showCertDocSeriesCustBody;
    var showRpsSeriesCustBody = function (context) {
        var rpsSeriesField = context.form.getField({ id: transaction_1.TransactionFields.RpsSeries });
        if (rpsSeriesField) {
            rpsSeriesField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.NORMAL });
            var rpsSeriesCustPage = context.form.getField({ id: transaction_1.TransactionCustpageFields.RpsSeries });
            if (rpsSeriesCustPage) {
                rpsSeriesCustPage.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
            }
        }
    };
    exports.showRpsSeriesCustBody = showRpsSeriesCustBody;
    var getRpsSeriesField = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type !== context.UserEventType.VIEW) {
            return (0, exports.createRpsSeriesCustPage)(context);
        }
        (0, exports.showRpsSeriesCustBody)(context);
        return context.form.getField({ id: transaction_1.TransactionFields.RpsSeries });
    };
    exports.getRpsSeriesField = getRpsSeriesField;
    var createRpsFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_RPS, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_RPS_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        var rpsSeries = (0, exports.getRpsSeriesField)(context);
        (0, formUtilsLib_1.createHiddenField)(context.form, RPS_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_RPS);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, RPS_HIDDEN_FIELD, [rpsSeries.id, transaction_1.TransactionFields.RpsNumber, transaction_1.TransactionFields.RpsDate]);
    };
    exports.createRpsFieldGroup = createRpsFieldGroup;
    var createEDocCertificationSubtab = function (context, errorTitle, errorMessage, eDocFieldIds) {
        var edocSubtab = (0, exports.findEDocumentSubtab)(context.form);
        if (edocSubtab) {
            var newEDocCertificationSubtab = (0, exports.createEDocCertSubtab)(edocSubtab, context.form);
            if (context.type != context.UserEventType.CREATE) {
                (0, exports.adjustEDocSubtabOrder)(newEDocCertificationSubtab, context.form);
            }
            (0, exports.createEDocFieldGroup)(context, eDocFieldIds);
        }
        else {
            log.error(errorTitle, errorMessage);
        }
    };
    exports.createEDocCertificationSubtab = createEDocCertificationSubtab;
    var createEDocFieldGroup = function (context, eDocFieldIds) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_EDOC_DETAILS), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, EDOC_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_ID_EDOC);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, EDOC_HIDDEN_FIELD, eDocFieldIds);
    };
    exports.createEDocFieldGroup = createEDocFieldGroup;
    var createSATCashReceiptFieldGroup = function (context, satCashReceiptFieldIds) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, transaction_1.TransactionFieldGroups.FIELD_GROUP_SAT_CASH_RECEIPT, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SAT_CASH_RECEIPT_DETAILS_FIELD_GROUP_LABEL), transaction_1.TransactionSubtabs.SUBTAB_CERTIFICATION_EDOCUMENT);
        (0, formUtilsLib_1.createHiddenField)(context.form, SAT_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_SAT_CASH_RECEIPT);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, SAT_HIDDEN_FIELD, satCashReceiptFieldIds);
    };
    exports.createSATCashReceiptFieldGroup = createSATCashReceiptFieldGroup;
    /**
     * Checks if the transaction reference electronic invoice is valid.
     * If not valid, the function throws an error
     *
     *  @param {Record} newRecord the record to be checked
     */
    var validateReferencedElectronicInvoice = function (newRecord) {
        var refAccessKeys = newRecord.getValue({ fieldId: transaction_1.TransactionFields.ReferencedElectronicInvoice }) || "";
        var accessKeysWithError = refAccessKeys.split(accessKeyLib_1.ACCESS_KEY_LIST_SEPARATOR).filter(function (accessKey) { return !!accessKey && accessKey.length !== 44; });
        if (accessKeysWithError.length) {
            var breakLineForException = "<br/>";
            var hasMoreKeysThanDisplays = accessKeysWithError.length > accessKeyLib_1.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI;
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.REFERENCED_ELECTRONIC_INVOICE_LENGTH_ERROR_MSG, [
                "".concat(breakLineForException) +
                    "".concat(accessKeysWithError.slice(0, accessKeyLib_1.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI).join(breakLineForException)) +
                    breakLineForException +
                    "".concat(hasMoreKeysThanDisplays ? "..." + breakLineForException : "")
            ]);
        }
    };
    exports.validateReferencedElectronicInvoice = validateReferencedElectronicInvoice;
    /**
     * Adds the Create Correction Letter button if applicable
     * @param context {EntryPoints.UserEvent.beforeLoadContext} the beforeLoad context
     */
    var addCorrectionLetterButton = function (context, clientScriptFileName, buttonId) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        var isPostIncomingEDocument = context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (context.type == context.UserEventType.VIEW && (0, correctionLetterEntity_1.isCorrectionLetterAllowed)(context.newRecord.id) && !isPostIncomingEDocument) {
            var clientScriptId = (0, fileEntity_1.getFileIdByName)(clientScriptFileName);
            context.form.clientScriptFileId = clientScriptId;
            context.form.addButton({
                id: buttonId,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CREATE_CORRECTION_LETTER_BUTTON_LABEL),
                functionName: "transformIntoCorrectionLetter(".concat(context.newRecord.id, ")")
            });
        }
    };
    exports.addCorrectionLetterButton = addCorrectionLetterButton;
    /**
     * Adds the Cancel E-Document button if applicable
     * @param context {EntryPoints.UserEvent.beforeLoadContext} the beforeLoad context
     * @param clientScriptFileName {string} name of the client script
     * @param cancellationMethodName {string} name of the cancellation method in the client script
     */
    var addCancelButton = function (context, clientScriptFileName, cancellationMethodName) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        var eDocumentStatus = (0, transactionEntity_1.getEDocumentStatus)(context.newRecord.id);
        if (eDocumentStatus == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified && context.type == context.UserEventType.VIEW) {
            context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)(clientScriptFileName);
            var cancelButton = context.form.addButton({
                id: CANCEL_EDOC_BUTTON_ID,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANCEL_EDOCUMENT_BUTTON_LABEL),
                functionName: getFunctionName(cancellationMethodName, context.newRecord.id, context.newRecord.type)
            });
            cancelButton.isHidden = (0, cancellationJournalDAO_1.doesTransactionHaveEDocumentCancellation)(context.newRecord.id.toString());
        }
    };
    exports.addCancelButton = addCancelButton;
    /**
     * Adds the Generate GNRE button if applicable
     * @param context {EntryPoints.UserEvent.beforeLoadContext} the beforeLoad context
     * @param clientScriptFileName {string} name of the client script
     */
    var addGenerateGnreButton = function (context, clientScriptFileName) {
        if ((0, centerLib_1.isUnsupportedRole)())
            return;
        if ((0, exports.shouldDisplayGenerateGnreButton)(context)) {
            context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)(clientScriptFileName);
            var gnreGenerateContext = {
                transactionId: context.newRecord.id,
                subsidiaryId: context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary }),
                subsidiaryName: context.newRecord.getText({ fieldId: transaction_1.TransactionFields.Subsidiary }),
                transactionType: context.newRecord.type
            };
            context.form.addButton({
                id: GENERATE_GNRE_BUTTON_ID,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_BUTTON_LABEL),
                functionName: "generateGnre(".concat(JSON.stringify(gnreGenerateContext), ")")
            });
        }
    };
    exports.addGenerateGnreButton = addGenerateGnreButton;
    var shouldDisplayGenerateGnreButton = function (context) {
        var eDocumentCategoryId = (0, exports.getEDocumentCategoryValue)(context.newRecord);
        var gnreEDocumentStatus = (0, transactionEntity_1.getGnreEDocumentStatus)(context.newRecord.id);
        return (context.type == context.UserEventType.VIEW &&
            (0, transactionEntity_1.getEDocumentStatus)(context.newRecord.id) == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified &&
            gnreEDocumentStatus !== certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified &&
            gnreEDocumentStatus !== certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification &&
            (0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(eDocumentCategoryId) &&
            (0, transactionEntity_1.transactionHasGnreTaxes)(context.newRecord.id));
    };
    exports.shouldDisplayGenerateGnreButton = shouldDisplayGenerateGnreButton;
    var createGnreEDocSubtab = function (context) {
        var edocSubtab = (0, exports.findEDocumentSubtab)(context.form);
        if (edocSubtab) {
            (0, exports.createGnreSubtab)(edocSubtab, context.form);
            var certificationReturnLink = (0, exports.createGnreCertificationReturnLinkField)(context);
            (0, exports.positionGnreEDocFields)(context, [
                transaction_1.TransactionFields.GnreEDocumentStatus,
                transaction_1.TransactionFields.GnrePdfFile,
                transaction_1.TransactionFields.GnreXmlFile,
                transaction_1.TransactionFields.GnreEDocumentReturnMessage,
                certificationReturnLink.id
            ]);
        }
        else {
            log.error("BRL Invoice UE Error", 'Could not find tab "E-Document" tab on Invoice transaction');
        }
    };
    exports.createGnreEDocSubtab = createGnreEDocSubtab;
    var positionGnreEDocFields = function (context, gnreFieldIds) {
        (0, formUtilsLib_1.createHiddenField)(context.form, GNRE_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionSubtabs.SUBTAB_GNRE);
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, GNRE_HIDDEN_FIELD, gnreFieldIds);
    };
    exports.positionGnreEDocFields = positionGnreEDocFields;
    var getFunctionName = function (methodName, id, transactionType) {
        var functionParameters = ["".concat(id)];
        var transactionsWithSecoundParameter = [inboundDelivery_1.InboundDeliveryCustomTransactionType, inboundDelivery_1.InboundDeliveryCreditCustomTransactionType];
        if (transactionsWithSecoundParameter.indexOf(transactionType) > -1) {
            functionParameters.push("\"".concat(transactionType, "\""));
        }
        return "".concat(methodName, "(").concat(functionParameters.join(", "), ")");
    };
});
