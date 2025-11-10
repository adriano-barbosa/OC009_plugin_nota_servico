/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GnreRevenueInformationFields = exports.GnreRevenueInformationTable = exports.GnreRevenueInformationRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GnreRevenueInformationRecordType = "customrecord_brl_gnre_rev_information";
    exports.GnreRevenueInformationTable = "customrecord_brl_gnre_rev_information";
    // Stryker restore all
    var GnreRevenueInformationFields;
    (function (GnreRevenueInformationFields) {
        GnreRevenueInformationFields["Id"] = "id";
        GnreRevenueInformationFields["SubsidiaryPreferences"] = "custrecord_brl_grvnnf_l_subs_prefer";
        GnreRevenueInformationFields["State"] = "custrecord_brl_grvnnf_l_brazil_state";
        GnreRevenueInformationFields["RevenueCode"] = "custrecord_brl_grvnnf_l_rev_code";
        GnreRevenueInformationFields["RevenueBreakdown"] = "custrecord_brl_grvnnf_l_rev_breakdown";
        GnreRevenueInformationFields["ProductCode"] = "custrecord_brl_grvnnf_l_product_code";
        GnreRevenueInformationFields["CfopCode"] = "custrecord_brl_grvnnf_l_cfop_code";
    })(GnreRevenueInformationFields = exports.GnreRevenueInformationFields || (exports.GnreRevenueInformationFields = {}));
});
