/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabPurposeTedFields = exports.CnabPurposeTedRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabPurposeTedRecordType = "customrecord_brl_cnab_purpose_ted";
    var CnabPurposeTedFields;
    (function (CnabPurposeTedFields) {
        CnabPurposeTedFields["Bank"] = "custrecord_brl_cpurted_m_bank";
        CnabPurposeTedFields["Code"] = "custrecord_brl_cpurted_t_code";
        CnabPurposeTedFields["Description"] = "custrecord_brl_cpurted_ta_description";
        CnabPurposeTedFields["Id"] = "id";
        CnabPurposeTedFields["Name"] = "name";
        CnabPurposeTedFields["StandardRecord"] = "custrecord_brl_cpurted_f_std_record";
        CnabPurposeTedFields["ExternalId"] = "externalid";
    })(CnabPurposeTedFields = exports.CnabPurposeTedFields || (exports.CnabPurposeTedFields = {}));
});
