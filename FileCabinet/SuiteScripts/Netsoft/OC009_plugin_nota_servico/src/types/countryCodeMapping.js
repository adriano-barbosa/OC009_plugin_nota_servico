/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CountryCodeMappingFields = exports.CountryCodeMappingRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CountryCodeMappingRecordType = "customrecord_brl_country_code_mapping";
    // Stryker restore all
    var CountryCodeMappingFields;
    (function (CountryCodeMappingFields) {
        CountryCodeMappingFields["Id"] = "id";
        CountryCodeMappingFields["ExternalId"] = "externalid";
        CountryCodeMappingFields["Country"] = "custrecord_brl_ccm_l_country";
        CountryCodeMappingFields["Code"] = "custrecord_brl_ccm_t_code";
        CountryCodeMappingFields["StandardRecord"] = "custrecord_brl_ccm_f_std_record";
    })(CountryCodeMappingFields = exports.CountryCodeMappingFields || (exports.CountryCodeMappingFields = {}));
});
