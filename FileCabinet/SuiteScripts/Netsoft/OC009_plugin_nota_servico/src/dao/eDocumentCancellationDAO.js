/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/record", "../types/transaction", "../lib/fieldUtilsLib", "./dao", "../types/eDocumentCancellation", "./transactionDAO"], function (require, exports, log, record, transaction_1, fieldUtilsLib_1, dao_1, eDocumentCancellation_1, transactionDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTransactionCustomDataSourceCancelFieldsSuiteQL = exports.queryCancellationByInvoiceId = exports.transformFromSaleTransaction = void 0;
    var transformFromSaleTransaction = function (transactionId, sourceTransactionType) {
        var eDocCancellation = record.transform({
            fromType: sourceTransactionType,
            fromId: transactionId,
            toType: eDocumentCancellation_1.EDocumentCancellationCustomTransactionType,
            isDynamic: false
        });
        var transactionAccountId = (0, transactionDAO_1.queryTransactionAccountId)(transactionId);
        if (transactionAccountId) {
            eDocCancellation.setValue({
                fieldId: transaction_1.TransactionStandardFields.Account,
                value: transactionAccountId
            });
        }
        eDocCancellation.setValue({
            fieldId: transaction_1.TransactionEIFields.GeneratePdf,
            value: false
        });
        eDocCancellation.setValue({
            fieldId: transaction_1.TransactionEIFields.IsDigitallySigned,
            value: false
        });
        (0, fieldUtilsLib_1.setFieldsBlank)(eDocCancellation, [
            // Brazil Localization E-Document fields
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.CancellationDate,
            // Electronic Invoicing fields
            transaction_1.TransactionEIFields.Template,
            transaction_1.TransactionEIFields.Status,
            transaction_1.TransactionEIFields.SendingMethod,
            transaction_1.TransactionEIFields.GeneratedEDocument,
            transaction_1.TransactionEIFields.CertifiedEDocument,
            transaction_1.TransactionEIFields.GeneratedPdfDocument,
            transaction_1.TransactionEIFields.EIContent
        ]);
        return eDocCancellation.save();
    };
    exports.transformFromSaleTransaction = transformFromSaleTransaction;
    var queryCancellationByInvoiceId = function (invoiceId) {
        if (!invoiceId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, "\n                  FROM ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                  INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ")\n                  WHERE ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " = ").concat(invoiceId, " AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(eDocumentCancellation_1.EDocumentCancellationCustomTransactionType, "'");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryCancellationByInvoiceId = queryCancellationByInvoiceId;
    var queryTransactionCustomDataSourceCancelFieldsSuiteQL = function (transactionId) {
        var sql = "SELECT TOP 1\n                        ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ", \n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, "\n                 FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                 INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, ") \n                 WHERE  ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transactionId, " \n                   AND  ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " IS NOT NULL");
        log.debug("queryTransactionCustomDataSourceCancelFieldsSuiteQL sql", sql);
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryTransactionCustomDataSourceCancelFieldsSuiteQL = queryTransactionCustomDataSourceCancelFieldsSuiteQL;
});
