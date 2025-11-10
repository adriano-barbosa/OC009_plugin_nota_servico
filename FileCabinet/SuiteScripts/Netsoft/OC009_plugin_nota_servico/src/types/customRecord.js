/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CustomListTable = exports.CustomRecordTable = exports.CustomFields = void 0;
    var CustomFields;
    (function (CustomFields) {
        CustomFields["Id"] = "internalid";
        CustomFields["ScriptId"] = "scriptid";
    })(CustomFields = exports.CustomFields || (exports.CustomFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CustomRecordTable = "CustomRecordType";
    exports.CustomListTable = "CustomList";
});
// Stryker restore all
