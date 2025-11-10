/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CITY_STATE_SEPARATOR = exports.CityFields = exports.CityTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CityTable = "customrecord_ftebr_city";
    var CityFields;
    (function (CityFields) {
        CityFields["Id"] = "id";
        CityFields["Name"] = "name";
        CityFields["IbgeCode"] = "custrecord_ftebr_city_i_ibge_code";
        CityFields["SiafiCode"] = "custrecord_ftebr_city_i_siafi_code";
        CityFields["StandardRecord"] = "custrecord_ftebr_city_f_std_record";
        CityFields["ExternalId"] = "externalid";
    })(CityFields = exports.CityFields || (exports.CityFields = {}));
    exports.CITY_STATE_SEPARATOR = " - ";
});
// Stryker restore all
