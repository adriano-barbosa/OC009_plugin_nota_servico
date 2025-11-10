define(["require", "exports", "../dao/transactionEnablementForCnabDAO"], function (require, exports, transactionEnablementForCnabDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPurchaseTransactionsEnabledForCnab = exports.getTransactionEnabledForCnabByTransactionScriptId = exports.getCustomTransactionsNotEnabledForCnabList = void 0;
    var getCustomTransactionsNotEnabledForCnabList = function (selectedTransactionScriptId) {
        return (0, transactionEnablementForCnabDAO_1.queryCustomTransactionsNotEnabledForCnabList)(selectedTransactionScriptId);
    };
    exports.getCustomTransactionsNotEnabledForCnabList = getCustomTransactionsNotEnabledForCnabList;
    var getTransactionEnabledForCnabByTransactionScriptId = function (transactionScriptId) {
        return (0, transactionEnablementForCnabDAO_1.queryTransactionEnabledForCnabByTransactionId)(transactionScriptId);
    };
    exports.getTransactionEnabledForCnabByTransactionScriptId = getTransactionEnabledForCnabByTransactionScriptId;
    var getPurchaseTransactionsEnabledForCnab = function () {
        return (0, transactionEnablementForCnabDAO_1.queryPurchaseTransactionsEnabledForCnab)();
    };
    exports.getPurchaseTransactionsEnabledForCnab = getPurchaseTransactionsEnabledForCnab;
});
