/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BillPaymentFields = exports.ApplySublist = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ApplySublist = "apply";
    var BillPaymentFields;
    (function (BillPaymentFields) {
        BillPaymentFields["Apply"] = "apply";
        BillPaymentFields["Entity"] = "entity";
        BillPaymentFields["Transaction"] = "doc";
        BillPaymentFields["TransactionDate"] = "trandate";
        BillPaymentFields["ApAccount"] = "apacct";
    })(BillPaymentFields = exports.BillPaymentFields || (exports.BillPaymentFields = {}));
});
