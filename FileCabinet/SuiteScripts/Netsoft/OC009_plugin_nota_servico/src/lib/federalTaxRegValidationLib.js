/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isFederalTaxRegistrationValid = exports.isCNPJValid = exports.isCPFValid = void 0;
    /**
     * This function checks for CPF validity
     *
     * @param {String} CPF input from user
     * @returns {Boolean} isValid
     */
    function isCPFValid(input) {
        if (input.toString().length != 11) {
            return false;
        }
        var arrValidation = new Array(2);
        var inputCPFstr = input.toString();
        var arrCPF = inputCPFstr.split("");
        //Note: compute 1st verification digit.
        arrValidation[0] =
            1 * arrCPF[0] + 2 * arrCPF[1] + 3 * arrCPF[2] + 4 * arrCPF[3] + 5 * arrCPF[4] + 6 * arrCPF[5] + 7 * arrCPF[6] + 8 * arrCPF[7] + 9 * arrCPF[8];
        arrValidation[0] = arrValidation[0] % 11;
        arrValidation[0] = arrValidation[0] % 10;
        //Note: compute 2nd verification digit.
        arrValidation[1] =
            1 * arrCPF[1] + 2 * arrCPF[2] + 3 * arrCPF[3] + 4 * arrCPF[4] + 5 * arrCPF[5] + 6 * arrCPF[6] + 7 * arrCPF[7] + 8 * arrCPF[8] + 9 * arrValidation[0];
        arrValidation[1] = arrValidation[1] % 11;
        arrValidation[1] = arrValidation[1] % 10;
        //Note: True if verification digits are as expected.
        return arrValidation[0] == arrCPF[9] && arrValidation[1] == arrCPF[10];
    }
    exports.isCPFValid = isCPFValid;
    /**
     * This function checks for CNPJ validity
     *
     * @param {String} CNPJ string
     * @returns {Boolean} isValid
     */
    function isCNPJValid(input) {
        if (input.toString().length != 14) {
            return false;
        }
        var arrValidation = [];
        var inputCNPJArray = input.toString().split("");
        var arrCNPJ = inputCNPJArray.map(function (character) { return Number(character); });
        //Note: compute 1st verification digit.
        arrValidation[0] =
            5 * arrCNPJ[0] +
                4 * arrCNPJ[1] +
                3 * arrCNPJ[2] +
                2 * arrCNPJ[3] +
                9 * arrCNPJ[4] +
                8 * arrCNPJ[5] +
                7 * arrCNPJ[6] +
                6 * arrCNPJ[7] +
                5 * arrCNPJ[8] +
                4 * arrCNPJ[9] +
                3 * arrCNPJ[10] +
                2 * arrCNPJ[11];
        arrValidation[0] = arrValidation[0] % 11;
        if (arrValidation[0] < 2) {
            arrValidation[0] = 0;
        }
        else {
            arrValidation[0] = 11 - arrValidation[0];
        }
        //Note: compute 2nd verification digit.
        arrValidation[1] =
            6 * arrCNPJ[0] +
                5 * arrCNPJ[1] +
                4 * arrCNPJ[2] +
                3 * arrCNPJ[3] +
                2 * arrCNPJ[4] +
                9 * arrCNPJ[5] +
                8 * arrCNPJ[6] +
                7 * arrCNPJ[7] +
                6 * arrCNPJ[8] +
                5 * arrCNPJ[9] +
                4 * arrCNPJ[10] +
                3 * arrCNPJ[11] +
                2 * arrCNPJ[12];
        arrValidation[1] = arrValidation[1] % 11;
        if (arrValidation[1] < 2) {
            arrValidation[1] = 0;
        }
        else {
            arrValidation[1] = 11 - arrValidation[1];
        }
        return arrValidation[0] == arrCNPJ[12] && arrValidation[1] == arrCNPJ[13];
    }
    exports.isCNPJValid = isCNPJValid;
    /**
     * This function checks for CPF or CNPJ validity, depending on whether the entity is a person or a company
     *
     * @param {String} federalRegistration string
     * @param {boolean} isPerson string
     * @returns {Boolean} isValid
     */
    function isFederalTaxRegistrationValid(federalRegistration, isPerson) {
        if (isPerson === void 0) { isPerson = false; }
        if (isPerson || federalRegistration.length == 11) {
            return isCPFValid(federalRegistration);
        }
        return isCNPJValid(federalRegistration);
    }
    exports.isFederalTaxRegistrationValid = isFederalTaxRegistrationValid;
});
