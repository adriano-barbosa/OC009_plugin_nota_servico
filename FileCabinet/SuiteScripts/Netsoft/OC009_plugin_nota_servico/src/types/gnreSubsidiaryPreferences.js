/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GnreSubsidiaryPreferencesFields = exports.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID = exports.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_HELP = exports.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID = exports.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID = exports.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID = exports.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID = exports.BRL_GNRE_REV_INF_STATE_FIELD_ID = exports.BRL_GNRE_REV_INF_ID_FIELD = exports.BRL_GNRE_REVENUE_INFO_SUBLIST_ID = exports.GnreSubsidiaryPreferencesTable = exports.GnreSubsidiaryPreferencesRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GnreSubsidiaryPreferencesRecordType = "customrecord_brl_gnre_subsidiary_prefer";
    exports.GnreSubsidiaryPreferencesTable = "customrecord_brl_gnre_subsidiary_prefer";
    exports.BRL_GNRE_REVENUE_INFO_SUBLIST_ID = "custpage_brl_gnre_rev_info_sublist";
    exports.BRL_GNRE_REV_INF_ID_FIELD = "custpage_brl_gnre_rev_inf_id";
    exports.BRL_GNRE_REV_INF_STATE_FIELD_ID = "custpage_brl_gnre_rev_inf_state";
    exports.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID = "custpage_brl_gnre_rev_inf_rev_code";
    exports.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID = "custpage_brl_gnre_rev_inf_rev_breakdown_code";
    exports.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID = "custpage_brl_gnre_rev_inf_rev_breakdown_desc";
    exports.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID = "custpage_brl_gnre_rev_inf_product_code_label";
    exports.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_HELP = "custpage_brl_gnre_rev_inf_product_code_help";
    exports.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID = "custpage_brl_gnre_rev_inf_cfop_code";
    var GnreSubsidiaryPreferencesFields;
    (function (GnreSubsidiaryPreferencesFields) {
        GnreSubsidiaryPreferencesFields["Id"] = "id";
        GnreSubsidiaryPreferencesFields["Subsidiary"] = "custrecord_brl_gsbrpr_l_subsidiary";
    })(GnreSubsidiaryPreferencesFields = exports.GnreSubsidiaryPreferencesFields || (exports.GnreSubsidiaryPreferencesFields = {}));
});
