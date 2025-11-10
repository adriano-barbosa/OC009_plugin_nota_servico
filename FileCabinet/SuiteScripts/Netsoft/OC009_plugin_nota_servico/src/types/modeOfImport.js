/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ModeOfImportValues = exports.ModeOfImportFields = exports.ModeOfImportTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ModeOfImportTable = "customlist_brl_mode_import";
    var ModeOfImportFields;
    (function (ModeOfImportFields) {
        ModeOfImportFields["Id"] = "id";
        ModeOfImportFields["Name"] = "name";
        ModeOfImportFields["ScriptId"] = "scriptid";
    })(ModeOfImportFields = exports.ModeOfImportFields || (exports.ModeOfImportFields = {}));
    var ModeOfImportValues;
    (function (ModeOfImportValues) {
        ModeOfImportValues["OWN"] = "MODE_IMPORT_OWN";
        ModeOfImportValues["ACCOUNT"] = "MODE_IMPORT_ACCOUNT";
        ModeOfImportValues["ORDER"] = "MODE_IMPORT_ORDER";
    })(ModeOfImportValues = exports.ModeOfImportValues || (exports.ModeOfImportValues = {}));
});
