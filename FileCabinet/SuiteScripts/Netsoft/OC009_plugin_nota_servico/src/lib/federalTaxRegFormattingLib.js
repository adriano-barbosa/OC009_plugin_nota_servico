/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./stringFormatterLib"], function (require, exports, stringFormatterLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFormattedFederalRegistration = exports.getDynamicallyFormattedCPF = exports.getDynamicallyFormattedCNPJ = exports.getFormattedCNPJ = exports.getFormattedCPF = void 0;
    var PERIOD = ".";
    var DASH = "-";
    var SLASH = "/";
    /**
     * This function formats the clean CPF (no symbols) to the proper format:
     * XXX.XXX.XXX-XX
     *
     *  @param {String} CPF digits
     *  @returns {String} formatted CPF digits
     */
    function getFormattedCPF(cpfInput) {
        var formattedCPF = null;
        if (Number(cpfInput)) {
            formattedCPF = [cpfInput.substring(0, 3), PERIOD, cpfInput.substring(3, 6), PERIOD, cpfInput.substring(6, 9), DASH, cpfInput.substring(9, 11)].join("");
            formattedCPF = formattedCPF.toString();
        }
        return formattedCPF;
    }
    exports.getFormattedCPF = getFormattedCPF;
    /**
     * This function formats the clean CNPJ (no symbols) to the proper format:
     * XX.XXX.XXX/XXXX-XX
     *
     * @param {String} CNPJ digits
     * @returns {String} formatted CNPJ digits
     */
    function getFormattedCNPJ(cnpjInput) {
        var formattedCNPJ = null;
        if (Number(cnpjInput)) {
            formattedCNPJ = [
                cnpjInput.substring(0, 2),
                PERIOD,
                cnpjInput.substring(2, 5),
                PERIOD,
                cnpjInput.substring(5, 8),
                SLASH,
                cnpjInput.substring(8, 12),
                DASH,
                cnpjInput.substring(12)
            ].join("");
        }
        return formattedCNPJ;
    }
    exports.getFormattedCNPJ = getFormattedCNPJ;
    /**
     * This function dynamically formats the clean CNPJ (no symbols) to the proper format:
     * XX.XXX.XXX/XXXX-XX
     *
     * @param {String} CNPJ digits
     * @returns {String} formatted CNPJ digits
     */
    function getDynamicallyFormattedCNPJ(cnpjInput) {
        var cleanInput = (0, stringFormatterLib_1.removeFormatting)(cnpjInput);
        var formattedValue = null;
        if (Number(cleanInput)) {
            var regexMatch = /(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})/.exec(cnpjInput.replace(/\D/g, ""));
            formattedValue = regexMatch[1];
            if (regexMatch[2].length > 0) {
                formattedValue += "." + regexMatch[2];
            }
            if (regexMatch[3].length > 0) {
                formattedValue += "." + regexMatch[3];
            }
            if (regexMatch[4].length > 0) {
                formattedValue += "/" + regexMatch[4];
            }
            if (regexMatch[5].length > 0) {
                formattedValue += "-" + regexMatch[5];
            }
        }
        return formattedValue;
    }
    exports.getDynamicallyFormattedCNPJ = getDynamicallyFormattedCNPJ;
    /**
     * This function dynamically formats the clean CPF (no symbo
     * ls) to the proper format:
     * XXX.XXX.XXX-XX
     *
     * @param {String} CPF digits
     * @returns {String} formatted CPF digits
     */
    function getDynamicallyFormattedCPF(cpfInput) {
        var cleanInput = (0, stringFormatterLib_1.removeFormatting)(cpfInput);
        var formattedValue = null;
        if (Number(cleanInput)) {
            var regexMatch = /(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})/.exec(cpfInput.replace(/\D/g, ""));
            formattedValue = regexMatch[1];
            if (regexMatch[2].length > 0) {
                formattedValue += "." + regexMatch[2];
            }
            if (regexMatch[3].length > 0) {
                formattedValue += "." + regexMatch[3];
            }
            if (regexMatch[4].length > 0) {
                formattedValue += "-" + regexMatch[4];
            }
        }
        return formattedValue;
    }
    exports.getDynamicallyFormattedCPF = getDynamicallyFormattedCPF;
    /**
     * This function returns a formatted federal tax registration string (CPF or CNPJ depending whether the entity is a person or a company):
     *
     * @param {String} federalRegistration digits
     * @param {boolean} isPerson digits
     * @returns {String} formatted Federal Tax Registration digits
     */
    function getFormattedFederalRegistration(federalRegistration, isPerson) {
        if (isPerson === void 0) { isPerson = false; }
        var cleanValue = (0, stringFormatterLib_1.removeFormatting)(federalRegistration);
        if (isPerson || cleanValue.length == 11) {
            return getDynamicallyFormattedCPF(cleanValue);
        }
        return getDynamicallyFormattedCNPJ(cleanValue);
    }
    exports.getFormattedFederalRegistration = getFormattedFederalRegistration;
});
