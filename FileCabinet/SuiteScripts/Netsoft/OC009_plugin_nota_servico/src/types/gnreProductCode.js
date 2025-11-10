/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GnreProductCodeRecordFields = exports.GnreProductCodeRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GnreProductCodeRecordType = "customrecord_brl_gnre_product_code";
    // Stryker restore all
    var GnreProductCodeRecordFields;
    (function (GnreProductCodeRecordFields) {
        GnreProductCodeRecordFields["Id"] = "id";
        GnreProductCodeRecordFields["Name"] = "name";
        GnreProductCodeRecordFields["Code"] = "custrecord_brl_gprdcod_t_code";
        GnreProductCodeRecordFields["Description"] = "custrecord_brl_gprdcod_ta_desc";
        GnreProductCodeRecordFields["StandardRecord"] = "custrecord_brl_gprdcod_f_std_record";
    })(GnreProductCodeRecordFields = exports.GnreProductCodeRecordFields || (exports.GnreProductCodeRecordFields = {}));
});
