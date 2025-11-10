/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "../types/customTransaction", "./dao", "../enum/transactionCustomTypesEnum", "../types/eDocumentCancellation", "../types/fineInterest", "../types/fineInterestPurchase", "../types/goodsReturn", "../types/importBill", "../types/outboundDelivery", "../types/inboundDelivery", "../types/transactionEnablementForCnab"], function (require, exports, query_1, customTransaction_1, dao_1, transactionCustomTypesEnum_1, eDocumentCancellation_1, fineInterest_1, fineInterestPurchase_1, goodsReturn_1, importBill_1, outboundDelivery_1, inboundDelivery_1, transactionEnablementForCnab_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPurchaseTransactionsEnabledForCnab = exports.queryTransactionEnabledForCnabByTransactionId = exports.queryCustomTransactionsNotEnabledForCnabList = void 0;
    var queryCustomTransactionsNotEnabledForCnabList = function (selectedTransactionScriptId) {
        var isSelectedAlias = "isselected";
        //prettier-ignore
        var sql = "SELECT\n             ".concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, ",\n             ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.Name, ",\n             ").concat(selectedTransactionScriptId ?
            "CASE WHEN\n                     ".concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, " = '").concat(selectedTransactionScriptId, "'\n                 THEN 'T'\n                 ELSE 'F'\n                 END as ").concat(isSelectedAlias)
            : "'F' as ".concat(isSelectedAlias), "\n        FROM\n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, "\n        LEFT JOIN ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, " (NOLOCK) ON\n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, " =\n                ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, "\n        WHERE\n            (((").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, " LIKE '").concat(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.SALE, "%'\n                    OR ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, " LIKE '").concat(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE, "%')\n                AND ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.Id, " IS NULL)\n            AND ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, " NOT IN (\n                '").concat(fineInterestPurchase_1.FineInterestPurchaseCustomTransactionType, "',\n                '").concat(inboundDelivery_1.InboundDeliveryCustomTransactionType, "',\n                '").concat(inboundDelivery_1.InboundDeliveryCreditCustomTransactionType, "',\n                '").concat(eDocumentCancellation_1.EDocumentCancellationCustomTransactionType, "',\n                '").concat(fineInterest_1.FineInterestCustomTransactionType, "',\n                '").concat(goodsReturn_1.GoodsReturnCustomTransactionType, "',\n                '").concat(outboundDelivery_1.OutboundDeliveryCustomTransactionType, "',\n                '").concat(importBill_1.ImportBillTransactionType, "'))\n            ").concat(selectedTransactionScriptId
            ? "OR ".concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, " = '").concat(selectedTransactionScriptId, "'")
            : "", "\n        ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var customTransactions = [];
        if (results) {
            for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
                var transaction = results_1[_i];
                customTransactions.push({
                    value: transaction[customTransaction_1.CustomTransactionFields.ScriptId],
                    text: transaction[customTransaction_1.CustomTransactionFields.Name],
                    isSelected: transaction[isSelectedAlias] === "T"
                });
            }
        }
        return customTransactions;
    };
    exports.queryCustomTransactionsNotEnabledForCnabList = queryCustomTransactionsNotEnabledForCnabList;
    var queryTransactionEnabledForCnabByTransactionId = function (transactionScriptId) {
        var sql = "SELECT\n             ".concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.Id, "\n        FROM\n            ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, "\n        WHERE\n            ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, " = '").concat(transactionScriptId, "'\n        ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var recordId = null;
        if (!!results && results.length > 0) {
            recordId = results[0][transactionEnablementForCnab_1.TransactionEnablementForCnabFields.Id];
        }
        return recordId;
    };
    exports.queryTransactionEnabledForCnabByTransactionId = queryTransactionEnabledForCnabByTransactionId;
    var queryPurchaseTransactionsEnabledForCnab = function () {
        var transactions = [];
        var customTransactionId = "customtransactionid";
        var sql = "\n        SELECT\n             ".concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, ",\n             ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.Id, " AS ").concat(customTransactionId, "\n        FROM\n            ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, "\n        JOIN\n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, " ON \n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, " = ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, "\n        WHERE\n            ").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabRecordType, ".").concat(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId, " LIKE '").concat(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE, "%'\n        ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        for (var _i = 0, results_2 = results; _i < results_2.length; _i++) {
            var result = results_2[_i];
            transactions.push("".concat(customTransaction_1.SearchCustomTransactionType.Purchase).concat(result[customTransactionId]));
        }
        return transactions;
    };
    exports.queryPurchaseTransactionsEnabledForCnab = queryPurchaseTransactionsEnabledForCnab;
});
