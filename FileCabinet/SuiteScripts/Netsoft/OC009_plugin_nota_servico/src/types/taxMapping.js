/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TaxAliasFields = exports.TaxAliasTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TaxAliasTable = "customrecord_brl_tax_alias_map";
    var TaxAliasFields;
    (function (TaxAliasFields) {
        TaxAliasFields["TaxCode"] = "custrecord_brl_l_tax_code";
        TaxAliasFields["TaxAlias"] = "custrecord_brl_t_tax_alias";
        TaxAliasFields["Id"] = "id";
        TaxAliasFields["StandardRecord"] = "custrecord_brl_txalmp_f_std_record";
    })(TaxAliasFields = exports.TaxAliasFields || (exports.TaxAliasFields = {}));
});
