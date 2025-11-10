/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentSubsidiaryPreferencesFields = exports.EDocumentSubsidiaryPreferencesTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EDocumentSubsidiaryPreferencesTable = "customrecord_psg_ei_sub_prefs_data";
    var EDocumentSubsidiaryPreferencesFields;
    (function (EDocumentSubsidiaryPreferencesFields) {
        EDocumentSubsidiaryPreferencesFields["Id"] = "id";
        EDocumentSubsidiaryPreferencesFields["Subsidiary"] = "custrecord_psg_ei_sub_subsidiary";
        EDocumentSubsidiaryPreferencesFields["EDocumentSender"] = "custrecord_psg_ei_sub_sender";
    })(EDocumentSubsidiaryPreferencesFields = exports.EDocumentSubsidiaryPreferencesFields || (exports.EDocumentSubsidiaryPreferencesFields = {}));
});
