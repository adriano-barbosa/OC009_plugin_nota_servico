/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/transactionEnablementForCnabEntity", "../../types/transactionEnablementForCnab", "N/ui/message", "../../translator/translator", "../../const/translationKeys", "./BannerHandler"], function (require, exports, transactionEnablementForCnabEntity_1, transactionEnablementForCnab_1, message, translator_1, translationKeys_1, BannerHandler_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = void 0;
    var saveRecord = function (context) {
        var transactionScriptId = context.currentRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabCustPageFields.TransactionType);
        var existingRecordId = (0, transactionEnablementForCnabEntity_1.getTransactionEnabledForCnabByTransactionScriptId)(transactionScriptId);
        if (existingRecordId && existingRecordId != context.currentRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.Id)) {
            var transactionName = context.currentRecord.getText(transactionEnablementForCnab_1.TransactionEnablementForCnabCustPageFields.TransactionType);
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.ERROR,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRCNABEN_TRANSACTION_ALREADY_ENABLED_ERROR_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRCNABEN_TRANSACTION_ALREADY_ENABLED_ERROR_MSG, [transactionName])
            });
            return false;
        }
        return true;
    };
    exports.saveRecord = saveRecord;
});
