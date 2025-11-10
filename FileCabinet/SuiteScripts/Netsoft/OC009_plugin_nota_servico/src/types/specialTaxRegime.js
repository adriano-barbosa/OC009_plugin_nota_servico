/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SpecialTaxRegimeRecordType = exports.SpecialTaxRegimeFields = void 0;
    var SpecialTaxRegimeFields;
    (function (SpecialTaxRegimeFields) {
        SpecialTaxRegimeFields["Id"] = "id";
        SpecialTaxRegimeFields["Name"] = "name";
        SpecialTaxRegimeFields["Code"] = "custrecord_ftebr_stxr_t_code";
        SpecialTaxRegimeFields["StandardRecord"] = "custrecord_ftebr_stxr_f_std_record";
        SpecialTaxRegimeFields["ExternalId"] = "externalid";
    })(SpecialTaxRegimeFields = exports.SpecialTaxRegimeFields || (exports.SpecialTaxRegimeFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SpecialTaxRegimeRecordType = "customrecord_ftebr_special_taxregime";
});
// Stryker restore all
