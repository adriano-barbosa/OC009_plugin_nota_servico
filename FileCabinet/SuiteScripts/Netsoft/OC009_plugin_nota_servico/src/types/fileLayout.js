/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FileLayoutFields = exports.FileLayoutRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FileLayoutRecordType = "customrecord_lfb_file_layout";
    // Stryker restore all
    var FileLayoutFields;
    (function (FileLayoutFields) {
        FileLayoutFields["Id"] = "id";
        FileLayoutFields["Name"] = "name";
        FileLayoutFields["PluginImplementation"] = "custrecord_lfb_flelayt_t_plugin";
    })(FileLayoutFields = exports.FileLayoutFields || (exports.FileLayoutFields = {}));
});
