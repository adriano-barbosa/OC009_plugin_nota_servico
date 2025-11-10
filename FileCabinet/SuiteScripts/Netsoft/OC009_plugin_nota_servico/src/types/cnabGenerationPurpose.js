/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabGenerationPurposeValues = exports.CnabGenerationPurposeFields = exports.CnabGenerationPurposeCustomList = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabGenerationPurposeCustomList = "customlist_brl_cnab_generation_purpose";
    var CnabGenerationPurposeFields;
    (function (CnabGenerationPurposeFields) {
        CnabGenerationPurposeFields["Id"] = "id";
        CnabGenerationPurposeFields["ScriptId"] = "scriptid";
    })(CnabGenerationPurposeFields = exports.CnabGenerationPurposeFields || (exports.CnabGenerationPurposeFields = {}));
    var CnabGenerationPurposeValues;
    (function (CnabGenerationPurposeValues) {
        CnabGenerationPurposeValues["GenerateBankSlip"] = "GENERATE_BANK_SLIP";
        CnabGenerationPurposeValues["WriteOff"] = "WRITE_OFF";
        CnabGenerationPurposeValues["ChangeDueDate"] = "CHANGE_DUE_DATE";
    })(CnabGenerationPurposeValues = exports.CnabGenerationPurposeValues || (exports.CnabGenerationPurposeValues = {}));
});
