define(["require", "exports", "./dao", "../types/dao", "../types/transaction", "../enum/certifiedEDocumentStatusEnum", "../types/outboundDelivery"], function (require, exports, dao_1, dao_2, transaction_1, certifiedEDocumentStatusEnum_1, outboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateOutboundDeliveryTermField = exports.createOutboundDeliveryRecord = exports.queryCertifiedOutboundDeliveryByItemFulfillmentId = exports.queryOutboundDeliveryByItemFulfillmentId = exports.loadOutboundDeliveryTransaction = void 0;
    var loadOutboundDeliveryTransaction = function (transactionId) {
        var wrapper = new dao_1.RecordWrapper(outboundDelivery_1.OutboundDeliveryCustomTransactionType);
        wrapper.load(transactionId, false);
        return wrapper;
    };
    exports.loadOutboundDeliveryTransaction = loadOutboundDeliveryTransaction;
    var queryOutboundDeliveryByItemFulfillmentId = function (itemFulfillmentId) {
        if (!itemFulfillmentId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                  FROM ").concat(transaction_1.TransactionTable, " (NOLOCK) \n                  WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(itemFulfillmentId, "\n                  AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(outboundDelivery_1.OutboundDeliveryCustomTransactionType, "'");
        return new dao_1.QueryWrapper().runSuiteQL(sql).map(function (result) { return result[transaction_1.TransactionStandardFields.Id]; });
    };
    exports.queryOutboundDeliveryByItemFulfillmentId = queryOutboundDeliveryByItemFulfillmentId;
    var queryCertifiedOutboundDeliveryByItemFulfillmentId = function (itemFulfillmentId) {
        if (!itemFulfillmentId)
            return null;
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, "\n                  FROM ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                  JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON\n                        ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, "\n                  WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.CreatedFrom, " = ").concat(itemFulfillmentId, "\n                  AND ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(outboundDelivery_1.OutboundDeliveryCustomTransactionType, "'\n                  AND UPPER(").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(dao_2.CustomListFields.ScriptId, ") = UPPER('").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified, "')");
        return new dao_1.QueryWrapper().runSuiteQL(sql).map(function (result) { return result[transaction_1.TransactionStandardFields.Id]; });
    };
    exports.queryCertifiedOutboundDeliveryByItemFulfillmentId = queryCertifiedOutboundDeliveryByItemFulfillmentId;
    var createOutboundDeliveryRecord = function (fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(outboundDelivery_1.OutboundDeliveryCustomTransactionType);
        recordWrapper.create(fieldValues, true, false);
        return recordWrapper;
    };
    exports.createOutboundDeliveryRecord = createOutboundDeliveryRecord;
    var updateOutboundDeliveryTermField = function (id, termValue) {
        var wrapper = new dao_1.RecordWrapper(outboundDelivery_1.OutboundDeliveryCustomTransactionType);
        wrapper.submitFields(id, [{ id: transaction_1.TransactionFields.Terms, value: termValue }]);
    };
    exports.updateOutboundDeliveryTermField = updateOutboundDeliveryTermField;
});
