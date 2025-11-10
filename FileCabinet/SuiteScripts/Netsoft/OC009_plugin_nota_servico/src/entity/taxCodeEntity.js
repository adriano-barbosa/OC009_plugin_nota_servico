/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/taxCodeDAO", "../lib/sleAPILib"], function (require, exports, taxCodeDAO_1, sleAPILib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isIrrfPjRetidoBrTaxCode = exports.isCsrfRetidoBrTaxCode = exports.getTaxCodesIdByNames = exports.getTaxCodeIdByName = exports.getCsrfIrrjPjTaxCodeMap = void 0;
    function getCsrfIrrjPjTaxCodeMap() {
        return (0, taxCodeDAO_1.queryCsrfIrrjPjTaxCodeMap)();
    }
    exports.getCsrfIrrjPjTaxCodeMap = getCsrfIrrjPjTaxCodeMap;
    function getTaxCodeIdByName(taxCodeName) {
        return (0, taxCodeDAO_1.queryTaxCodeIdByName)(taxCodeName);
    }
    exports.getTaxCodeIdByName = getTaxCodeIdByName;
    function getTaxCodesIdByNames(taxCodeNames) {
        return (0, taxCodeDAO_1.queryTaxCodesIdByNames)(taxCodeNames);
    }
    exports.getTaxCodesIdByNames = getTaxCodesIdByNames;
    function isCsrfRetidoBrTaxCode(taxCodeName) {
        return taxCodeName === sleAPILib_1.TAX_CODES.CSRF_RETIDO_BR || taxCodeName === sleAPILib_1.TAX_CODES.CSRF_RETIDO_COMPRA_BR;
    }
    exports.isCsrfRetidoBrTaxCode = isCsrfRetidoBrTaxCode;
    function isIrrfPjRetidoBrTaxCode(taxCodeName) {
        return taxCodeName === sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_BR || taxCodeName === sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR;
    }
    exports.isIrrfPjRetidoBrTaxCode = isIrrfPjRetidoBrTaxCode;
});
