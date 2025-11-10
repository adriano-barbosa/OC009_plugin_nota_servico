/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BrazilStateFields = exports.BrazilStateTable = exports.BrazilStateRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BrazilStateRecordType = "customrecord_brl_brazil_state";
    exports.BrazilStateTable = "customrecord_brl_brazil_state";
    // Stryker restore all
    var BrazilStateFields;
    (function (BrazilStateFields) {
        BrazilStateFields["Id"] = "id";
        BrazilStateFields["Name"] = "name";
        BrazilStateFields["Acronym"] = "custrecord_brl_brstt_t_acronym";
        BrazilStateFields["StandardRecord"] = "custrecord_brl_brstt_f_std_record";
        BrazilStateFields["ExternalId"] = "externalid";
    })(BrazilStateFields = exports.BrazilStateFields || (exports.BrazilStateFields = {}));
});
