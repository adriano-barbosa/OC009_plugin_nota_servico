define(["require", "exports", "../types/transaction", "./dao", "../types/cancellationJournal"], function (require, exports, transaction_1, dao_1, cancellationJournal_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTransactionCustomDataSourceCancelJournalFieldsSuiteQL = exports.doesTransactionHaveEDocumentCancellation = exports.createCancellationJournalRecord = exports.queryCancellationJournalByTransactionId = void 0;
    var queryCancellationJournalByTransactionId = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, "\n                 FROM ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                 WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(transactionId, "\n                     AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(cancellationJournal_1.CancellationJournalTransactionType, "'");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryCancellationJournalByTransactionId = queryCancellationJournalByTransactionId;
    var createCancellationJournalRecord = function (fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(cancellationJournal_1.CancellationJournalTransactionType);
        recordWrapper.create(fieldValues, false, false);
        return recordWrapper;
    };
    exports.createCancellationJournalRecord = createCancellationJournalRecord;
    var doesTransactionHaveEDocumentCancellation = function (transactionId) {
        var cancellationIds = (0, exports.queryCancellationJournalByTransactionId)(transactionId);
        return !!cancellationIds && cancellationIds.length > 0;
    };
    exports.doesTransactionHaveEDocumentCancellation = doesTransactionHaveEDocumentCancellation;
    var queryTransactionCustomDataSourceCancelJournalFieldsSuiteQL = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "SELECT TOP 1\n                        createdfrom.".concat(transaction_1.TransactionFields.Id, ",\n                        createdfrom.").concat(transaction_1.TransactionFields.RecordType, "\n                FROM ").concat(transaction_1.TransactionTable, " as cancel (NOLOCK) \n                INNER JOIN ").concat(transaction_1.TransactionTable, " as createdfrom (NOLOCK) ON (\n                        createdfrom.id = cancel.").concat(transaction_1.TransactionFields.CreatedFrom, ")\n                WHERE cancel.id = ").concat(transactionId);
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryTransactionCustomDataSourceCancelJournalFieldsSuiteQL = queryTransactionCustomDataSourceCancelJournalFieldsSuiteQL;
});
