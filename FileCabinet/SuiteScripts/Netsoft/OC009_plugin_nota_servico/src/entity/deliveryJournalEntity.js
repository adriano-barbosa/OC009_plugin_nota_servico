/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./subsidiaryEntity", "../dao/transactionDAO", "../translator/translator", "../const/translationKeys", "../dao/deliveryJournalDAO", "../lib/transactionLib", "../types/transaction", "../types/deliveryJournal"], function (require, exports, subsidiaryEntity_1, transactionDAO_1, translator_1, translationKeys_1, deliveryJournalDAO_1, transactionLib_1, transaction_1, deliveryJournal_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createJournalLines = exports.getExcludedAccounts = exports.createOutboundDeliveryJournalTransaction = void 0;
    var createOutboundDeliveryJournalTransaction = function (data) {
        var journalLinesCreationData = (0, transactionDAO_1.queryJournalLinesCreationData)(Number(data.transactionId));
        if (!journalLinesCreationData || journalLinesCreationData.length < 1) {
            return;
        }
        var excludedAccounts = (0, exports.getExcludedAccounts)(journalLinesCreationData, data.transactionId);
        var journalLinesToPost = journalLinesCreationData.filter(function (line) { return excludedAccounts.indexOf(line.account) === -1; });
        if (journalLinesToPost.length < 1) {
            return;
        }
        var fieldValues = getDeliveryJournalFieldValues(data, journalLinesToPost[0].docNum);
        var deliveryJournalWrapper = (0, deliveryJournalDAO_1.createDeliveryJournalRecord)(fieldValues);
        (0, exports.createJournalLines)(deliveryJournalWrapper.getRecordObj(), journalLinesToPost);
        deliveryJournalWrapper.save();
    };
    exports.createOutboundDeliveryJournalTransaction = createOutboundDeliveryJournalTransaction;
    var getDeliveryJournalFieldValues = function (data, docNum) {
        var subsidiaryFederalTaxRegistration = (0, subsidiaryEntity_1.getFederalTaxRegistrationBySubsidiaryId)(data.subsidiaryId.toString());
        var transactionName = (0, transactionLib_1.getTransactionTypeDescription)(data.transactionType);
        return [
            { id: transaction_1.TransactionFields.CreatedFrom, value: data.transactionId },
            { id: transaction_1.TransactionFields.Subsidiary, value: data.subsidiaryId },
            { id: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, value: subsidiaryFederalTaxRegistration },
            {
                id: transaction_1.TransactionFields.Memo,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_JOURNAL_MEMO_MSG, [docNum === null || docNum === void 0 ? void 0 : docNum.toString(), transactionName])
            }
        ];
    };
    var getExcludedAccounts = function (journalLines, transactionId) {
        var incomeAccounts = journalLines.map(function (line) { return line.incomeAccount; });
        var uniqueIncomeAccounts = incomeAccounts.filter(function (account, index, list) { return account && list.indexOf(account) === index; });
        var transactionAccountId = (0, transactionDAO_1.queryTransactionAccountId)(transactionId);
        return transactionAccountId ? uniqueIncomeAccounts.concat([transactionAccountId]) : uniqueIncomeAccounts;
    };
    exports.getExcludedAccounts = getExcludedAccounts;
    var createJournalLines = function (journalRecord, journalLines) {
        if (journalLines === void 0) { journalLines = []; }
        journalLines.forEach(function (line, index) {
            journalRecord.setSublistValue({
                sublistId: deliveryJournal_1.DeliveryJournalSublists.Line,
                fieldId: deliveryJournal_1.DeliveryJournalLineSublistFields.Account,
                line: index,
                value: line.account
            });
            journalRecord.setSublistValue({
                sublistId: deliveryJournal_1.DeliveryJournalSublists.Line,
                fieldId: deliveryJournal_1.DeliveryJournalLineSublistFields.Debit,
                line: index,
                value: line.debit
            });
            journalRecord.setSublistValue({
                sublistId: deliveryJournal_1.DeliveryJournalSublists.Line,
                fieldId: deliveryJournal_1.DeliveryJournalLineSublistFields.Credit,
                line: index,
                value: line.credit
            });
            journalRecord.setSublistValue({
                sublistId: deliveryJournal_1.DeliveryJournalSublists.Line,
                fieldId: deliveryJournal_1.DeliveryJournalLineSublistFields.Memo,
                line: index,
                value: line.memo
            });
        });
    };
    exports.createJournalLines = createJournalLines;
});
