/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FileFields = exports.FileTable = void 0;
    exports.FileTable = "file";
    var FileFields;
    (function (FileFields) {
        FileFields["Id"] = "id";
        FileFields["Name"] = "name";
        FileFields["Size"] = "filesize";
        FileFields["Url"] = "url";
    })(FileFields = exports.FileFields || (exports.FileFields = {}));
});
