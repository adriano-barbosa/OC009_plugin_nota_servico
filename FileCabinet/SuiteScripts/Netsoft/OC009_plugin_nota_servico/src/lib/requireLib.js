/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getScriptModule = void 0;
    function getScriptModule(filePath) {
        /*eslint-disable */
        //suppress all warnings between comments
        var result = null;
        //@ts-ignore
        require([filePath], function (module) {
            result = module;
        });
        return result;
        /*eslint-enable */
    }
    exports.getScriptModule = getScriptModule;
});
