/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SalesDiscountCreationLogFields = exports.SalesDiscountCreationLogRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountCreationLogRecordType = "customrecord_brl_sales_disc_creation_log";
    var SalesDiscountCreationLogFields;
    (function (SalesDiscountCreationLogFields) {
        SalesDiscountCreationLogFields["Id"] = "id";
        SalesDiscountCreationLogFields["SalesDiscountCreationRequestId"] = "custrecord_brl_sdcl_l_sales_disc_crt_req";
        SalesDiscountCreationLogFields["InvoiceId"] = "custrecord_brl_sdcl_l_invoice";
        SalesDiscountCreationLogFields["Installment"] = "custrecord_brl_sdcl_i_installment";
        SalesDiscountCreationLogFields["Status"] = "custrecord_brl_sdcl_l_status";
        SalesDiscountCreationLogFields["ErrorDescription"] = "custrecord_brl_sdcl_lt_error_description";
        SalesDiscountCreationLogFields["SalesDiscountId"] = "custrecord_brl_sdcl_l_sales_discount";
    })(SalesDiscountCreationLogFields = exports.SalesDiscountCreationLogFields || (exports.SalesDiscountCreationLogFields = {}));
});
