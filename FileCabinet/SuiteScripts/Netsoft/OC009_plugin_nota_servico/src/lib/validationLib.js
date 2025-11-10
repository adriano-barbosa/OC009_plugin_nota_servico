/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkValueIsDigitsOrLettersOnly = exports.checkValueIsDigitsOnly = exports.checkValueIsAccepted = void 0;
    /**
     * Validates if the input is an accepted value
     *
     * @param {string|number} input An input value to be checked
     * @param {any[]} acceptedValues An array containing the accepted values
     * @returns {boolean}
     */
    function checkValueIsAccepted(input, acceptedValues) {
        return acceptedValues.indexOf(input) >= 0;
    }
    exports.checkValueIsAccepted = checkValueIsAccepted;
    /**
     * Validates if the input is digits only
     *
     * @param {string} input An input value to be checked
     * @returns {boolean}
     */
    function checkValueIsDigitsOnly(input) {
        return /^\d+$/.test(input);
    }
    exports.checkValueIsDigitsOnly = checkValueIsDigitsOnly;
    /**
     * Validates if the input is digits or letters only
     *
     * @param {string} input An input value to be checked
     * @returns {boolean}
     */
    function checkValueIsDigitsOrLettersOnly(input) {
        return /^[A-Za-z0-9]*$/.test(input);
    }
    exports.checkValueIsDigitsOrLettersOnly = checkValueIsDigitsOrLettersOnly;
});
