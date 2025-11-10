/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "../../types/transaction", "../../lib/eDocumentFormLib", "N/ui/serverWidget", "../../translator/translator", "../../const/translationKeys", "N/runtime", "../../runtime/runtime", "../../const/constants", "../../enum/certifiedEDocumentStatusEnum", "N/ui/message", "../../dao/dao", "../../lib/transactionClientLib", "../../lib/formUtilsLib", "../../types/correctionLetter"], function (require, exports, redirect, transaction_1, eDocumentFormLib_1, serverWidget_1, translator_1, translationKeys_1, runtime_1, runtime_2, constants_1, certifiedEDocumentStatusEnum_1, message_1, dao_1, transactionClientLib_1, formUtilsLib_1, correctionLetter_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.disableEDocCertificationFields = exports.getEntityLabel = exports.isXEditNotContainingField = exports.showCorrectionTextWarning = exports.fillDefaultValue = exports.validateCorrectionTextLength = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var SECOND_HIDDEN_FIELD = "custpage_brl_hidden_field_2";
    var CORRECTION_INFORMATION_FIELD_GROUP_ID = "fldgrp_correction_info";
    var CORRECTION_LETTER_TERMS_FIELD = "custpage_brl_corr_terms";
    // Stryker restore all
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Correction Letter UE Error", 'Could not find tab "E-Document" tab on Correction Letter transaction', [
                transaction_1.TransactionFields.EDocumentStatus,
                transaction_1.TransactionFields.CertificationDate,
                transaction_1.TransactionFields.CertificationProtocol,
                transaction_1.TransactionFields.AccessKey,
                transaction_1.TransactionFields.EDocumentXmlFile,
                transaction_1.TransactionFields.EDocumentReturnMessage,
                transaction_1.TransactionFields.EDocumentPdfFile
            ]);
            (0, exports.disableEDocCertificationFields)(context);
            adjustAndPositionEntityField(context.form, context.newRecord.id);
            adjustAndPositionCorrectionLetterFields(context.form);
            (0, exports.showCorrectionTextWarning)(context.form, context.newRecord);
        }
        if (context.type === context.UserEventType.CREATE) {
            (0, exports.fillDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || (0, exports.isXEditNotContainingField)(context, correctionLetter_1.CorrectionLetterFields.CorrectionText)) {
            return;
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            (0, exports.validateCorrectionTextLength)(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            redirect.toRecord({
                id: context.newRecord.id,
                type: correctionLetter_1.CorrectionLetterCustomTransactionType,
                isEditMode: false
            });
        }
    }
    exports.afterSubmit = afterSubmit;
    function adjustAndPositionEntityField(form, transactionId) {
        var entityField = form.getField({
            id: correctionLetter_1.CorrectionLetterFields.Entity
        });
        if (entityField) {
            entityField.label = (0, exports.getEntityLabel)(transactionId);
            entityField.updateDisplayType({
                displayType: serverWidget_1.FieldDisplayType.DISABLED
            });
        }
        (0, formUtilsLib_1.positionFieldsInOrder)(form, transaction_1.TransactionStandardFields.TransactionId, [correctionLetter_1.CorrectionLetterFields.Entity], true);
    }
    function adjustAndPositionCorrectionLetterFields(form) {
        (0, formUtilsLib_1.createFieldGroup)(form, CORRECTION_INFORMATION_FIELD_GROUP_ID, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_INFORMATION_FIELD_GROUP_LABEL));
        (0, formUtilsLib_1.createHiddenField)(form, SECOND_HIDDEN_FIELD, "Second Hidden Field", CORRECTION_INFORMATION_FIELD_GROUP_ID);
        var termsField = form.addField({
            id: CORRECTION_LETTER_TERMS_FIELD,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_TERMS_LABEL),
            type: serverWidget_1.FieldType.INLINEHTML
        });
        termsField.defaultValue = constants_1.Constants.CORRECTION_LETTER_TERMS;
        termsField.updateLayoutType({
            layoutType: serverWidget_1.FieldLayoutType.OUTSIDEBELOW
        });
        termsField.updateBreakType({
            breakType: serverWidget_1.FieldBreakType.STARTROW
        });
        var correctionTextField = form.getField({
            id: correctionLetter_1.CorrectionLetterFields.CorrectionText
        });
        if (correctionTextField) {
            correctionTextField.isMandatory = true;
            correctionTextField.updateLayoutType({
                layoutType: serverWidget_1.FieldLayoutType.OUTSIDEBELOW
            });
            correctionTextField.updateBreakType({
                breakType: serverWidget_1.FieldBreakType.STARTROW
            });
        }
        (0, formUtilsLib_1.positionFieldsInOrder)(form, SECOND_HIDDEN_FIELD, [
            correctionLetter_1.CorrectionLetterFields.SequenceNumber,
            correctionLetter_1.CorrectionLetterFields.CreatedFrom,
            correctionLetter_1.CorrectionLetterFields.CorrectionText,
            CORRECTION_LETTER_TERMS_FIELD
        ]);
    }
    var validateCorrectionTextLength = function (record) {
        var correctionText = record.getValue(correctionLetter_1.CorrectionLetterFields.CorrectionText) || "";
        if (correctionText.length < 15 || correctionText.length > 1000) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_TEXT_LENGTH_ERRROR_MESSAGE);
        }
    };
    exports.validateCorrectionTextLength = validateCorrectionTextLength;
    var fillDefaultValue = function (context) {
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
            value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
        });
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentStatus,
            value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
        });
    };
    exports.fillDefaultValue = fillDefaultValue;
    var showCorrectionTextWarning = function (form, record) {
        var correctionText = record.getValue(correctionLetter_1.CorrectionLetterFields.CorrectionText);
        if (!correctionText) {
            form.addPageInitMessage({
                type: message_1.Type.WARNING,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_TEXT_MISSING_WARN_BANNER_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_TEXT_MISSING_WARN_BANNER_MSG)
            });
        }
    };
    exports.showCorrectionTextWarning = showCorrectionTextWarning;
    var isXEditNotContainingField = function (context, fieldId) {
        var _a;
        return context.type === context.UserEventType.XEDIT && ((_a = context.newRecord.getFields()) === null || _a === void 0 ? void 0 : _a.indexOf(fieldId)) === -1;
    };
    exports.isXEditNotContainingField = isXEditNotContainingField;
    var getEntityLabel = function (transactionId) {
        return (0, transactionClientLib_1.isCorrectionLetterSourceTransactionPurchase)(transactionId)
            ? (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_VENDOR_LABEL)
            : (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_CUSTOMER_LABEL);
    };
    exports.getEntityLabel = getEntityLabel;
    var disableEDocCertificationFields = function (context) {
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate, transaction_1.TransactionFields.AccessKey], true, context.form);
    };
    exports.disableEDocCertificationFields = disableEDocCertificationFields;
});
