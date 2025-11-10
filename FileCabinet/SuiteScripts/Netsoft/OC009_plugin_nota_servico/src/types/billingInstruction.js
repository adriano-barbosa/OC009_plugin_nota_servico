/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BillingInstructionFields = exports.BillingInstructionRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BillingInstructionRecordType = "customrecord_brl_billing_instruction";
    var BillingInstructionFields;
    (function (BillingInstructionFields) {
        BillingInstructionFields["Id"] = "id";
        BillingInstructionFields["Code"] = "custrecord_brl_binstr_t_code";
        BillingInstructionFields["Abbreviation"] = "custrecord_brl_binstr_t_abbreviation";
        BillingInstructionFields["Bank"] = "custrecord_brl_binstr_m_bank";
    })(BillingInstructionFields = exports.BillingInstructionFields || (exports.BillingInstructionFields = {}));
});
