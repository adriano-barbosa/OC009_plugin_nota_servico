/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log"], function (require, exports, log) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.logLargeText = exports.LogType = void 0;
    var LogType;
    (function (LogType) {
        LogType["Audit"] = "audit";
        LogType["Error"] = "error";
        LogType["Debug"] = "debug";
        LogType["Emergency"] = "emergency";
    })(LogType = exports.LogType || (exports.LogType = {}));
    var logLargeText = function (largeText, logType, logTitle) {
        var lastPosition = 0;
        var logIndex = 0;
        for (var i = 3500; i < largeText.length; i += 3500) {
            log[logType]("".concat(logTitle, " ").concat(logIndex), largeText.substring(lastPosition, i));
            lastPosition = i;
            logIndex++;
        }
        if (lastPosition <= largeText.length) {
            log[logType]("".concat(logTitle, " ").concat(logIndex), largeText.substring(lastPosition));
        }
    };
    exports.logLargeText = logLargeText;
});
