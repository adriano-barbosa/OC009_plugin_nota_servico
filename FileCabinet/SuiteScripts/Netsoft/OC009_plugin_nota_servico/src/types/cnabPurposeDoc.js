/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabPurposeDocFields = exports.CnabPurposeDocRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabPurposeDocRecordType = "customrecord_brl_cnab_purpose_doc";
    var CnabPurposeDocFields;
    (function (CnabPurposeDocFields) {
        CnabPurposeDocFields["Bank"] = "custrecord_brl_cpurdoc_m_bank";
        CnabPurposeDocFields["Code"] = "custrecord_brl_cpurdoc_t_code";
        CnabPurposeDocFields["Description"] = "custrecord_brl_cpurdoc_ta_description";
        CnabPurposeDocFields["Id"] = "id";
        CnabPurposeDocFields["Name"] = "name";
        CnabPurposeDocFields["StandardRecord"] = "custrecord_brl_cpurdoc_f_std_record";
        CnabPurposeDocFields["ExternalId"] = "externalid";
    })(CnabPurposeDocFields = exports.CnabPurposeDocFields || (exports.CnabPurposeDocFields = {}));
});
