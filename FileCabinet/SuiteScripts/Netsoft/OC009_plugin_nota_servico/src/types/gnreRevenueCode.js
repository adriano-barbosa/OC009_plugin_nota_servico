/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GnreRevenueCodeFields = exports.GnreRevenueCodeTable = exports.GnreRevenueCodeRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GnreRevenueCodeRecordType = "customrecord_brl_gnre_rev_code";
    exports.GnreRevenueCodeTable = "customrecord_brl_gnre_rev_code";
    // Stryker restore all
    var GnreRevenueCodeFields;
    (function (GnreRevenueCodeFields) {
        GnreRevenueCodeFields["Id"] = "id";
        GnreRevenueCodeFields["Name"] = "name";
        GnreRevenueCodeFields["Code"] = "custrecord_brl_grvncd_t_code";
        GnreRevenueCodeFields["TaxCode"] = "custrecord_brl_grvncd_t_tax_code";
        GnreRevenueCodeFields["StandardRecord"] = "custrecord_brl_grvncd_f_std_record";
    })(GnreRevenueCodeFields = exports.GnreRevenueCodeFields || (exports.GnreRevenueCodeFields = {}));
});
