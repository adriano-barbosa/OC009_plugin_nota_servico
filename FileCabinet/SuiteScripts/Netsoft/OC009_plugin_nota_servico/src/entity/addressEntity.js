/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../dao/addressDAO"], function (require, exports, tslib_1, addressDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSubsidiaryAddressBySubsidiaryId = exports.getPayeeAddressMap = void 0;
    var getPayeeAddressMap = function (ids, hasVendor, hasEmployee) {
        var vendorAddressMap = {};
        var employeeAddressMap = {};
        if (hasVendor) {
            vendorAddressMap = (0, addressDAO_1.queryVendorAddressMapByVendorIds)(ids);
        }
        if (hasEmployee) {
            employeeAddressMap = (0, addressDAO_1.queryEmployeeAddressMapByEmployeeIds)(ids);
        }
        return tslib_1.__assign(tslib_1.__assign({}, vendorAddressMap), employeeAddressMap);
    };
    exports.getPayeeAddressMap = getPayeeAddressMap;
    var getSubsidiaryAddressBySubsidiaryId = function (subsidiaryId) {
        return (0, addressDAO_1.querySubsidiaryAddressBySubsidiaryId)(subsidiaryId);
    };
    exports.getSubsidiaryAddressBySubsidiaryId = getSubsidiaryAddressBySubsidiaryId;
});
