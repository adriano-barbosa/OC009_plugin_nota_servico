/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/customFieldDAO"], function (require, exports, customFieldDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCustomFieldsIdMapping = void 0;
    var getCustomFieldsIdMapping = function (customFields) {
        return (0, customFieldDAO_1.queryCustomFieldsIdMapping)(customFields);
    };
    exports.getCustomFieldsIdMapping = getCustomFieldsIdMapping;
});
