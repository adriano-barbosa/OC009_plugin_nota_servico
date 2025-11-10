/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../runtime/runtime", "../../const/constants", "./elasticLogger"], function (require, exports, tslib_1, log, runtime_1, constants_1, elasticLogger_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.logEventError = exports.logEventInfo = void 0;
    /**
     * Logs information event on elasticLogger
     * @param {Object} logData Object containing elasticLogger log parameters
     */
    function logEventInfo(logData) {
        try {
            log.debug("logEventInfo - logData", JSON.stringify(logData));
            var logEntry = createLogEntry(logData);
            var logger = new elasticLogger_1.ElasticLogger();
            logger.log(logEntry, elasticLogger_1.LogLevel.INFO);
        }
        catch (err) {
            log.error({ title: "Error logging in elasticLoggerLib", details: err });
        }
    }
    exports.logEventInfo = logEventInfo;
    /**
     * Logs error event on elasticLogger
     * @param {Object} logData Object containing elasticLogger log parameters
     */
    function logEventError(logData) {
        try {
            log.debug("logEventError - logData", JSON.stringify(logData));
            var logEntry = createLogEntry(logData);
            var logger = new elasticLogger_1.ElasticLogger();
            logger.log(logEntry, elasticLogger_1.LogLevel.ERROR);
        }
        catch (err) {
            log.error({ title: "Error logging in elasticLoggerLib", details: err });
        }
    }
    exports.logEventError = logEventError;
    function createLogEntry(logData) {
        var logEntry = tslib_1.__assign({ bundleName: constants_1.Constants.SUITEAPP_NAME, bundleVersion: constants_1.Constants.SUITEAPP_VERSION, localizationAppId: constants_1.Constants.SUITEAPP_ID, language: runtime_1.Runtime.getLanguage() }, logData);
        return logEntry;
    }
});
