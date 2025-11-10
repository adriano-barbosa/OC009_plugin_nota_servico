/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../types/transaction", "../../lib/eDocumentFormLib", "../../lib/fieldUtilsLib", "N/ui/message", "N/runtime", "../../translator/translator", "../../const/translationKeys", "../../enum/certifiedEDocumentStatusEnum", "../../runtime/runtime", "../../entity/eDocumentCancellationEntity", "../../lib/formUtilsLib", "../../dao/dao", "../../lib/transactionUserEventLib", "../../entity/transactionEntity", "../../lib/transactionLib", "../../types/eDocumentCancellation"], function (require, exports, transaction_1, eDocumentFormLib_1, fieldUtilsLib_1, message, runtime_1, translator_1, translationKeys_1, certifiedEDocumentStatusEnum_1, runtime_2, eDocumentCancellationEntity_1, formUtilsLib_1, dao_1, transactionUserEventLib_1, transactionEntity_1, transactionLib_1, eDocumentCancellation_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.showCancellationEditingMessage = exports.clearEDocValues = exports.fillDefaultValue = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Invoice Cancel UE Error", 'Could not find tab "E-Document" tab on Invoice transaction', [
                transaction_1.TransactionFields.EDocumentPdfFile,
                transaction_1.TransactionFields.EDocumentXmlFile,
                transaction_1.TransactionFields.EDocumentStatus,
                transaction_1.TransactionFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.CertificationProtocol,
                transaction_1.TransactionFields.EDocumentReturnMessage,
                transaction_1.TransactionFields.CertificationDate
            ]);
            (0, transactionUserEventLib_1.disableOriginCode)(context);
            if (context.type === context.UserEventType.EDIT) {
                (0, exports.showCancellationEditingMessage)(context.newRecord, context.form);
            }
        }
        if (context.type === context.UserEventType.CREATE) {
            (0, exports.fillDefaultValue)(context);
            (0, exports.clearEDocValues)(context.newRecord);
        }
        (0, formUtilsLib_1.disableApplySublistFields)(context.form);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    var fillDefaultValue = function (context) {
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
            value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
        });
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentStatus,
            value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
        });
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.TransactionStatus,
            value: eDocumentCancellation_1.EDocumentCancellationStatusEnum.NotStarted
        });
    };
    exports.fillDefaultValue = fillDefaultValue;
    var clearEDocValues = function (newRecord) {
        var fieldIds = [transaction_1.TransactionFields.CertificationDate];
        (0, fieldUtilsLib_1.setFieldsAsNull)(newRecord, fieldIds);
    };
    exports.clearEDocValues = clearEDocValues;
    var showCancellationEditingMessage = function (record, form) {
        var eDocStatus = record.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        if ((0, eDocumentCancellationEntity_1.isCancellationEditable)(eDocStatus)) {
            var transactionName = (0, transactionLib_1.getTransactionTypeDescription)((0, transactionEntity_1.getTransactionRecordType)(record.getValue({ fieldId: transaction_1.TransactionStandardFields.CreatedFrom })));
            form.addPageInitMessage({
                type: message.Type.WARNING,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCELLATION_NOT_EDITABLE_WARN_BANNER_TITLE, [transactionName]),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CANCELLATION_NOT_EDITABLE_WARN_BANNER_MSG)
            });
        }
        else {
            (0, transactionUserEventLib_1.showEditingWarning)(record, form, eDocumentCancellation_1.EDocumentCancellationCustomTransactionType);
        }
    };
    exports.showCancellationEditingMessage = showCancellationEditingMessage;
});
