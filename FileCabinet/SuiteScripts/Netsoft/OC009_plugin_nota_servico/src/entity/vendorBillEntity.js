/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/vendorBillDAO"], function (require, exports, vendorBillDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getVendorBillInstallmentData = exports.hasVendorBillWithAccessKey = void 0;
    var hasVendorBillWithAccessKey = function (vendorBillId, accessKey, federalTaxRegistration) {
        if (!accessKey)
            return false;
        var vendorBill = (0, vendorBillDAO_1.queryVendorBillByAccessKey)(vendorBillId, accessKey, federalTaxRegistration);
        return vendorBill.length > 0;
    };
    exports.hasVendorBillWithAccessKey = hasVendorBillWithAccessKey;
    var getVendorBillInstallmentData = function (vendorBillId, installmentNumber) {
        return (0, vendorBillDAO_1.searchVendorBillInstallmentData)(vendorBillId, installmentNumber);
    };
    exports.getVendorBillInstallmentData = getVendorBillInstallmentData;
});
