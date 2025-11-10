/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/vendorTaxSubstituteDAO"], function (require, exports, vendorTaxSubstituteDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getVendorTaxSubstitute = void 0;
    var getVendorTaxSubstitute = function (vendorId, stateId) {
        return (0, vendorTaxSubstituteDAO_1.queryVendorTaxSubstituteByVendorAndState)(vendorId, stateId);
    };
    exports.getVendorTaxSubstitute = getVendorTaxSubstitute;
});
