/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/installmentsLib", "../lib/roundingLib", "../types/term", "../types/termCustomFields", "./dao", "../types/transaction"], function (require, exports, installmentsLib_1, roundingLib_1, term_1, termCustomFields_1, dao_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTermDataByTransactionId = exports.queryTermData = void 0;
    function queryTermData(termId) {
        var termData = null;
        var sqlQuery = "\n         SELECT\n             ".concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, ",\n             ").concat(term_1.TermTable, ".").concat(term_1.TermFields.SplitEvenly, ",\n             ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Installment, ",\n             ").concat(term_1.TermTable, ".").concat(term_1.TermFields.RecurrenceCount, ",\n             ").concat(term_1.TermInstallmentFields.Percentage, ",\n             ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.DailyInterest, " as dailyinterest,\n             ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Fine, " as fine,\n         FROM\n             ").concat(term_1.TermTable, "\n         LEFT JOIN\n             ").concat(term_1.TermInstallmentRecord, " ON ").concat(term_1.TermInstallmentRecord, ".").concat(term_1.TermInstallmentFields.Term, " = ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, "\n         LEFT JOIN\n             ").concat(termCustomFields_1.TermCustomFieldsTable, " (NOLOCK) ON ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Term, " = ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, "\n         WHERE\n             ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, " = ").concat(termId, "\n     ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (results && results.length > 0) {
            var term = results[0];
            termData = {
                id: term[term_1.TermFields.Id],
                installment: term[term_1.TermFields.Installment] === "T",
                splitEvenly: term[term_1.TermFields.SplitEvenly] === "T",
                recurrenceCount: term[term_1.TermFields.RecurrenceCount],
                fine: term["fine"] ? (0, roundingLib_1.multiply)(term["fine"], 100) : 0,
                dailyInterest: term["dailyinterest"] ? (0, roundingLib_1.multiply)(term["dailyinterest"], 100) : 0,
                installments: term[term_1.TermFields.SplitEvenly] === "T" ? createInstallmentsEvenly(term[term_1.TermFields.RecurrenceCount]) : mapInstallments(results)
            };
        }
        return termData;
    }
    exports.queryTermData = queryTermData;
    function queryTermDataByTransactionId(transactionId) {
        if (!transactionId)
            return null;
        var termData = null;
        var sqlQuery = "\n        SELECT\n            ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Terms, ",\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, " AS termid,\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.SplitEvenly, ",\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Installment, ",\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.RecurrenceCount, "\n         FROM\n             ").concat(transaction_1.TransactionTable, " (NOLOCK)\n         LEFT JOIN\n             ").concat(term_1.TermTable, " (NOLOCK) ON ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Terms, "\n         WHERE\n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId, "\n     ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
        if (results && results.length > 0) {
            var term = results[0];
            termData = {
                id: term["termid"],
                installment: term[term_1.TermFields.Installment] === "T",
                splitEvenly: term[term_1.TermFields.SplitEvenly] === "T",
                recurrenceCount: term[term_1.TermFields.RecurrenceCount]
            };
        }
        return termData;
    }
    exports.queryTermDataByTransactionId = queryTermDataByTransactionId;
    function mapInstallments(term) {
        return term.map(function (t) {
            return {
                percentage: t.percentage
            };
        });
    }
    function createInstallmentsEvenly(recurrenceCount) {
        var installments = [];
        var installmentProportionSum = 0;
        var proportionTotal = 1;
        for (var i = 0; i < recurrenceCount; i++) {
            var proportion = (0, roundingLib_1.roundOff)((0, roundingLib_1.divide)(proportionTotal, recurrenceCount), 7);
            installmentProportionSum = (0, roundingLib_1.sum)(installmentProportionSum, proportion);
            installments.push({ percentage: proportion });
        }
        (0, installmentsLib_1.applyDifference)(installments, (0, roundingLib_1.minus)(proportionTotal, installmentProportionSum), "percentage");
        return installments;
    }
});
