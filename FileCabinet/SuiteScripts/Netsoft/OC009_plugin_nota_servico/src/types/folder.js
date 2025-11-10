/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FolderFields = exports.FolderTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FolderTable = "mediaitemfolder";
    var FolderFields;
    (function (FolderFields) {
        FolderFields["Id"] = "id";
        FolderFields["Name"] = "name";
    })(FolderFields = exports.FolderFields || (exports.FolderFields = {}));
});
