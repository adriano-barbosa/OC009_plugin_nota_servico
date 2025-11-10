/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PAYMENT_APPLY_SUBLIST = exports.PaymentSublistFields = void 0;
    var PaymentSublistFields;
    (function (PaymentSublistFields) {
        PaymentSublistFields["Amount"] = "amount";
        PaymentSublistFields["Apply"] = "apply";
        PaymentSublistFields["Transaction"] = "doc";
        PaymentSublistFields["Installment"] = "installmentnumber";
    })(PaymentSublistFields = exports.PaymentSublistFields || (exports.PaymentSublistFields = {}));
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PAYMENT_APPLY_SUBLIST = "apply";
});
