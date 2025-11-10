/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CestFields = exports.CestTable = exports.CestRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CestRecordType = "customrecord_brl_cest";
    exports.CestTable = "customrecord_brl_cest";
    var CestFields;
    (function (CestFields) {
        CestFields["Id"] = "id";
        CestFields["Name"] = "name";
        CestFields["Code"] = "custrecord_brl_cest_t_code";
        CestFields["Description"] = "custrecord_brl_cest_ta_description";
        CestFields["Segment"] = "custrecord_brl_cest_t_segment";
        CestFields["StandardRecord"] = "custrecord_brl_cest_f_std_record";
        CestFields["ExternalId"] = "externalid";
    })(CestFields = exports.CestFields || (exports.CestFields = {}));
});
// Stryker restore all
