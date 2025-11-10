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
        barCode += freeFields(context);
        var dv = (0, cnabUtilsLib_1.module11)(barCode.replace("#", ""), 1, 9);
        return barCode.replace("#", String(dv));
    }
    exports.generateBarcode = generateBarcode;
    function freeFields(context) {
        var freeField = context.bankingInformation.agreementNumberCnab400;
        switch (context.bankingInformation.agreementNumberCnab400.length) {
            case 4:
                freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 7);
                break;
            case 6:
                freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 5);
                break;
            case 7:
                freeField = (0, stringFormatterLib_1.padStart)(freeField, "0", 13);
                freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", 10);
                freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode, "0", 2);
                return freeField;
        }
        freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.branchNumber, "0", 4);
        freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.accountNumber, "0", 8);
        freeField += (0, stringFormatterLib_1.padStart)(context.bankingInformation.billingPortfolioCode, "0", 2);
        return freeField;
    }
    /**
     * Generates a numerical identification (previouly known as manual barcode) based on provided context
     * @param {GenerateBarcodeContext} context
     * @returns {String} Bar code
     */
    function generateNumericIdentification(context) {
        var amount = context.total.replace(/\D/g, "");
        var numericIdentification = [];
        var freeFieldsValue = freeFields(context);
        var barcode = generateBarcode(context);
        var group1 = "";
        group1 += (0, stringFormatterLib_1.padStart)(context.bankCode, "0", 3);
        group1 += CURRENCY;
        group1 += freeFieldsValue.substring(0, 1);
        group1 += DOT;
        group1 += freeFieldsValue.substring(1, 5);
        group1 += (0, cnabUtilsLib_1.module10)(group1.replace(DOT, ""));
        numericIdentification.push(group1);
        var group2 = "";
        group2 += freeFieldsValue.substring(5, 10);
        group2 += DOT;
        group2 += freeFieldsValue.substring(10, 15);
        group2 += (0, cnabUtilsLib_1.module10)(group2.replace(DOT, ""));
        numericIdentification.push(group2);
        var group3 = "";
        group3 += freeFieldsValue.substring(15, 20);
        group3 += DOT;
        group3 += freeFieldsValue.substring(20, 25);
        group3 += (0, cnabUtilsLib_1.module10)(group3.replace(DOT, ""));
        numericIdentification.push(group3);
        var group4 = "";
        group4 += barcode.substring(4, 5);
        numericIdentification.push(group4);
        var group5 = "";
        group5 += (0, stringFormatterLib_1.padStart)(context.expirationFactor.toString(), "0", 4);
        group5 += (0, stringFormatterLib_1.padStart)(amount, "0", 10);
        numericIdentification.push(group5);
        return numericIdentification.join(" ");
    }
    exports.generateNumericIdentification = generateNumericIdentification;
    /**
     * Generates a NossoNumeroContext object based on the provided context
     * @param {BaseCnabPluginContext} context
     * @returns {NossoNumeroContext} Nosso número
     */
    function generateNossoNumero(context) {
        var padStartNossoNumero = 8;
        switch (context.bankingInformation.agreementNumberCnab400.length) {
            case 4:
                padStartNossoNumero = 7;
                break;
            case 6:
                padStartNossoNumero = 5;
                break;
            case 7:
                padStartNossoNumero = 10;
                break;
        }
        return {
            nossoNumero: (0, stringFormatterLib_1.padStart)(context.bankingInformation.currentNossoNumero, "0", padStartNossoNumero),
            nossoNumeroDV: ""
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
});
