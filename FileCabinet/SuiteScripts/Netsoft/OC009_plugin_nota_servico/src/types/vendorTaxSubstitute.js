/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VendorTaxSubstituteFields = exports.VendorTaxSubstituteRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VendorTaxSubstituteRecordType = "customrecord_brl_vendor_tax_subs_reg";
    var VendorTaxSubstituteFields;
    (function (VendorTaxSubstituteFields) {
        VendorTaxSubstituteFields["Id"] = "id";
        VendorTaxSubstituteFields["State"] = "custrecord_brl_vtsbr_l_state";
        VendorTaxSubstituteFields["TaxSubstitute"] = "custrecord_brl_vtsbr_t_tax_substitute";
        VendorTaxSubstituteFields["Vendor"] = "custrecord_brl_vtsbr_l_vendor";
    })(VendorTaxSubstituteFields = exports.VendorTaxSubstituteFields || (exports.VendorTaxSubstituteFields = {}));
});
