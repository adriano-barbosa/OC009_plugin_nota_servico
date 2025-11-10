/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cancellationJournalDAO", "../dao/transactionDAO", "../translator/translator", "../const/translationKeys", "../lib/transactionLib", "../types/cancellationJournal", "../types/goodsReturn", "../types/importBill", "../types/outboundDelivery", "../types/vendorCredit", "../types/transaction"], function (require, exports, cancellationJournalDAO_1, transactionDAO_1, translator_1, translationKeys_1, transactionLib_1, cancellationJournal_1, goodsReturn_1, importBill_1, outboundDelivery_1, vendorCredit_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionCustomDataSourceCancelJournalFields = exports.createCancellationJournalLines = exports.getCancellationJournalFieldValues = exports.processCancellationQuery = exports.getDeliveryCancellationTransformData = exports.getVendorCreditCancellationTransformData = exports.getImportBillCancellationTransformData = exports.processCancellationLinesData = exports.transformFromVendorCredit = exports.transformFromImportBill = exports.transformFromInboundDelivery = exports.transformFromGoodsReturn = exports.transformFromOutboundDelivery = void 0;
    var transformFromOutboundDelivery = function (transactionId) {
        var journalCancellationLinesData = (0, exports.getDeliveryCancellationTransformData)(transactionId);
        if (!journalCancellationLinesData) {
            return null;
        }
        return (0, exports.processCancellationLinesData)(journalCancellationLinesData, transactionId, outboundDelivery_1.OutboundDeliveryCustomTransactionType);
    };
    exports.transformFromOutboundDelivery = transformFromOutboundDelivery;
    var transformFromGoodsReturn = function (transactionId) {
        var journalCancellationLinesData = (0, exports.getDeliveryCancellationTransformData)(transactionId);
        if (!journalCancellationLinesData) {
            return null;
        }
        var memo = (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_CANCELLATION_JOURNAL_MEMO_MSG, [String(journalCancellationLinesData[0].docNum)]);
        journalCancellationLinesData.forEach(function (line) {
            line.memo = memo;
        });
        return (0, exports.processCancellationLinesData)(journalCancellationLinesData, transactionId, goodsReturn_1.GoodsReturnCustomTransactionType);
    };
    exports.transformFromGoodsReturn = transformFromGoodsReturn;
    var transformFromInboundDelivery = function (transactionId, transactionType) {
        var journalCancellationLinesData = (0, exports.getDeliveryCancellationTransformData)(transactionId);
        if (!journalCancellationLinesData) {
            return null;
        }
        return (0, exports.processCancellationLinesData)(journalCancellationLinesData, transactionId, transactionType);
    };
    exports.transformFromInboundDelivery = transformFromInboundDelivery;
    var transformFromImportBill = function (transactionId) {
        var journalCancellationLinesData = (0, exports.getImportBillCancellationTransformData)(transactionId);
        if (!journalCancellationLinesData) {
            return null;
        }
        return (0, exports.processCancellationLinesData)(journalCancellationLinesData, transactionId, importBill_1.ImportBillTransactionType);
    };
    exports.transformFromImportBill = transformFromImportBill;
    var transformFromVendorCredit = function (transactionId) {
        var journalCancellationLinesData = (0, exports.getVendorCreditCancellationTransformData)(transactionId);
        if (!journalCancellationLinesData) {
            return null;
        }
        return (0, exports.processCancellationLinesData)(journalCancellationLinesData, transactionId, vendorCredit_1.VendorCreditRecordType);
    };
    exports.transformFromVendorCredit = transformFromVendorCredit;
    var processCancellationLinesData = function (journalCancellationLinesData, transactionId, sourceTransactionType) {
        var deliveryCancellationFields = (0, exports.getCancellationJournalFieldValues)(journalCancellationLinesData[0], transactionId, sourceTransactionType);
        var cancellationJournalWrapper = (0, cancellationJournalDAO_1.createCancellationJournalRecord)(deliveryCancellationFields);
        (0, exports.createCancellationJournalLines)(cancellationJournalWrapper.getRecordObj(), journalCancellationLinesData);
        return cancellationJournalWrapper.save();
    };
    exports.processCancellationLinesData = processCancellationLinesData;
    var getImportBillCancellationTransformData = function (transactionId) {
        var queryResult = (0, transactionDAO_1.queryImportBillTransformData)(transactionId);
        if (!queryResult || queryResult.length < 1) {
            return null;
        }
        return (0, exports.processCancellationQuery)(queryResult);
    };
    exports.getImportBillCancellationTransformData = getImportBillCancellationTransformData;
    var getVendorCreditCancellationTransformData = function (transactionId) {
        var queryResult = (0, transactionDAO_1.queryVendorCreditTransformData)(transactionId);
        if (!queryResult || queryResult.length < 1) {
            return null;
        }
        return (0, exports.processCancellationQuery)(queryResult);
    };
    exports.getVendorCreditCancellationTransformData = getVendorCreditCancellationTransformData;
    var getDeliveryCancellationTransformData = function (transactionId) {
        var queryResult = (0, transactionDAO_1.queryDeliveryTransactionTransformData)(transactionId);
        if (!queryResult || queryResult.length < 1) {
            return null;
        }
        return (0, exports.processCancellationQuery)(queryResult);
    };
    exports.getDeliveryCancellationTransformData = getDeliveryCancellationTransformData;
    var processCancellationQuery = function (queryResult) {
        if (queryResult.length == 1) {
            queryResult[0].credit = 0;
            queryResult[0].debit = 0;
            queryResult[0].account = queryResult[0].deliveryTransactionAccount;
            queryResult.push(queryResult[0]);
            return queryResult;
        }
        queryResult.forEach(function (line) {
            if (line.credit > 0) {
                line.debit = line.credit;
                line.credit = null;
            }
            else if (line.debit > 0) {
                line.credit = line.debit;
                line.debit = null;
            }
        });
        return queryResult;
    };
    exports.processCancellationQuery = processCancellationQuery;
    var getCancellationJournalFieldValues = function (journalLine, transactionId, sourceTransactionType) {
        var _a;
        return [
            { id: transaction_1.TransactionFields.CreatedFrom, value: transactionId },
            { id: transaction_1.TransactionFields.Subsidiary, value: journalLine.subsidiary },
            { id: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration, value: journalLine.subsidiaryFederalTaxRegistration },
            { id: transaction_1.TransactionFields.Memo, value: getMemo(sourceTransactionType, (_a = journalLine.docNum) === null || _a === void 0 ? void 0 : _a.toString()) }
        ];
    };
    exports.getCancellationJournalFieldValues = getCancellationJournalFieldValues;
    function getMemo(sourceTransactionType, docNum) {
        if (sourceTransactionType === goodsReturn_1.GoodsReturnCustomTransactionType) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.GOODS_RETURN_CANCELLATION_JOURNAL_MEMO_MSG, [docNum]);
        }
        return (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_CANCELLATION_JOURNAL_MEMO_MSG, [docNum, (0, transactionLib_1.getTransactionTypeDescription)(sourceTransactionType)]);
    }
    var createCancellationJournalLines = function (cancellationRecord, linesData) {
        if (linesData === void 0) { linesData = []; }
        linesData.forEach(function (line, index) {
            cancellationRecord.setSublistValue({
                sublistId: cancellationJournal_1.CancellationJournalSublists.Line,
                line: index,
                fieldId: cancellationJournal_1.CancellationJournalLineSublistFields.Debit,
                value: line.debit
            });
            cancellationRecord.setSublistValue({
                sublistId: cancellationJournal_1.CancellationJournalSublists.Line,
                line: index,
                fieldId: cancellationJournal_1.CancellationJournalLineSublistFields.Credit,
                value: line.credit
            });
            cancellationRecord.setSublistValue({
                sublistId: cancellationJournal_1.CancellationJournalSublists.Line,
                line: index,
                fieldId: cancellationJournal_1.CancellationJournalLineSublistFields.Memo,
                value: line.memo
            });
            cancellationRecord.setSublistValue({
                sublistId: cancellationJournal_1.CancellationJournalSublists.Line,
                line: index,
                fieldId: cancellationJournal_1.CancellationJournalLineSublistFields.Account,
                value: line.account
            });
        });
    };
    exports.createCancellationJournalLines = createCancellationJournalLines;
    var getTransactionCustomDataSourceCancelJournalFields = function (transactionId) {
        return (0, cancellationJournalDAO_1.queryTransactionCustomDataSourceCancelJournalFieldsSuiteQL)(transactionId);
    };
    exports.getTransactionCustomDataSourceCancelJournalFields = getTransactionCustomDataSourceCancelJournalFields;
});
