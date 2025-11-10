/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SalesDiscountStatusList = exports.SalesDiscountStatusFields = exports.SalesDiscountStatusOptions = void 0;
    var SalesDiscountStatusOptions;
    (function (SalesDiscountStatusOptions) {
        SalesDiscountStatusOptions["Pending"] = "SALES_DISC_STATUS_PENDING";
        SalesDiscountStatusOptions["ApplyingDiscount"] = "SALES_DISC_STATUS_APPLYING_DISCOUNT";
        SalesDiscountStatusOptions["DiscountApplied"] = "SALES_DISC_STATUS_DISCOUNT_APPLIED";
        SalesDiscountStatusOptions["Failed"] = "SALES_DISC_STATUS_FAILED";
    })(SalesDiscountStatusOptions = exports.SalesDiscountStatusOptions || (exports.SalesDiscountStatusOptions = {}));
    var SalesDiscountStatusFields;
    (function (SalesDiscountStatusFields) {
        SalesDiscountStatusFields["Id"] = "id";
        SalesDiscountStatusFields["ScriptId"] = "scriptid";
        SalesDiscountStatusFields["Name"] = "name";
    })(SalesDiscountStatusFields = exports.SalesDiscountStatusFields || (exports.SalesDiscountStatusFields = {}));
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountStatusList = "customlist_brl_sales_disc_status";
});
