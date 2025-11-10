/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CustomListFields = exports.RecordFields = void 0;
    var RecordFields;
    (function (RecordFields) {
        RecordFields["InternalId"] = "internalid";
        RecordFields["Created"] = "created";
    })(RecordFields = exports.RecordFields || (exports.RecordFields = {}));
    var CustomListFields;
    (function (CustomListFields) {
        CustomListFields["Id"] = "id";
        CustomListFields["ScriptId"] = "scriptid";
    })(CustomListFields = exports.CustomListFields || (exports.CustomListFields = {}));
});
