/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BankSecurityTypeFields = exports.BankSecurityTypeRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BankSecurityTypeRecordType = "customrecord_brl_bank_sec_type";
    var BankSecurityTypeFields;
    (function (BankSecurityTypeFields) {
        BankSecurityTypeFields["Id"] = "id";
        BankSecurityTypeFields["Name"] = "name";
        BankSecurityTypeFields["Code"] = "custrecord_brl_bnksctp_t_code";
        BankSecurityTypeFields["Abbreviation"] = "custrecord_brl_bnksctp_t_abbreviation";
        BankSecurityTypeFields["Bank"] = "custrecord_brl_bnksctp_m_bank";
    })(BankSecurityTypeFields = exports.BankSecurityTypeFields || (exports.BankSecurityTypeFields = {}));
});
