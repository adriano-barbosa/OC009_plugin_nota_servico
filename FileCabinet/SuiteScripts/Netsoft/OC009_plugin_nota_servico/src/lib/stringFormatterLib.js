/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeAllDots = exports.toUpperCase = exports.removeFormatting = exports.padStart = exports.replaceParameters = void 0;
    /**
     * Replaces parameters in input string using the provided parameters key-value pairs. Parameters in input string must be enclosed by brackets - eg.: {COMPANYCODE}
     * @param {string} input The input string which its parameters must be replaced
     * @param {StringParameters} parameters The object containing key-value pairs to be replaced in input string
     * @returns string
     */
    var replaceParameters = function (input, parameters) {
        if (input) {
            for (var param in parameters) {
                var regex = new RegExp("\\{" + param + "\\}", "g");
                input = input.replace(regex, parameters[param]);
            }
        }
        return input;
    };
    exports.replaceParameters = replaceParameters;
    /**
     * Fills a string with content to the left until it reaches the desired length
     * @param {String} str String to be manipulated
     * @param {String} padString Replicated character
     * @param {number} length String total length
     */
    function padStart(str, padString, length) {
        if (str == null) {
            str = "";
        }
        while (str.length < length)
            str = padString + str;
        return str;
    }
    exports.padStart = padStart;
    /**
     * This function removes symbols from CPF/CNPJ/SUFRAMA inputs:
     *
     *  @param {String} value digits
     *  @returns {String} digits without symbols
     */
    function removeFormatting(value) {
        return value === null || value === void 0 ? void 0 : value.trim().replace(/[/.-]/g, "");
    }
    exports.removeFormatting = removeFormatting;
    /**
     * Returns a string formatted in upper case
     * @param {string] value
     * @returns {string}
     */
    var toUpperCase = function (value) {
        return (value === null || value === void 0 ? void 0 : value.toString().toUpperCase()) || "";
    };
    exports.toUpperCase = toUpperCase;
    /**
     * This function removes all dots from string inputs:
     *
     * @param value
     * @returns
     */
    var removeAllDots = function (value) {
        return value ? value === null || value === void 0 ? void 0 : value.replace(/\./g, "") : value;
    };
    exports.removeAllDots = removeAllDots;
});
