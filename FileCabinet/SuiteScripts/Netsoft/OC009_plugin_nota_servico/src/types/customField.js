/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CustomFieldTableFields = exports.CustomFieldTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CustomFieldTable = "customfield";
    var CustomFieldTableFields;
    (function (CustomFieldTableFields) {
        CustomFieldTableFields["Id"] = "id";
        CustomFieldTableFields["ScriptId"] = "scriptid";
    })(CustomFieldTableFields = exports.CustomFieldTableFields || (exports.CustomFieldTableFields = {}));
});
