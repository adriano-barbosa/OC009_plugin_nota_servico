/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../lib/cnabUtilsLib", "../../lib/stringFormatterLib"], function (require, exports, cnabUtilsLib_1, stringFormatterLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.dacNossoNumeroItau = exports.generateBeneficiaryCode = exports.generateNossoNumero = exports.generateNumericIdentification = exports.generateBarcode = void 0;
    var CURRENCY = "9";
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
        barCode += (0, stringFormatterLib_1.padStart)(Number(context.total).toFixed(2).replace(",", "").replace(".", ""), "0", 10);
        barCode += (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode, "0", 3);
        barCode += (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 8);
        barCode += dacNossoNumeroItau(context);
        barCode += (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber, "0", 4);
        barCode += (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountNumber, "0", 5);
        var module10OfBeneficiaryAgencyAndAccount = (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber, "0", 4) + (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountNumber, "0", 5);
        barCode += (0, cnabUtilsLib_1.module10)(module10OfBeneficiaryAgencyAndAccount);
        barCode += "000";
        var dv = (0, cnabUtilsLib_1.module11)(barCode.replace("#", ""), 1, 9).toString();
        return barCode.replace("#", dv);
    }
    exports.generateBarcode = generateBarcode;
    /**
     * Generates a numerical identification (previouly known as manual barcode) based on provided context
     * @param {GenerateBarcodeContext} context
     * @returns {String} Bar code
     */
    function generateNumericIdentification(context) {
        var amount = context.total.replace(/\D/g, "");
        var barcode = generateBarcode(context);
        var nossoNumero = (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 8);
        var digitableNumber = [];
        var dacNossoNumero = dacNossoNumeroItau(context);
        var accontNumberAndAccountNumberDV = (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountNumber, "0", 5) + (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountCheckDigit.toString(), "0", 1);
        var group1 = "";
        group1 += (0, stringFormatterLib_1.padStart)(context.bankCode, "0", 3);
        group1 += CURRENCY;
        group1 += (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode.substring(0, 1), "0", 1);
        group1 += ".";
        group1 += (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode.substring(1, 3), "0", 2);
        group1 += nossoNumero.substring(0, 2);
        group1 += (0, cnabUtilsLib_1.module10)(group1.replace(".", ""));
        digitableNumber.push(group1);
        var group2 = "";
        group2 += nossoNumero.substring(2, nossoNumero.length - 1);
        group2 += ".";
        group2 += nossoNumero.substring(nossoNumero.length - 1, nossoNumero.length);
        group2 += dacNossoNumero;
        group2 += (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber.substring(0, 3), "0", 3);
        group2 += (0, cnabUtilsLib_1.module10)(group2.replace(".", ""));
        digitableNumber.push(group2);
        var group3 = "";
        group3 += (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber.substring(3, 4), "0", 1);
        group3 += accontNumberAndAccountNumberDV.substring(0, 4);
        group3 += ".";
        group3 += accontNumberAndAccountNumberDV.substring(4, 6);
        group3 += "000";
        group3 += (0, cnabUtilsLib_1.module10)(group3.replace(".", ""));
        digitableNumber.push(group3);
        var group4 = "";
        group4 += barcode.substring(4, 5);
        digitableNumber.push(group4);
        var group5 = "";
        group5 += (0, stringFormatterLib_1.padStart)(context.expirationFactor, "0", 4);
        group5 += (0, stringFormatterLib_1.padStart)(Number(amount).toString(), "0", 10);
        digitableNumber.push(group5);
        return digitableNumber.join(" ");
    }
    exports.generateNumericIdentification = generateNumericIdentification;
    /**
     * Generates a NossoNumeroContext object based on the provided context
     * @param {BaseCnabPluginContext} context
     * @returns {NossoNumeroContext} Nosso número
     */
    function generateNossoNumero(context) {
        var dvNossoNumero = dacNossoNumeroItau(context);
        var portfolioCode = (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode, "0", 3);
        return {
            nossoNumero: portfolioCode + "/" + (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 8) + "-" + dvNossoNumero,
            nossoNumeroDV: dvNossoNumero
        };
    }
    exports.generateNossoNumero = generateNossoNumero;
    /**
     * Returns the beneficiary code
     * @param {BankingInformation} bankingInformation
     * @returns {String} Beneficiary code
     */
    function generateBeneficiaryCode(bankingInformation) {
        return bankingInformation.beneficiaryCode;
    }
    exports.generateBeneficiaryCode = generateBeneficiaryCode;
    /**
     * Returns the DAC after the execution of the MODULO10 algorithm based on the provided context
     * @param {BaseCnabPluginContext} context
     * @returns {String} DAC
     */
    function dacNossoNumeroItau(context) {
        var portfolioExceptions = ["126", "131", "146", "150", "158"];
        var portfolioCode = context.bankingInformation.billingPortfolioCode;
        var dacNossoNumero = "";
        if (portfolioExceptions.indexOf(portfolioCode) == -1) {
            dacNossoNumero =
                (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber, "0", 4) +
                    (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountNumber, "0", 5) +
                    portfolioCode +
                    (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 8);
        }
        else {
            dacNossoNumero = portfolioCode + (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero.toString(), "0", 8);
        }
        return (0, cnabUtilsLib_1.module10)(dacNossoNumero.replace(".", ""));
    }
    exports.dacNossoNumeroItau = dacNossoNumeroItau;
});
