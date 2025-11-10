/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.replaceAmpersand = void 0;
    function replaceAmpersand(dataSource) {
        return JSON.parse(JSON.stringify(dataSource).replace(/&(?!amp;|gt;|lt;|apos;|quot;)/gi, "&amp;"));
    }
    exports.replaceAmpersand = replaceAmpersand;
});
