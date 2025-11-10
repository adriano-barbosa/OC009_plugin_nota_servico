/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "../entity/cnabDeliveryFileEntity", "../entity/scriptEntity", "./logger/elasticLoggerLib", "N/config", "../entity/fileEntity", "../entity/cnabReturnFileEntity", "./lfbApiLib", "./roundingLib", "../dao/dao", "../types/cnabDeliveryFile", "../types/cnabReturnFile", "../types/cnabReturnFileStatus", "../types/cnabStandard"], function (require, exports, cnabDeliveryFileEntity_1, scriptEntity_1, elasticLoggerLib_1, config, fileEntity_1, cnabReturnFileEntity_1, lfbApiLib_1, roundingLib_1, dao_1, cnabDeliveryFile_1, cnabReturnFile_1, cnabReturnFileStatus_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.logCnabDeliveryFileStatusEvent = exports.logCnabReturnFileStatusEvent = exports.BrlCnabEventLogEnum = void 0;
    var BrlCnabEventLogEnum;
    (function (BrlCnabEventLogEnum) {
        BrlCnabEventLogEnum["CnabInstallmentsPreparationStarted"] = "CNAB Installments Preparation Started";
        BrlCnabEventLogEnum["CnabFileGenerationStarted"] = "CNAB File Generation Started";
        BrlCnabEventLogEnum["CnabFileGenerationFinished"] = "CNAB File Generation Finished";
        BrlCnabEventLogEnum["CnabFileImportFinished"] = "CNAB Return File Finished"; // MR LFB File Import Finished
    })(BrlCnabEventLogEnum = exports.BrlCnabEventLogEnum || (exports.BrlCnabEventLogEnum = {}));
    function logCnabReturnFileStatusEvent(cnabReturnFileId) {
        var _a;
        var logData = (0, cnabReturnFileEntity_1.getCnabReturnFileDataLogById)(cnabReturnFileId);
        if (!logData || logData.status == cnabReturnFileStatus_1.CnabReturnFileStatusList.Processing)
            return;
        var lookupFieldsResult = new dao_1.SearchWrapper(cnabReturnFile_1.CnabReturnFileRecordType).lookupFields(cnabReturnFileId, [cnabReturnFile_1.CnabReturnFileFields.File]);
        var cnabReturnFileSize = (0, fileEntity_1.getFileSizeById)((_a = lookupFieldsResult[cnabReturnFile_1.CnabReturnFileFields.File]) === null || _a === void 0 ? void 0 : _a.value);
        var startTime = new Date(logData.datetime).getTime();
        var duration = (0, roundingLib_1.minus)(new Date().getTime(), startTime);
        var durationSeconds = (0, roundingLib_1.roundOff)((0, roundingLib_1.divide)(duration, 1000), 0);
        var logEntry = {
            featureName: BrlCnabEventLogEnum.CnabFileImportFinished,
            bank: logData.bank,
            subType: logData.standard,
            subsidiary: logData.subsidiary,
            taskDuration: durationSeconds,
            transactionFlowId: getTransactionFlowId(cnabReturnFileId, false),
            rowCount: getEstimatedReturnFileRowCount(cnabReturnFileSize, logData.standard),
            requestLayout: logData.layout,
            requestStatus: logData.status,
            occurrenceCount: logData.occurrenceCount,
            logCount: logData.processingLogsCount
        };
        var concurrencyLimit = (0, scriptEntity_1.getScriptDeploymentConcurrencyLimit)(lfbApiLib_1.LfbFileImporterMapReduceScriptDeploymentId);
        if (concurrencyLimit) {
            logEntry.instanceCount = concurrencyLimit;
        }
        (0, elasticLoggerLib_1.logEventInfo)(logEntry);
    }
    exports.logCnabReturnFileStatusEvent = logCnabReturnFileStatusEvent;
    function logCnabDeliveryFileStatusEvent(cnabDeliveryFileId, event) {
        var cnabDeliveryFileStatusLogData = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileDataLogById)(cnabDeliveryFileId);
        if (cnabDeliveryFileStatusLogData) {
            var logEntry = {
                featureName: event,
                bank: cnabDeliveryFileStatusLogData.bank,
                subType: cnabDeliveryFileStatusLogData.standard,
                subsidiary: cnabDeliveryFileStatusLogData.subsidiary,
                transactionFlowId: getTransactionFlowId(cnabDeliveryFileId, true),
                rowCount: cnabDeliveryFileStatusLogData.installmentsCount,
                requestLayout: cnabDeliveryFileStatusLogData.layout
            };
            if (event === BrlCnabEventLogEnum.CnabFileGenerationStarted || event === BrlCnabEventLogEnum.CnabInstallmentsPreparationStarted) {
                logEntry.startDate = new Date().toISOString();
            }
            if (event === BrlCnabEventLogEnum.CnabFileGenerationFinished) {
                logEntry.endDate = new Date().toISOString();
                logEntry.requestStatus = cnabDeliveryFileStatusLogData.status;
            }
            if (cnabDeliveryFileStatusLogData.purpose) {
                logEntry.operationType = cnabDeliveryFileStatusLogData.purpose;
            }
            var concurrencyLimit = (0, scriptEntity_1.getScriptDeploymentConcurrencyLimit)(cnabDeliveryFile_1.CnabDeliveryFileDeploymentId);
            if (concurrencyLimit) {
                logEntry.instanceCount = concurrencyLimit;
            }
            (0, elasticLoggerLib_1.logEventInfo)(logEntry);
        }
    }
    exports.logCnabDeliveryFileStatusEvent = logCnabDeliveryFileStatusEvent;
    function getTransactionFlowId(cnabDeliveryFileId, isDelivery) {
        var companyInformation = config.load({ type: config.Type.COMPANY_INFORMATION });
        var companyId = companyInformation.getValue({ fieldId: "companyid" });
        var idCode = isDelivery ? "D" : "R";
        return "".concat(companyId, "_").concat(idCode, "_").concat(cnabDeliveryFileId);
    }
    function getEstimatedReturnFileRowCount(fileSize, standard) {
        var lineSize = 1;
        switch (standard) {
            case cnabStandard_1.CnabStandardValues.CNAB240:
                lineSize = 240;
                break;
            case cnabStandard_1.CnabStandardValues.CNAB400:
                lineSize = 400;
                break;
            case cnabStandard_1.CnabStandardValues.CNAB750:
                lineSize = 750;
                break;
        }
        return (0, roundingLib_1.roundOff)((0, roundingLib_1.divide)(fileSize, lineSize), 0);
    }
});
