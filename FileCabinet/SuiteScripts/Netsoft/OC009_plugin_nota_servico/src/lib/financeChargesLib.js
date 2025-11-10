/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/termCustomFieldsDAO", "./clientCacheLib", "./dateTimeClientLib", "./roundingLib"], function (require, exports, termCustomFieldsDAO_1, clientCacheLib_1, dateTimeClientLib_1, roundingLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.calculateDailyinterest = exports.calculateFine = exports.calculateFinanceCharges = void 0;
    var termsCache = new clientCacheLib_1.ClientCache();
    /**
     * Calculates the fine and interest charges based on Term configuration
     * @param {number} termId Transaction terms ID
     * @param {number} amount Installment amount
     * @param {string} dueDate Installment due date formatted as YYYY-MM-DD (MM is not the month index here - E.g.: 2022-05-20 is May 20 2022)
     * @returns {FinanceCharges} The fine and interest for the installment
     */
    function calculateFinanceCharges(termId, amount, dueDate) {
        var termData = getTermData(termId);
        var fine = 0;
        var interest = 0;
        if (termData === null || termData === void 0 ? void 0 : termData.fine) {
            fine = (0, exports.calculateFine)(amount, termData.fine);
        }
        if (termData === null || termData === void 0 ? void 0 : termData.dailyinterest) {
            interest = (0, exports.calculateDailyinterest)(amount, termData.dailyinterest, dueDate, new Date());
        }
        var totalAmount = (0, roundingLib_1.sum)(fine, interest);
        return { fine: fine, interest: interest, totalAmount: totalAmount };
    }
    exports.calculateFinanceCharges = calculateFinanceCharges;
    var calculateFine = function (amount, fine) {
        // Amount due x Fines %
        return (0, roundingLib_1.round)((0, roundingLib_1.multiply)(amount, (0, roundingLib_1.divide)(fine, 100)));
    };
    exports.calculateFine = calculateFine;
    var calculateDailyinterest = function (amount, dailyinterest, dueDate, paymentDate) {
        var paymentDateWithoutTime = new Date(paymentDate.getFullYear(), paymentDate.getMonth(), paymentDate.getDate());
        var dueDateFormatted = new Date((0, dateTimeClientLib_1.getYearFromDate)(dueDate), (0, dateTimeClientLib_1.getMonthFromDate)(dueDate) - 1, (0, dateTimeClientLib_1.getDayFromDate)(dueDate));
        var pastDueDays = (0, dateTimeClientLib_1.getDaysDifference)(paymentDateWithoutTime, dueDateFormatted);
        // (Amount due x Interest %) x past due days = Interest amount
        return (0, roundingLib_1.round)((0, roundingLib_1.multiply)((0, roundingLib_1.multiply)(amount, (0, roundingLib_1.divide)(dailyinterest, 100)), pastDueDays));
    };
    exports.calculateDailyinterest = calculateDailyinterest;
    function getTermData(termId) {
        return termsCache.get({
            key: termId.toString(),
            loader: function () { return (0, termCustomFieldsDAO_1.queryTermCustomFieldsByTerm)(termId); }
        });
    }
});
