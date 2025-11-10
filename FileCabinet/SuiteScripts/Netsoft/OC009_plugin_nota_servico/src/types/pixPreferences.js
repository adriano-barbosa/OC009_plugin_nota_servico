/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PixPreferencesFields = exports.PixPreferencesTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PixPreferencesTable = "customrecord_brl_pix_preferences";
    var PixPreferencesFields;
    (function (PixPreferencesFields) {
        PixPreferencesFields["Id"] = "id";
        PixPreferencesFields["PixKey"] = "custrecord_brl_pixpref_t_pix_key";
        PixPreferencesFields["BankingInformation"] = "custrecord_brl_pixpref_l_bank_info";
        PixPreferencesFields["KeyType"] = "custrecord_brl_pixpref_l_key_type";
        PixPreferencesFields["Name"] = "name";
    })(PixPreferencesFields = exports.PixPreferencesFields || (exports.PixPreferencesFields = {}));
});
