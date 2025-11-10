/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../lib/cnabUtilsLib", "../../lib/stringFormatterLib"], function (require, exports, cnabUtilsLib_1, stringFormatterLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateBeneficiaryCode = exports.generateNossoNumero = exports.generateNumericIdentification = exports.generateBarcode = void 0;
    var DOT = ".";
    var CURRENCY = "9";
    var NINE_FIXED = "9";
    var OTHER_CUSTOMERS = "0";
    var SIMPLES_WITH_REG = "101";
    /**
     * Generates a barcode string based on the provided context
     * @param {GenerateBarcodeContext} context
     * @returns {String} Bar code
     */
    function generateBarcode(context) {
        var barCode = "";
        barCode += (0, stringFormatterLib_1.padStart)(context.bankCode, "0", 3);
        barCode += CURRENCY;
        barCode += "#";
        barCode += (0, stringFormatterLib_1.padStart)(context.expirationFactor, "0", 4);
        barCode += (0, stringFormatterLib_1.padStart)(Number(context.total).toFixed(2).replace(",", "").replace(DOT, ""), "0", 10);
        barCode += NINE_FIXED;
        barCode += generateBeneficiaryCode(context.bankingInformation);
        barCode += generateNossoNumero(context, 13).nossoNumero;
        barCode += OTHER_CUSTOMERS;
        barCode += SIMPLES_WITH_REG;
        var dv = (0, cnabUtilsLib_1.module11)(barCode.replace("#", ""), 1, 9);
        return barCode.replace("#", String(dv));
    }
    exports.generateBarcode = generateBarcode;
    /**
     * Generates a numerical identification (previouly known as manual barcode) based on provided context
     * @param {GenerateBarcodeContext} context
     * @returns {String} Bar code
     */
    function generateNumericIdentification(context) {
        var amount = context.total.replace(/\D/g, "");
        var numericIdentification = [];
        var beneficiaryCode = generateBeneficiaryCode(context.bankingInformation);
        var nossoNumero = generateNossoNumero(context, 13).nossoNumero;
        var barcode = generateBarcode(context);
        var group1 = "";
        group1 += (0, stringFormatterLib_1.padStart)(context.bankCode, "0", 3);
        group1 += CURRENCY;
        group1 += NINE_FIXED;
        group1 += DOT;
        group1 += beneficiaryCode.substring(0, 4);
        group1 += (0, cnabUtilsLib_1.module10)(group1.replace(DOT, ""));
        numericIdentification.push(group1);
        var group2 = "";
        group2 += beneficiaryCode.substring(4, 7);
        group2 += nossoNumero.substring(0, 2);
        group2 += DOT;
        group2 += nossoNumero.substring(2, 7);
        group2 += (0, cnabUtilsLib_1.module10)(group2.replace(DOT, ""));
        numericIdentification.push(group2);
        var group3 = "";
        group3 += nossoNumero.substring(7, 12);
        group3 += DOT;
        group3 += nossoNumero.substring(12, 13);
        group3 += OTHER_CUSTOMERS;
        group3 += SIMPLES_WITH_REG;
        group3 += (0, cnabUtilsLib_1.module10)(group3.replace(DOT, ""));
        numericIdentification.push(group3);
        var group4 = "";
        group4 += barcode.substring(4, 5);
        numericIdentification.push(group4);
        var group5 = "";
        group5 += (0, stringFormatterLib_1.padStart)(context.expirationFactor, "0", 4);
        group5 += (0, stringFormatterLib_1.padStart)(amount, "0", 10);
        numericIdentification.push(group5);
        return numericIdentification.join(" ");
    }
    exports.generateNumericIdentification = generateNumericIdentification;
    /**
     * Generates a NossoNumeroContext object based on the provided banking information
     * @param {BankingInformation} bankingInformation
     * @param {number} padStartZeroLength Zeros a esquerda
     * @returns {NossoNumeroContext} Nosso número
     */
    function generateNossoNumero(context, padStartZeroLength) {
        if (padStartZeroLength === void 0) { padStartZeroLength = 13; }
        var nossoNumero = context.bankingInformation.currentNossoNumero;
        var nossoNumeroDV = (0, cnabUtilsLib_1.module11Santander)(nossoNumero, 1, 9).toString();
        if (nossoNumero.length < 8) {
            nossoNumero += nossoNumeroDV;
        }
        return {
            nossoNumero: (0, stringFormatterLib_1.padStart)(nossoNumero, "0", padStartZeroLength),
            nossoNumeroDV: nossoNumeroDV
        };
    }
    exports.generateNossoNumero = generateNossoNumero;
    /**
     * Returns the beneficiary code
     * @param {BankingInformation} bankingInformation
     * @returns {String} Beneficiary code
     */
    function generateBeneficiaryCode(bankingInformation) {
        return (0, stringFormatterLib_1.padStart)(bankingInformation.beneficiaryCode, "0", 7);
    }
    exports.generateBeneficiaryCode = generateBeneficiaryCode;
});
