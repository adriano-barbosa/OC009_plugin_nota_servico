/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GnreRevenueBreakdownFields = exports.GnreRevenueBreakdownTable = exports.GnreRevenueBreakdownRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GnreRevenueBreakdownRecordType = "customrecord_brl_gnre_rev_breakdown";
    exports.GnreRevenueBreakdownTable = "customrecord_brl_gnre_rev_breakdown";
    // Stryker restore all
    var GnreRevenueBreakdownFields;
    (function (GnreRevenueBreakdownFields) {
        GnreRevenueBreakdownFields["Id"] = "id";
        GnreRevenueBreakdownFields["Name"] = "name";
        GnreRevenueBreakdownFields["Code"] = "custrecord_brl_grvnbk_t_code";
        GnreRevenueBreakdownFields["StandardRecord"] = "custrecord_brl_grvnbk_f_std_record";
    })(GnreRevenueBreakdownFields = exports.GnreRevenueBreakdownFields || (exports.GnreRevenueBreakdownFields = {}));
});
