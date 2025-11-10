/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "./cnabUtilsLib"], function (require, exports, translationKeys_1, cnabUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.evaluateBarcode = exports.evaluateNumericIdentification = exports.isBarcodeValidForTaxOrUtilityBill = exports.isBarcodeNumberValid = exports.BarcodeSizeType = void 0;
    var BarcodeSizeType;
    (function (BarcodeSizeType) {
        BarcodeSizeType[BarcodeSizeType["BarcodeNumber"] = 44] = "BarcodeNumber";
        BarcodeSizeType[BarcodeSizeType["NumericIdentification"] = 47] = "NumericIdentification";
        BarcodeSizeType[BarcodeSizeType["TaxOrUtilityBill"] = 48] = "TaxOrUtilityBill";
    })(BarcodeSizeType = exports.BarcodeSizeType || (exports.BarcodeSizeType = {}));
    /**
     * Evaluates the barcode of the bank slip according to the size of digits
     * @param {string} digits Value to calculate digit
     * @param {boolean} ignoreEmpty skip validation if empty string
     * @returns
     */
    var isBarcodeNumberValid = function (digits, ignoreEmpty) {
        if (ignoreEmpty === void 0) { ignoreEmpty = false; }
        var size = digits.length;
        var valid = false;
        var message;
        if (ignoreEmpty && digits === "") {
            valid = true;
        }
        else if (size == BarcodeSizeType.BarcodeNumber) {
            valid = (0, exports.evaluateBarcode)(digits);
        }
        else if (size === BarcodeSizeType.NumericIdentification) {
            valid = (0, exports.evaluateNumericIdentification)(digits);
        }
        if (!valid) {
            message = getTranslationKeyForInvalidBarcode(size);
        }
        return {
            valid: valid,
            errorMessageTranslationKey: message
        };
    };
    exports.isBarcodeNumberValid = isBarcodeNumberValid;
    /**
     * Evaluates the barcode of the tax or utility bill according to the size of digits
     * @param {string} digits Value to calculate digit
     * @param {boolean} ignoreEmpty skip validation if empty string
     * @returns
     */
    var isBarcodeValidForTaxOrUtilityBill = function (digits, ignoreEmpty) {
        if (ignoreEmpty === void 0) { ignoreEmpty = false; }
        var size = digits.length;
        var valid = false;
        var message;
        if ((ignoreEmpty && digits === "") || size === BarcodeSizeType.TaxOrUtilityBill) {
            valid = true;
        }
        if (!valid) {
            message = translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_SIZE_INVALID_FOR_TAX_OR_UTILITY_BILL;
        }
        return {
            valid: valid,
            errorMessageTranslationKey: message
        };
    };
    exports.isBarcodeValidForTaxOrUtilityBill = isBarcodeValidForTaxOrUtilityBill;
    /**
     * Evaluates digitable line of the bank slip
     * @param digits Value to calculate digit
     * @returns
     */
    var evaluateNumericIdentification = function (digits) {
        var barcode = digits.substring(0, 4) + digits.substring(32, 47) + digits.substring(4, 9) + digits.substring(10, 20) + digits.substring(21, 31);
        var barcodeBlocks = [digits.substring(0, 10), digits.substring(10, 21), digits.substring(21, 32)];
        var isValid = true;
        barcodeBlocks.forEach(function (block) {
            if (block[block.length - 1] != (0, cnabUtilsLib_1.module10)(block.slice(0, -1))) {
                isValid = false;
            }
        });
        if ((0, cnabUtilsLib_1.module11)(barcode.substring(0, 4) + barcode.substring(5, 44), 1, 9) != Number(barcode.substring(4, 5))) {
            isValid = false;
        }
        return isValid;
    };
    exports.evaluateNumericIdentification = evaluateNumericIdentification;
    /**
     * Evaluates barcode of the bank slip
     * @param digits Value to calculate digit
     * @returns
     */
    var evaluateBarcode = function (digits) {
        if ((0, cnabUtilsLib_1.module11)(digits.substring(0, 4) + digits.substring(5, 44), 1, 9) != Number(digits.substring(4, 5))) {
            return false;
        }
        return true;
    };
    exports.evaluateBarcode = evaluateBarcode;
    /**
     * Returns the translation key for the invalid barcode according to the size of the digits
     * @param {number} size length of digits
     * @returns
     */
    function getTranslationKeyForInvalidBarcode(size) {
        var message;
        if (size == BarcodeSizeType.BarcodeNumber || size === BarcodeSizeType.NumericIdentification) {
            message = translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_NUMBER_INVALID;
        }
        else {
            message = translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_SIZE_INVALID;
        }
        return message;
    }
});
