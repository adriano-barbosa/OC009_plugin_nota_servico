/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/goodsReturnDAO", "../enum/certifiedEDocumentStatusEnum", "../types/cancellationJournal", "./cancellationJournalEntity"], function (require, exports, goodsReturnDAO_1, certifiedEDocumentStatusEnum_1, cancellationJournal_1, cancellationJournalEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeAppliedTransactions = exports.transformGoodsReturn = exports.isGoodsReturnEditable = void 0;
    var isGoodsReturnEditable = function (statusId) {
        var statusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isGoodsReturnEditable = isGoodsReturnEditable;
    var transformGoodsReturn = function (context) {
        if (context.targetRecordType == cancellationJournal_1.CancellationJournalTransactionType) {
            return (0, cancellationJournalEntity_1.transformFromGoodsReturn)(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformGoodsReturn = transformGoodsReturn;
    var removeAppliedTransactions = function (goodsReturnId) {
        if (!goodsReturnId) {
            return;
        }
        (0, goodsReturnDAO_1.removeAppliedTransactionsFromGoodsReturn)(goodsReturnId);
    };
    exports.removeAppliedTransactions = removeAppliedTransactions;
});
