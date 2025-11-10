/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum", "./cancellationJournalEntity", "../types/cancellationJournal"], function (require, exports, certifiedEDocumentStatusEnum_1, cancellationJournalEntity_1, cancellationJournal_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transformVendorCredit = exports.isVendorCreditEditable = void 0;
    var isVendorCreditEditable = function (statusId) {
        var statusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isVendorCreditEditable = isVendorCreditEditable;
    /**
     * Transforms an Import Bill into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The transaction transformation context
     */
    var transformVendorCredit = function (context) {
        if (context.targetRecordType == cancellationJournal_1.CancellationJournalTransactionType) {
            return (0, cancellationJournalEntity_1.transformFromVendorCredit)(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformVendorCredit = transformVendorCredit;
});
