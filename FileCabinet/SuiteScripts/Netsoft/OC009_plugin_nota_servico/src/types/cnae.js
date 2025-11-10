/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnaeFields = exports.CnaeRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnaeRecordType = "customrecord_brl_cnae";
    var CnaeFields;
    (function (CnaeFields) {
        CnaeFields["Id"] = "id";
        CnaeFields["Name"] = "name";
        CnaeFields["Code"] = "custrecord_brl_cnae_t_code";
        CnaeFields["TaxRateTable"] = "custrecord_brl_cnae_l_taxratetable";
        CnaeFields["SimplesNacional"] = "custrecord_brl_cnae_f_simpnacional";
        CnaeFields["RFactor"] = "custrecord_brl_cnae_f_rfactor";
        CnaeFields["StandardRecord"] = "custrecord_brl_cnae_f_std_record";
        CnaeFields["ExternalId"] = "externalid";
    })(CnaeFields = exports.CnaeFields || (exports.CnaeFields = {}));
});
