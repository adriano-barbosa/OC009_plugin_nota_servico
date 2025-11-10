/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BillingPortfolioFields = exports.BillingPortfolioRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BillingPortfolioRecordType = "customrecord_brl_billing_portfolio";
    var BillingPortfolioFields;
    (function (BillingPortfolioFields) {
        BillingPortfolioFields["Id"] = "id";
        BillingPortfolioFields["Name"] = "name";
        BillingPortfolioFields["Code"] = "custrecord_brl_bprtfl_t_code";
        BillingPortfolioFields["Abbreviation"] = "custrecord_brl_bprtfl_t_abbreviation";
        BillingPortfolioFields["Bank"] = "custrecord_brl_bprtfl_m_bank";
    })(BillingPortfolioFields = exports.BillingPortfolioFields || (exports.BillingPortfolioFields = {}));
});
