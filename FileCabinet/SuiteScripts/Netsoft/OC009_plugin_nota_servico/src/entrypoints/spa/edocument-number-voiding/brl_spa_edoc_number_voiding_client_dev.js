/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./SpaInitializer"], function (require, exports, SpaInitializer_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.run = void 0;
    const run = (context) => {
        new SpaInitializer_1.EDocumentNumberVoiding().initialize(context);
    };
    exports.run = run;
});
