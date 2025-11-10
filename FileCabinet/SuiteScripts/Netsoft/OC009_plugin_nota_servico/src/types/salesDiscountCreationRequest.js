/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SalesDiscountCreationRequestFields = exports.SalesDiscountCreationRequestRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountCreationRequestRecordType = "customrecord_brl_sales_disc_creation_req";
    var SalesDiscountCreationRequestFields;
    (function (SalesDiscountCreationRequestFields) {
        SalesDiscountCreationRequestFields["Id"] = "id";
        SalesDiscountCreationRequestFields["Status"] = "custrecord_brl_sdcr_l_status";
        // 2884-1|2884-2|2884-3|2885-2|2885-3
        SalesDiscountCreationRequestFields["InstallmentAndTransactionIds"] = "custrecord_brl_sdcr_lt_instmnt_ids";
        SalesDiscountCreationRequestFields["DiscountData"] = "custrecord_brl_sdcr_lt_disct_data";
        SalesDiscountCreationRequestFields["Owner"] = "owner";
        SalesDiscountCreationRequestFields["Subsidiary"] = "custrecord_brl_sdcr_l_subsidiary";
        SalesDiscountCreationRequestFields["StartDate"] = "custrecord_brl_sdcr_dt_start_date";
        SalesDiscountCreationRequestFields["EndDate"] = "custrecord_brl_sdcr_dt_end_date";
    })(SalesDiscountCreationRequestFields = exports.SalesDiscountCreationRequestFields || (exports.SalesDiscountCreationRequestFields = {}));
});
