/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ParameterTypeAliasMappingFields = exports.ParameterTypeAliasMappingTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ParameterTypeAliasMappingTable = "customrecord_brl_param_type_alias_map";
    var ParameterTypeAliasMappingFields;
    (function (ParameterTypeAliasMappingFields) {
        ParameterTypeAliasMappingFields["ParameterType"] = "custrecord_brl_ptalias_t_param_type";
        ParameterTypeAliasMappingFields["ParameterAlias"] = "custrecord_brl_ptalias_t_param_alias";
        ParameterTypeAliasMappingFields["Value"] = "custrecord_brl_ptalias_t_value";
        ParameterTypeAliasMappingFields["TaxAliasMapping"] = "custrecord_brl_ptalias_l_tax_alias_map";
        ParameterTypeAliasMappingFields["Id"] = "id";
        ParameterTypeAliasMappingFields["StandardRecord"] = "custrecord_brl_ptalias_f_std_record";
    })(ParameterTypeAliasMappingFields = exports.ParameterTypeAliasMappingFields || (exports.ParameterTypeAliasMappingFields = {}));
});
