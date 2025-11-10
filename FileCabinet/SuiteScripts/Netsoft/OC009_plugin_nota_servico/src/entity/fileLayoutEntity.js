/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/fileLayoutDAO"], function (require, exports, fileLayoutDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPluginImplementationByFileLayoutId = void 0;
    var getPluginImplementationByFileLayoutId = function (id) {
        return (0, fileLayoutDAO_1.queryPluginImplementationByFileLayoutId)(id);
    };
    exports.getPluginImplementationByFileLayoutId = getPluginImplementationByFileLayoutId;
});
