/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "N/internal/elasticLogger", "N/log"], function (require, exports, elasticLogger_1, log) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ElasticLogger = exports.LogLevel = void 0;
    var LogLevel;
    (function (LogLevel) {
        LogLevel[LogLevel["INFO"] = 0] = "INFO";
        LogLevel[LogLevel["ERROR"] = 1] = "ERROR";
    })(LogLevel = exports.LogLevel || (exports.LogLevel = {}));
    var ElasticLogger = /** @class */ (function () {
        function ElasticLogger() {
            this.logger = (0, elasticLogger_1.create)({ type: elasticLogger_1.Type.PSG });
        }
        /**
         * @returns logger result or logs logger exception in script log
         */
        ElasticLogger.prototype.log = function (logEntry, logLevel) {
            if (logLevel === void 0) { logLevel = LogLevel.INFO; }
            if (logLevel === LogLevel.INFO)
                return this.logInfo(logEntry);
            if (logLevel === LogLevel.ERROR)
                return this.logError(logEntry);
        };
        ElasticLogger.prototype.logInfo = function (logEntry) {
            try {
                log.debug({ title: "Logged in ElasticLogger", details: logEntry });
                return this.logger.info(logEntry);
            }
            catch (err) {
                log.error({ title: "Error logging in ElasticLogger", details: err });
            }
        };
        ElasticLogger.prototype.logError = function (logEntry) {
            try {
                log.debug({ title: "Logged in ElasticLogger", details: logEntry });
                return this.logger.error(logEntry);
            }
            catch (err) {
                log.error({ title: "Error logging in ElasticLogger", details: err });
            }
        };
        return ElasticLogger;
    }());
    exports.ElasticLogger = ElasticLogger;
});
