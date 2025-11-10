/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EstimatedTaxFields = exports.EstimatedTaxRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EstimatedTaxRecordType = "customrecord_brl_estimated_taxes";
    var EstimatedTaxFields;
    (function (EstimatedTaxFields) {
        EstimatedTaxFields["Id"] = "id";
        EstimatedTaxFields["ExternalId"] = "externalid";
        EstimatedTaxFields["ItemCode"] = "custrecord_brl_esttx_l_item_code";
        EstimatedTaxFields["Item"] = "custrecord_brl_esttx_l_item";
        EstimatedTaxFields["IPIExceptionCode"] = "custrecord_brl_esttx_t_ipi_exc_code";
        EstimatedTaxFields["TypeItemCode"] = "custrecord_brl_esttx_l_tp_item_code";
        EstimatedTaxFields["Description"] = "custrecord_brl_esttx_t_description";
        EstimatedTaxFields["FederalTaxRateDomesticItem"] = "custrecord_brl_esttx_p_fed_txrt_dom_it";
        EstimatedTaxFields["FederalTaxRateImportedItem"] = "custrecord_brl_esttx_p_fed_txrt_imp_it";
        EstimatedTaxFields["StateTaxRate"] = "custrecord_brl_esttx_p_state_txrt";
        EstimatedTaxFields["MunicipalTaxRate"] = "custrecord_brl_esttx_p_munc_txrt";
        EstimatedTaxFields["SimplesNacionalTaxRate"] = "custrecord_brl_esttx_p_smp_nac";
        EstimatedTaxFields["EffectiveFrom"] = "custrecord_brl_esttx_d_effective_from";
        EstimatedTaxFields["EffetiveUntil"] = "custrecord_brl_esttx_d_effective_until";
        EstimatedTaxFields["IBPTChartKey"] = "custrecord_brl_esttx_t_ibpt_chart_key";
        EstimatedTaxFields["IBPTChartVersion"] = "custrecord_brl_esttx_t_ibpt_chart_vers";
        EstimatedTaxFields["Source"] = "custrecord_brl_esttx_t_source";
    })(EstimatedTaxFields = exports.EstimatedTaxFields || (exports.EstimatedTaxFields = {}));
});
