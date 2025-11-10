/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ICMSTaxpayerStatusForCfopValues = exports.ICMSTaxpayerStatusForCfopFields = exports.ICMSTaxpayerStatusForCfopTypeListId = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ICMSTaxpayerStatusForCfopTypeListId = "customlist_brl_icms_taxpyr_status_cfop";
    // Stryker restore all
    var ICMSTaxpayerStatusForCfopFields;
    (function (ICMSTaxpayerStatusForCfopFields) {
        ICMSTaxpayerStatusForCfopFields["Id"] = "id";
        ICMSTaxpayerStatusForCfopFields["ScriptId"] = "scriptid";
    })(ICMSTaxpayerStatusForCfopFields = exports.ICMSTaxpayerStatusForCfopFields || (exports.ICMSTaxpayerStatusForCfopFields = {}));
    var ICMSTaxpayerStatusForCfopValues;
    (function (ICMSTaxpayerStatusForCfopValues) {
        ICMSTaxpayerStatusForCfopValues["Taxpayers"] = "ICMS_TAXPYR_STATUS_TAXPAYERS";
        ICMSTaxpayerStatusForCfopValues["NonTaxpayers"] = "ICMS_TAXPYR_STATUS_NONTAXPAYERS";
        ICMSTaxpayerStatusForCfopValues["TaxpayersAndNonTaxpayers"] = "ICMS_TAXPYR_STATUS_TAXPAYER_NONTAXPAYERS";
    })(ICMSTaxpayerStatusForCfopValues = exports.ICMSTaxpayerStatusForCfopValues || (exports.ICMSTaxpayerStatusForCfopValues = {}));
});
