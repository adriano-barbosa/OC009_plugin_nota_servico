/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/taxCodeDAO", "../dao/taxMappingDAO"], function (require, exports, taxCodeDAO_1, taxMappingDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTaxCodeNameByTaxCode = exports.getTaxMappingByTaxCode = exports.getAllTaxMapping = void 0;
    function getAllTaxMapping() {
        return (0, taxMappingDAO_1.queryAllTaxMapping)();
    }
    exports.getAllTaxMapping = getAllTaxMapping;
    function getTaxMappingByTaxCode(taxCode, recordId) {
        if (!taxCode)
            return null;
        return (0, taxMappingDAO_1.queryTaxMappingByTaxCode)(taxCode, recordId);
    }
    exports.getTaxMappingByTaxCode = getTaxMappingByTaxCode;
    var getTaxCodeNameByTaxCode = function (taxCode) {
        var standardTaxCodes = (0, taxCodeDAO_1.queryStandardTaxCodes)();
        var taxCodeName = null;
        if (standardTaxCodes) {
            for (var _i = 0, standardTaxCodes_1 = standardTaxCodes; _i < standardTaxCodes_1.length; _i++) {
                var standardTaxCode = standardTaxCodes_1[_i];
                if (standardTaxCode.id == taxCode) {
                    taxCodeName = standardTaxCode.name;
                }
            }
        }
        return taxCodeName;
    };
    exports.getTaxCodeNameByTaxCode = getTaxCodeNameByTaxCode;
});
