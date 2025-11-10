/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/brazilState", "../types/vendor", "../types/vendorTaxSubstitute", "./dao"], function (require, exports, brazilState_1, vendor_1, vendorTaxSubstitute_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryVendorTaxSubstituteByVendorAndState = void 0;
    var queryVendorTaxSubstituteByVendorAndState = function (vendorId, stateId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT \n            ".concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.Id, ",\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.State, ",\n            ").concat(brazilState_1.BrazilStateRecordType, ".").concat(brazilState_1.BrazilStateFields.Name, ",\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.Vendor, ",\n            ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.CompanyName, ",\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.TaxSubstitute, "\n        FROM\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, " (NOLOCK)\n        JOIN\n            ").concat(brazilState_1.BrazilStateRecordType, " ON ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.State, " = ").concat(brazilState_1.BrazilStateRecordType, ".").concat(brazilState_1.BrazilStateFields.Id, "\n        JOIN\n            ").concat(vendor_1.VendorTable, " ON ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.Vendor, " = ").concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.Id, "\n        WHERE\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.State, " = ").concat(stateId, "\n            AND\n            ").concat(vendorTaxSubstitute_1.VendorTaxSubstituteRecordType, ".").concat(vendorTaxSubstitute_1.VendorTaxSubstituteFields.Vendor, " = ").concat(vendorId, "\n        ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][vendorTaxSubstitute_1.VendorTaxSubstituteFields.Id],
                stateId: queryResult[0][vendorTaxSubstitute_1.VendorTaxSubstituteFields.State],
                stateName: queryResult[0][brazilState_1.BrazilStateFields.Name],
                vendorId: queryResult[0][vendorTaxSubstitute_1.VendorTaxSubstituteFields.Vendor],
                vendorName: queryResult[0][vendor_1.VendorFields.CompanyName],
                taxSubstitute: queryResult[0][vendorTaxSubstitute_1.VendorTaxSubstituteFields.TaxSubstitute]
            };
        }
        return null;
    };
    exports.queryVendorTaxSubstituteByVendorAndState = queryVendorTaxSubstituteByVendorAndState;
});
