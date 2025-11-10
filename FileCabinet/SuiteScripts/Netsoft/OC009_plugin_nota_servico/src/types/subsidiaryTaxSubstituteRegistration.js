/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SubsidiaryTaxSubstituteRegistrationFields = exports.SubsidiaryTaxSubstituteRegistrationTable = exports.SubsidiaryTaxSubstituteRegistrationRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SubsidiaryTaxSubstituteRegistrationRecordType = "customrecord_brl_subsid_tax_subs_reg";
    exports.SubsidiaryTaxSubstituteRegistrationTable = "customrecord_brl_subsid_tax_subs_reg";
    // Stryker restore all
    var SubsidiaryTaxSubstituteRegistrationFields;
    (function (SubsidiaryTaxSubstituteRegistrationFields) {
        SubsidiaryTaxSubstituteRegistrationFields["Id"] = "id";
        SubsidiaryTaxSubstituteRegistrationFields["Subsidiary"] = "custrecord_brl_subtxsbrg_l_subsidiary";
        SubsidiaryTaxSubstituteRegistrationFields["State"] = "custrecord_brl_subtxsbrg_l_state";
        SubsidiaryTaxSubstituteRegistrationFields["TaxRegistration"] = "custrecord_brl_subtxsbrg_t_subs_tax_reg";
    })(SubsidiaryTaxSubstituteRegistrationFields = exports.SubsidiaryTaxSubstituteRegistrationFields || (exports.SubsidiaryTaxSubstituteRegistrationFields = {}));
});
