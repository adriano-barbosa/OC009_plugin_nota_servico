/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../entity/eDocumentCategoryEntity", "../../lib/taxAuthorityLib", "../../lib/transactionClientLib", "../../types/eDocumentCancellation", "../../types/taxAuthority"], function (require, exports, transaction_1, eDocumentCategoryEntity_1, taxAuthorityLib_1, transactionClientLib_1, eDocumentCancellation_1, taxAuthority_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setSendingPreferences = exports.saveRecord = exports.pageInit = void 0;
    function pageInit(context) {
        if (context.mode !== "view") {
            if (!context.currentRecord.getValue(transaction_1.TransactionEIFields.Template)) {
                (0, exports.setSendingPreferences)(context);
            }
        }
    }
    exports.pageInit = pageInit;
    function saveRecord(context) {
        var edocStatus = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus });
        return (0, transactionClientLib_1.validateCertifiedTransactionEdit)(edocStatus, eDocumentCancellation_1.EDocumentCancellationCustomTransactionType);
    }
    exports.saveRecord = saveRecord;
    var setSendingPreferences = function (context) {
        var createdFrom = context.currentRecord.getValue({
            fieldId: transaction_1.TransactionLineStandardFields.CreatedFrom
        });
        var eDocumentCategory = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByTransaction)(createdFrom);
        if (eDocumentCategory) {
            (0, taxAuthorityLib_1.setTaxAuthoritySendingPreferences)(eDocumentCategory.externalId, context, taxAuthority_1.OperationTypeEnum["Cancel"]);
        }
    };
    exports.setSendingPreferences = setSendingPreferences;
});
