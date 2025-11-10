/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SalesDiscountFields = exports.SalesDiscountCustomTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountCustomTransactionType = "customsale_brl_sales_discount";
    var SalesDiscountFields;
    (function (SalesDiscountFields) {
        SalesDiscountFields["Entity"] = "entity";
        SalesDiscountFields["Location"] = "location";
        SalesDiscountFields["Subsidiary"] = "subsidiary";
        SalesDiscountFields["Installment"] = "custbody_brl_tran_t_installment";
    })(SalesDiscountFields = exports.SalesDiscountFields || (exports.SalesDiscountFields = {}));
});
