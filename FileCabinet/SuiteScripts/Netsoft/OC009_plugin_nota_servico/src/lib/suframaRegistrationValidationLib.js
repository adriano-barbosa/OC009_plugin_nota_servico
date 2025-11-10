/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./stringFormatterLib"], function (require, exports, stringFormatterLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isSuframaRegistrationValid = void 0;
    /**
     * This function checks for SUFRAMA Registration validity by checking the clean string length and presence of letters
     *
     * @param {String} suframaReg string
     * @returns {Boolean} isValid
     */
    function isSuframaRegistrationValid(suframaReg) {
        var cleanValue = (0, stringFormatterLib_1.removeFormatting)(suframaReg);
        return cleanValue.length == 9 && /\d/.test(cleanValue);
    }
    exports.isSuframaRegistrationValid = isSuframaRegistrationValid;
});
