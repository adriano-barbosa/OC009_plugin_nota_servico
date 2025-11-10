/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum"], function (require, exports, certifiedEDocumentStatusEnum_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEDocumentNumbersGap = exports.filterRejectedTransactions = exports.removeVoidedAndVoidingNumbers = exports.sortEDocNumbers = void 0;
    function sortEDocNumbers(array) {
        return array.sort(function (a, b) {
            if (a.eDocumentNumber < b.eDocumentNumber)
                return -1;
            if (a.eDocumentNumber > b.eDocumentNumber)
                return 1;
            return 0;
        });
    }
    exports.sortEDocNumbers = sortEDocNumbers;
    function removeVoidedAndVoidingNumbers(eDocNumbers, existingNumbers) {
        var eDocNumbersToReturn = [];
        for (var _i = 0, eDocNumbers_1 = eDocNumbers; _i < eDocNumbers_1.length; _i++) {
            var eDocNumber = eDocNumbers_1[_i];
            if (existingNumbers.indexOf(eDocNumber.eDocumentNumber) === -1) {
                eDocNumbersToReturn.push(eDocNumber);
            }
        }
        return eDocNumbersToReturn;
    }
    exports.removeVoidedAndVoidingNumbers = removeVoidedAndVoidingNumbers;
    function filterRejectedTransactions(array) {
        return array.filter(function (item) { return item.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected; });
    }
    exports.filterRejectedTransactions = filterRejectedTransactions;
    function getEDocumentNumbersGap(numbers) {
        var gaps = [];
        for (var i = 1; i < numbers.length; i++) {
            var previous = Number(numbers[i - 1].eDocumentNumber);
            var current = Number(numbers[i].eDocumentNumber);
            var series = numbers[i].series;
            if (current - previous > 1) {
                gaps.push({
                    eDocumentNumber: previous,
                    total: current - previous,
                    series: series
                });
            }
        }
        return generateNumbersGap(gaps);
    }
    exports.getEDocumentNumbersGap = getEDocumentNumbersGap;
    function generateNumbersGap(gaps) {
        var numbersGap = [];
        for (var _i = 0, gaps_1 = gaps; _i < gaps_1.length; _i++) {
            var gap = gaps_1[_i];
            for (var i = 1; i < gap.total; i++) {
                numbersGap.push({
                    eDocumentNumber: gap.eDocumentNumber + i,
                    series: gap.series
                });
            }
        }
        return numbersGap;
    }
});
