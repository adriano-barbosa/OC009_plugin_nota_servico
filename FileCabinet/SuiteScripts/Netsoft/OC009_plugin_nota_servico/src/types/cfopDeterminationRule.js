/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CfopAdditionalCriteriaSource = exports.CfopDeterminationRuleErrors = exports.CfopDeterminationRuleCustPageFields = exports.CfopDeterminationRuleFieldGroups = exports.CfopDeterminationRuleFields = exports.CfopDeterminationRuleTransactioNatureMapFields = exports.CfopDeterminationRuleTransactioNatureMap = exports.CfopDeterminationRuleRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CfopDeterminationRuleRecordType = "customrecord_brl_cfop_det_rule";
    exports.CfopDeterminationRuleTransactioNatureMap = "map_customrecord_brl_cfop_det_rule_custrecord_brl_cfoprl_m_tran_nature";
    // Stryker restore all
    var CfopDeterminationRuleTransactioNatureMapFields;
    (function (CfopDeterminationRuleTransactioNatureMapFields) {
        CfopDeterminationRuleTransactioNatureMapFields["CfopDeterminationRule"] = "mapone";
        CfopDeterminationRuleTransactioNatureMapFields["TransactionNature"] = "maptwo";
    })(CfopDeterminationRuleTransactioNatureMapFields = exports.CfopDeterminationRuleTransactioNatureMapFields || (exports.CfopDeterminationRuleTransactioNatureMapFields = {}));
    var CfopDeterminationRuleFields;
    (function (CfopDeterminationRuleFields) {
        CfopDeterminationRuleFields["Id"] = "id";
        CfopDeterminationRuleFields["Name"] = "name";
        CfopDeterminationRuleFields["Inactive"] = "isinactive";
        CfopDeterminationRuleFields["TransactionNature"] = "custrecord_brl_cfoprl_m_tran_nature";
        CfopDeterminationRuleFields["Cfop"] = "custrecord_brl_cfoprl_l_cfop";
        CfopDeterminationRuleFields["Customer"] = "custrecord_brl_cfoprl_m_customer";
        CfopDeterminationRuleFields["Vendor"] = "custrecord_brl_cfoprl_m_vendor";
        CfopDeterminationRuleFields["IcmsTaxpayerStatus"] = "custrecord_brl_cfoprl_l_icms_taxpyr_stat";
        CfopDeterminationRuleFields["StateOfTheIssuer"] = "custrecord_brl_cfoprl_t_state_issuer";
        CfopDeterminationRuleFields["StateOfTheReceiver"] = "custrecord_brl_cfoprl_t_state_receiver";
        CfopDeterminationRuleFields["Item"] = "custrecord_brl_cfoprl_m_item";
        CfopDeterminationRuleFields["ItemCode"] = "custrecord_brl_cfoprl_m_item_code";
    })(CfopDeterminationRuleFields = exports.CfopDeterminationRuleFields || (exports.CfopDeterminationRuleFields = {}));
    var CfopDeterminationRuleFieldGroups;
    (function (CfopDeterminationRuleFieldGroups) {
        CfopDeterminationRuleFieldGroups["GEENRAL_INFO_FIELD_GROUP"] = "fldgrp_brl_cfop_det_rule_general_info";
        CfopDeterminationRuleFieldGroups["CUST_VEND_INFO_FIELD_GROUP"] = "fldgrp_brl_cfop_det_rule_cust_vend_info";
        CfopDeterminationRuleFieldGroups["ITEM_INFO_FIELD_GROUP"] = "fldgrp_brl_cfop_det_rule_item_info";
    })(CfopDeterminationRuleFieldGroups = exports.CfopDeterminationRuleFieldGroups || (exports.CfopDeterminationRuleFieldGroups = {}));
    var CfopDeterminationRuleCustPageFields;
    (function (CfopDeterminationRuleCustPageFields) {
        CfopDeterminationRuleCustPageFields["Cfop"] = "custpage_brl_l_cfop";
    })(CfopDeterminationRuleCustPageFields = exports.CfopDeterminationRuleCustPageFields || (exports.CfopDeterminationRuleCustPageFields = {}));
    var CfopDeterminationRuleErrors;
    (function (CfopDeterminationRuleErrors) {
        CfopDeterminationRuleErrors["EitherCustomerOrVendorCanBeEntered"] = "CFOP_DET_RULE_EITHER_CUSTOMER_OR_VENDOR_CAN_BE_ENTERED";
        CfopDeterminationRuleErrors["EitherItemOrItemCodeCanBeEntered"] = "CFOP_DET_RULE_EITHER_ITEM_OR_ITEM_CODE_CAN_BE_ENTERED";
        CfopDeterminationRuleErrors["CfopDeterminationRuleMissingInformation"] = "CFOP_DET_RULE_MISSING_INFORMATION";
    })(CfopDeterminationRuleErrors = exports.CfopDeterminationRuleErrors || (exports.CfopDeterminationRuleErrors = {}));
    var CfopAdditionalCriteriaSource;
    (function (CfopAdditionalCriteriaSource) {
        CfopAdditionalCriteriaSource["TransactionBody"] = "TRANSACTION_BODY";
        CfopAdditionalCriteriaSource["Item"] = "ITEM";
        CfopAdditionalCriteriaSource["Entity"] = "ENTITY";
    })(CfopAdditionalCriteriaSource = exports.CfopAdditionalCriteriaSource || (exports.CfopAdditionalCriteriaSource = {}));
});
