/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../lib/transactionClientLib", "../../types/transaction", "../../lib/taxAuthorityLib", "../../types/cancellationJournal", "../../types/eDocumentCategory", "../../types/taxAuthority"], function (require, exports, transactionClientLib_1, transaction_1, taxAuthorityLib_1, cancellationJournal_1, eDocumentCategory_1, taxAuthority_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setSendingPreferences = exports.saveRecord = exports.pageInit = void 0;
    function pageInit(context) {
        if (context.mode !== "view") {
            (0, exports.setSendingPreferences)(context);
        }
    }
    exports.pageInit = pageInit;
    function saveRecord(context) {
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        return (0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, cancellationJournal_1.CancellationJournalTransactionType);
    }
    exports.saveRecord = saveRecord;
    var setSendingPreferences = function (context) {
        var eDocumentTemplate = context.currentRecord.getValue(transaction_1.TransactionEIFields.Template);
        var eDocumentSendingMethod = context.currentRecord.getValue(transaction_1.TransactionEIFields.SendingMethod);
        if (!eDocumentTemplate && !eDocumentSendingMethod) {
            (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods, context, taxAuthority_1.OperationTypeEnum.Cancel);
        }
    };
    exports.setSendingPreferences = setSendingPreferences;
});
