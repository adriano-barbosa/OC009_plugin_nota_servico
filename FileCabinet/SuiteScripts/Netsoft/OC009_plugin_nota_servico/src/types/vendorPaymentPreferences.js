/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.COMPANY_MAX_PIX_KEYS = exports.INDIVIDUAL_MAX_PIX_KEYS = exports.VendorPaymentPreferencesFields = exports.VendorPaymentPreferencesRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VendorPaymentPreferencesRecordType = "customrecord_brl_vendor_payment_prefer";
    var VendorPaymentPreferencesFields;
    (function (VendorPaymentPreferencesFields) {
        VendorPaymentPreferencesFields["AccountCheckDigit"] = "custrecord_brl_venpaytpref_t_acct_digit";
        VendorPaymentPreferencesFields["AccountNumber"] = "custrecord_brl_venpaytpref_t_acct_number";
        VendorPaymentPreferencesFields["Bank"] = "custrecord_brl_venpaytpref_l_bank";
        VendorPaymentPreferencesFields["BranchCheckDigit"] = "custrecord_brl_venpaytpref_l_branch_dig";
        VendorPaymentPreferencesFields["BranchNumber"] = "custrecord_brl_venpaytpref_t_branch";
        VendorPaymentPreferencesFields["Default"] = "custrecord_brl_venpaytpref_f_default";
        VendorPaymentPreferencesFields["ExternalId"] = "externalid";
        VendorPaymentPreferencesFields["Id"] = "id";
        VendorPaymentPreferencesFields["Name"] = "name";
        VendorPaymentPreferencesFields["PixKey"] = "custrecord_brl_venpaytpref_t_pixkey";
        VendorPaymentPreferencesFields["TypeOfPaymentInformation"] = "custrecord_brl_venpaytpref_l_payt_info";
        VendorPaymentPreferencesFields["TypeOfPixKey"] = "custrecord_brl_venpaytpref_l_pixkey_type";
        VendorPaymentPreferencesFields["Vendor"] = "custrecord_brl_venpaytpref_l_vendor";
    })(VendorPaymentPreferencesFields = exports.VendorPaymentPreferencesFields || (exports.VendorPaymentPreferencesFields = {}));
    exports.INDIVIDUAL_MAX_PIX_KEYS = 5;
    exports.COMPANY_MAX_PIX_KEYS = 20;
});
