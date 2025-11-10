/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CfopRuleAdditionalCriteriaFields = exports.CfopRuleAdditionalCriteria = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CfopRuleAdditionalCriteria = "customrecord_brl_cfop_addit_criteria";
    // Stryker restore all
    var CfopRuleAdditionalCriteriaFields;
    (function (CfopRuleAdditionalCriteriaFields) {
        CfopRuleAdditionalCriteriaFields["Id"] = "id";
        CfopRuleAdditionalCriteriaFields["Inactive"] = "isinactive";
        CfopRuleAdditionalCriteriaFields["CfopDeterminationRule"] = "custrecord_brl_cfopac_l_cfop_det_rule";
        CfopRuleAdditionalCriteriaFields["CustomField"] = "custrecord_brl_cfopac_l_custom_field";
        CfopRuleAdditionalCriteriaFields["CustomFieldValue"] = "custrecord_brl_cfopac_t_cust_fld_value";
    })(CfopRuleAdditionalCriteriaFields = exports.CfopRuleAdditionalCriteriaFields || (exports.CfopRuleAdditionalCriteriaFields = {}));
});
