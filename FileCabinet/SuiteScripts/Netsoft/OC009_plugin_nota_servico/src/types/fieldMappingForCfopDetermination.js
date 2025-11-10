/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FieldMappingForCfopDeterminationFields = exports.FieldMappingForCfopDeterminationType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FieldMappingForCfopDeterminationType = "customrecord_brl_field_mapping_cfop";
    var FieldMappingForCfopDeterminationFields;
    (function (FieldMappingForCfopDeterminationFields) {
        FieldMappingForCfopDeterminationFields["Id"] = "id";
        FieldMappingForCfopDeterminationFields["Name"] = "name";
        FieldMappingForCfopDeterminationFields["Inactive"] = "isinactive";
        FieldMappingForCfopDeterminationFields["CustomFieldId"] = "custrecord_brl_fmpcfop_t_custom_fld_id";
    })(FieldMappingForCfopDeterminationFields = exports.FieldMappingForCfopDeterminationFields || (exports.FieldMappingForCfopDeterminationFields = {}));
});
