/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../types/deliveryJournal", "../../types/transaction", "../../lib/formUtilsLib", "../../runtime/runtime", "../../lib/eDocumentFormLib", "../../lib/transactionUserEventLib", "../../entity/inventoryAdjustmentEntity", "../../entity/transactionEntity", "../../types/cancellationJournal", "../../types/importBill", "../../types/vendorCredit"], function (require, exports, runtime_1, deliveryJournal_1, transaction_1, formUtilsLib_1, runtime_2, eDocumentFormLib_1, transactionUserEventLib_1, inventoryAdjustmentEntity_1, transactionEntity_1, cancellationJournal_1, importBill_1, vendorCredit_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fillDefaultValue = exports.disableEDocCertificationFields = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, eDocumentFormLib_1.createEDocCertificationSubtab)(context, "BRL Cancellation Journal UE Error", 'Could not find tab "E-Document" tab on Cancellation Journal transaction', [
                transaction_1.TransactionFields.EDocumentPdfFile,
                transaction_1.TransactionFields.EDocumentXmlFile,
                transaction_1.TransactionFields.EDocumentStatus,
                transaction_1.TransactionFields.CertifiedDocumentNumber,
                transaction_1.TransactionFields.CertificationProtocol,
                transaction_1.TransactionFields.EDocumentReturnMessage,
                transaction_1.TransactionFields.CertificationDate
            ]);
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [deliveryJournal_1.DeliveryJournalFields.CreatedFrom], true);
            (0, exports.disableEDocCertificationFields)(context);
            if (context.type === context.UserEventType.EDIT) {
                (0, transactionUserEventLib_1.showEditingWarning)(context.newRecord, context.form, cancellationJournal_1.CancellationJournalTransactionType);
            }
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            (0, exports.fillDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, transactionUserEventLib_1.validateCertifiedTransactionEdit)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        var transactionOriginType = (0, transactionEntity_1.getTransactionRecordType)(context.newRecord.getValue({ fieldId: transaction_1.TransactionFields.CreatedFrom }));
        if (transactionOriginType == importBill_1.ImportBillTransactionType || transactionOriginType == vendorCredit_1.VendorCreditRecordType) {
            return;
        }
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            (0, inventoryAdjustmentEntity_1.handleInventoryAdjustment)((0, transactionUserEventLib_1.getInventoryAdjustmentCreationDataFromTransaction)(context.newRecord));
        }
        else if (context.type === context.UserEventType.DELETE) {
            (0, inventoryAdjustmentEntity_1.removeInventoryAdjustment)(context.newRecord.getValue(transaction_1.TransactionStandardFields.Id));
        }
    }
    exports.afterSubmit = afterSubmit;
    var disableEDocCertificationFields = function (context) {
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CertificationDate], true, context.form);
    };
    exports.disableEDocCertificationFields = disableEDocCertificationFields;
    var fillDefaultValue = function (context) {
        context.newRecord.setValue({
            fieldId: transaction_1.TransactionFields.TransactionStatus,
            value: cancellationJournal_1.CancellationJournalStatusEnum.NotStarted
        });
    };
    exports.fillDefaultValue = fillDefaultValue;
});
