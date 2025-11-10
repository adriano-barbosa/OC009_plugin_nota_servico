/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum", "./correctionLetterEntity", "../dao/eDocumentCancellationDAO", "../dao/goodsReturnDAO", "../dao/invoiceDAO", "../types/correctionLetter", "../types/eDocumentCancellation", "../types/goodsReturn"], function (require, exports, certifiedEDocumentStatusEnum_1, correctionLetterEntity_1, eDocumentCancellationDAO, goodsReturnDAO, invoiceDAO_1, correctionLetter_1, eDocumentCancellation_1, goodsReturn_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getInvoiceInstallmentData = exports.transformInvoice = exports.isInvoiceEditable = void 0;
    var isInvoiceEditable = function (statusId) {
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isInvoiceEditable = isInvoiceEditable;
    /**
     * Transforms an invoice into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The invoice transformation context
     */
    var transformInvoice = function (context) {
        if (context.targetRecordType == correctionLetter_1.CorrectionLetterCustomTransactionType) {
            return (0, correctionLetterEntity_1.createFromTransaction)(context.sourceTransactionId);
        }
        else if (context.targetRecordType == eDocumentCancellation_1.EDocumentCancellationCustomTransactionType) {
            return eDocumentCancellationDAO.transformFromSaleTransaction(context.sourceTransactionId, context.sourceTransactionType);
        }
        else if (context.targetRecordType == goodsReturn_1.GoodsReturnCustomTransactionType) {
            return goodsReturnDAO.transformFromInvoice(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformInvoice = transformInvoice;
    var getInvoiceInstallmentData = function (invoiceId, installmentNumber) {
        return (0, invoiceDAO_1.searchInvoiceInstallmentData)(invoiceId, installmentNumber);
    };
    exports.getInvoiceInstallmentData = getInvoiceInstallmentData;
});
