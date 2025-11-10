/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SystemNoteFields = exports.SystemNoteTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SystemNoteTable = "systemnote";
    var SystemNoteFields;
    (function (SystemNoteFields) {
        SystemNoteFields["Id"] = "id";
        SystemNoteFields["RecordTypeId"] = "recordtypeid";
        SystemNoteFields["RecordId"] = "recordid";
        SystemNoteFields["Field"] = "field";
        SystemNoteFields["NewValue"] = "newvalue";
        SystemNoteFields["Date"] = "date";
    })(SystemNoteFields = exports.SystemNoteFields || (exports.SystemNoteFields = {}));
});
