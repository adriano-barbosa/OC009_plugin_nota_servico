/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SalesDiscountRequestStatusFields = exports.SalesDiscountRequestStatusOptions = exports.SalesDiscountRequestStatusList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountRequestStatusList = "customlist_brl_sales_disc_req_status";
    var SalesDiscountRequestStatusOptions;
    (function (SalesDiscountRequestStatusOptions) {
        SalesDiscountRequestStatusOptions["Pending"] = "SALES_DISC_REQ_STATUS_PENDING";
        SalesDiscountRequestStatusOptions["Processing"] = "SALES_DISC_REQ_STATUS_PROCESSING";
        SalesDiscountRequestStatusOptions["Processed"] = "SALES_DISC_REQ_STATUS_PROCESSED";
        SalesDiscountRequestStatusOptions["Failed"] = "SALES_DISC_REQ_STATUS_FAILED";
    })(SalesDiscountRequestStatusOptions = exports.SalesDiscountRequestStatusOptions || (exports.SalesDiscountRequestStatusOptions = {}));
    var SalesDiscountRequestStatusFields;
    (function (SalesDiscountRequestStatusFields) {
        SalesDiscountRequestStatusFields["Id"] = "id";
        SalesDiscountRequestStatusFields["ScriptId"] = "scriptid";
        SalesDiscountRequestStatusFields["Name"] = "name";
    })(SalesDiscountRequestStatusFields = exports.SalesDiscountRequestStatusFields || (exports.SalesDiscountRequestStatusFields = {}));
});
