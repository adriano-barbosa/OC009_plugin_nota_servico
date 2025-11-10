/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/format"], function (require, exports, format) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatDateToISODate = exports.formatNumberToBrazilCurrency = exports.parseDateValue = exports.parseCurrencyValue = exports.formatCurrencyValue = void 0;
    /**
     * Formats the value to currency using N/format module
     * @param {number} value The value to be formatted
     * @returns {string} The value formatted
     */
    var formatCurrencyValue = function (value) {
        return format.format({
            type: format.Type.CURRENCY,
            value: value
        });
    };
    exports.formatCurrencyValue = formatCurrencyValue;
    /**
     *
     * Parse the value to currency using N/format module
     * @param {number} value The value to be formatted
     * @returns {string} The value formatted
     */
    var parseCurrencyValue = function (value) {
        return format.parse({
            type: format.Type.CURRENCY,
            value: value
        });
    };
    exports.parseCurrencyValue = parseCurrencyValue;
    /**
     * Parse the value to date using N/format module
     * @param {string} value The value to be formatted
     * @returns {Date} The value formatted
     */
    var parseDateValue = function (value) {
        return format.parse({
            type: format.Type.DATE,
            value: value
        });
    };
    exports.parseDateValue = parseDateValue;
    /**
     * Formats a number into Brazil currency. Example: 1234567.89 => R$ 1.234.567,89
     * @param {number} value The value to be formatted
     * @returns {string} The value formatted
     */
    function formatNumberToBrazilCurrency(value) {
        if (!value && value !== 0)
            return null;
        var valueWithPoints = value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&.");
        var lastPointIndex = valueWithPoints.lastIndexOf(".");
        return "R$ ".concat(valueWithPoints.substring(0, lastPointIndex), ",").concat(valueWithPoints.substring(lastPointIndex + 1));
    }
    exports.formatNumberToBrazilCurrency = formatNumberToBrazilCurrency;
    function formatDateToISODate(date) {
        var day = "0".concat(date.getDate()).slice(-2);
        var month = "0".concat(date.getMonth() + 1).slice(-2);
        var year = date.getFullYear().toString();
        return "".concat(year, "-").concat(month, "-").concat(day);
    }
    exports.formatDateToISODate = formatDateToISODate;
});
