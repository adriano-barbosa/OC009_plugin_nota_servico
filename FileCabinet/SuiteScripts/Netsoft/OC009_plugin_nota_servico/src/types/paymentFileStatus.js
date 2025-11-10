/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PaymentFileStatusValues = exports.PaymentFileStatusFields = exports.PaymentFileStatusList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PaymentFileStatusList = "customlist_brl_bank_slip_status";
    var PaymentFileStatusFields;
    (function (PaymentFileStatusFields) {
        PaymentFileStatusFields["Id"] = "id";
        PaymentFileStatusFields["ScriptId"] = "scriptid";
    })(PaymentFileStatusFields = exports.PaymentFileStatusFields || (exports.PaymentFileStatusFields = {}));
    var PaymentFileStatusValues;
    (function (PaymentFileStatusValues) {
        PaymentFileStatusValues["ReadyforGeneration"] = "BANK_SLIP_STATUS_READY_FOR_GENERATION";
        PaymentFileStatusValues["Generated"] = "BANK_SLIP_STATUS_GENERATED";
        PaymentFileStatusValues["Registered"] = "BANK_SLIP_STATUS_REGISTERED";
        PaymentFileStatusValues["Paid"] = "BANK_SLIP_STATUS_PAID";
        PaymentFileStatusValues["Rejected"] = "BANK_SLIP_STATUS_REJECTED";
        PaymentFileStatusValues["WrittenOff"] = "BANK_SLIP_STATUS_WRITTEN_OFF";
        PaymentFileStatusValues["PendingBankProcessing"] = "BANK_SLIP_STATUS_PENDING_BANK_PROCESSING";
    })(PaymentFileStatusValues = exports.PaymentFileStatusValues || (exports.PaymentFileStatusValues = {}));
});
