/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../types/customField", "./dao"], function (require, exports, tslib_1, customField_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCustomFieldsIdMapping = void 0;
    var queryCustomFieldsIdMapping = function (customfields) {
        if (!customfields || customfields.length === 0) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var scriptIdInClause = customfields.map(function (customField) { return "'".concat(customField, "'"); }).toString();
        var results = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(customField_1.CustomFieldTableFields.Id, ",\n            ").concat(customField_1.CustomFieldTableFields.ScriptId, ",\n        FROM\n            ").concat(customField_1.CustomFieldTable, " (NOLOCK)\n        WHERE\n            ").concat(customField_1.CustomFieldTableFields.ScriptId, " IN (").concat(scriptIdInClause.toUpperCase(), ")\n    "));
        return results.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.scriptid.toLowerCase()] = current.id, _a));
        }, {});
    };
    exports.queryCustomFieldsIdMapping = queryCustomFieldsIdMapping;
});
