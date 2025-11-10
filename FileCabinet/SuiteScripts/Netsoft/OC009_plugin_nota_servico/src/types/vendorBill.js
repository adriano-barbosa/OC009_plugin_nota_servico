/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VendorBillCustpageFields = exports.VendorBillTransactionType = exports.VendorBillRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VendorBillRecordType = "vendorbill";
    exports.VendorBillTransactionType = "VendBill";
    // Stryker restore all
    var VendorBillCustpageFields;
    (function (VendorBillCustpageFields) {
        VendorBillCustpageFields["RpsDate"] = "custpage_brl_tran_d_rps_date";
        VendorBillCustpageFields["RpsNumber"] = "custpage_brl_tran_t_rps_num";
        VendorBillCustpageFields["RpsSeries"] = "custpage_brl_tran_t_rps_series";
        VendorBillCustpageFields["AccessKey"] = "custpage_brl_tran_t_access_key";
        VendorBillCustpageFields["EDocumentModel"] = "custpage_brl_tran_t_edoc_model";
        VendorBillCustpageFields["CertifiedDocumentNumber"] = "custpage_brl_tran_t_edoc_number";
        VendorBillCustpageFields["CertifiedDocumentSeries"] = "custpage_brl_tran_t_edoc_series";
        VendorBillCustpageFields["CertificationDate"] = "custpage_brl_tran_d_cert_date";
    })(VendorBillCustpageFields = exports.VendorBillCustpageFields || (exports.VendorBillCustpageFields = {}));
});
