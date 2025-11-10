/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType SpaServerScript
 * @NModuleScope Public
 */
define(["require", "exports", "N/log"], function (require, exports, log) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.initializeSpa = void 0;
    var initializeSpa = function (context) {
        log.debug({
            title: "E-Document Number Voiding initializeSpa context",
            details: context
        });
    };
    exports.initializeSpa = initializeSpa;
});
