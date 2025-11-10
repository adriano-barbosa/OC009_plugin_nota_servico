/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EiTemplateFields = exports.EiTemplateTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EiTemplateTable = "customrecord_psg_ei_template";
    var EiTemplateFields;
    (function (EiTemplateFields) {
        EiTemplateFields["Id"] = "id";
        EiTemplateFields["Name"] = "name";
        EiTemplateFields["Content"] = "custrecord_psg_ei_template_content";
    })(EiTemplateFields = exports.EiTemplateFields || (exports.EiTemplateFields = {}));
});
