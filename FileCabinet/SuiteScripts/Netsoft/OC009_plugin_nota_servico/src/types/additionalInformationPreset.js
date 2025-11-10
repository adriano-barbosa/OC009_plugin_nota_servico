/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AdditionalInformationPresetFields = exports.AdditionalInformationPresetRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.AdditionalInformationPresetRecordType = "customrecord_brl_addit_info_preset";
    var AdditionalInformationPresetFields;
    (function (AdditionalInformationPresetFields) {
        AdditionalInformationPresetFields["Id"] = "id";
        AdditionalInformationPresetFields["Name"] = "name";
        AdditionalInformationPresetFields["AdditionalInformation"] = "custrecord_brl_addtinfpst_lt_addit_info";
        AdditionalInformationPresetFields["SpedCode"] = "custrecord_brl_addtinfpst_t_sped_code";
    })(AdditionalInformationPresetFields = exports.AdditionalInformationPresetFields || (exports.AdditionalInformationPresetFields = {}));
});
