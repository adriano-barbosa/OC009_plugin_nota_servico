/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BRAZIL_COUNTRY_CODE = exports.CountryFields = exports.CountryTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CountryTable = "country";
    // Stryker restore all
    var CountryFields;
    (function (CountryFields) {
        CountryFields["Id"] = "uniquekey";
        CountryFields["Code"] = "id";
        CountryFields["Name"] = "name";
    })(CountryFields = exports.CountryFields || (exports.CountryFields = {}));
    exports.BRAZIL_COUNTRY_CODE = "1058";
});
