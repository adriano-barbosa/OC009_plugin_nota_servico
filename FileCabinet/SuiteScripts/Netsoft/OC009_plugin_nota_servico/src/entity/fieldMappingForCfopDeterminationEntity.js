/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isCustomFieldIdValid = exports.CustomFieldPrefixes = void 0;
    var CustomFieldPrefixes;
    (function (CustomFieldPrefixes) {
        CustomFieldPrefixes["TransactionBodyField"] = "custbody";
        CustomFieldPrefixes["ItemField"] = "custitem";
        CustomFieldPrefixes["EntityField"] = "custentity";
    })(CustomFieldPrefixes = exports.CustomFieldPrefixes || (exports.CustomFieldPrefixes = {}));
    var isCustomFieldIdValid = function (customFieldId) {
        var validPrefixes = Object.values(CustomFieldPrefixes);
        return validPrefixes.some(function (prefix) { return customFieldId.startsWith(prefix); });
    };
    exports.isCustomFieldIdValid = isCustomFieldIdValid;
});
