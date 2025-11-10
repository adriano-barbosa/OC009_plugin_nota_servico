/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabStandardValues = exports.CnabStandardFields = exports.CnabStandardCustomList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabStandardCustomList = "customlist_brl_cnab_standard";
    var CnabStandardFields;
    (function (CnabStandardFields) {
        CnabStandardFields["Id"] = "id";
        CnabStandardFields["ScriptId"] = "scriptid";
        CnabStandardFields["Name"] = "name";
    })(CnabStandardFields = exports.CnabStandardFields || (exports.CnabStandardFields = {}));
    var CnabStandardValues;
    (function (CnabStandardValues) {
        CnabStandardValues["CNAB240"] = "CNAB_STANDARD_240";
        CnabStandardValues["CNAB400"] = "CNAB_STANDARD_400";
        CnabStandardValues["CNAB750"] = "CNAB_STANDARD_750";
    })(CnabStandardValues = exports.CnabStandardValues || (exports.CnabStandardValues = {}));
});
