/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFormattedSuframaRegistration = void 0;
    var PERIOD = ".";
    var DASH = "-";
    /**
     * This function formats the clean SUFRAMA Registration (no symbols) to the proper format:
     * XX.XXXX.XX-X
     *
     *  @param {String} suframaInput clean input
     *  @returns {String} formatted SUFRAMA Registration
     */
    function getFormattedSuframaRegistration(suframaInput) {
        var formattedCode = "";
        if (Number(suframaInput)) {
            formattedCode = [
                suframaInput.substring(0, 2),
                PERIOD,
                suframaInput.substring(2, 6),
                PERIOD,
                suframaInput.substring(6, 8),
                DASH,
                suframaInput.substring(8, 9)
            ].join("");
            formattedCode = formattedCode.toString();
        }
        return formattedCode;
    }
    exports.getFormattedSuframaRegistration = getFormattedSuframaRegistration;
});
