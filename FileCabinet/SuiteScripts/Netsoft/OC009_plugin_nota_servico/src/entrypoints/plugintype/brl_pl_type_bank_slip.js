/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.generateBeneficiaryCode = exports.generateNossoNumero = exports.generateNumericIdentification = exports.generateBarcode = void 0;
    /**
     * Generates a barcode string based on the provided context
     * @param {GenerateBarcodeContext} _context
     * @returns {String} Bar code
     */
    function generateBarcode(_context) {
        return null;
    }
    exports.generateBarcode = generateBarcode;
    /**
     * Generates a numerical identification (previouly known as manual barcode) based on provided context
     * @param {GenerateBarcodeContext} _context
     * @returns {String} Bar code
     */
    function generateNumericIdentification(_context) {
        return null;
    }
    exports.generateNumericIdentification = generateNumericIdentification;
    /**
     * Generates a NossoNumeroContext object based on the provided context
     * @param {BaseCnabPluginContext} _context
     * @returns {NossoNumeroContext} Nosso número
     */
    function generateNossoNumero(_context) {
        return null;
    }
    exports.generateNossoNumero = generateNossoNumero;
    /**
     * Returns the beneficiary code
     * @param {BankingInformation} _bankingInformation
     * @returns {String} Beneficiary code
     */
    function generateBeneficiaryCode(_bankingInformation) {
        return null;
    }
    exports.generateBeneficiaryCode = generateBeneficiaryCode;
});
