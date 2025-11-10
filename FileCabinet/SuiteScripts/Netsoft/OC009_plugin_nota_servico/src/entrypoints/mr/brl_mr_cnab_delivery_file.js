/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * Fetches and processes pending CNAB delivery file requests
 *
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "N/log", "../../entity/cnabDeliveryFileEntity", "../../lib/arrayLib", "../../runtime/runtime", "../../const/translationKeys", "../../lib/cnabLogLib", "../../translator/translator", "../../lib/mapReduceUtilsLib", "../../error/customError", "../../lib/cnabUtilsServerLib", "../../types/cnabTypes", "../../classes/cnab/CnabDeliveryProcess240", "../../classes/cnab/CnabDeliveryProcess400", "../../classes/cnab/CnabDeliveryProcess750", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard", "../../const/constants"], function (require, exports, log, cnabDeliveryFileEntity_1, arrayLib_1, runtime_1, translationKeys_1, cnabLogLib_1, translator_1, mapReduceUtilsLib_1, customError_1, cnabUtilsServerLib_1, cnabTypes_1, CnabDeliveryProcess240_1, CnabDeliveryProcess400_1, CnabDeliveryProcess750_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, cnabStandard_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getProcessBatchSize = exports.summarize = exports.reduce = exports.getInputData = exports.instantiateCnabStandardClass = void 0;
    var DEFAULT_BATCH_SIZE = 10;
    var BATCH_SIZE_MAX_VALUE = 15;
    var instantiateCnabStandardClass = function (cnabStandard) {
        if (cnabStandard === cnabStandard_1.CnabStandardValues.CNAB240)
            return new CnabDeliveryProcess240_1.CnabDeliveryProcess240();
        if (cnabStandard === cnabStandard_1.CnabStandardValues.CNAB400)
            return new CnabDeliveryProcess400_1.CnabDeliveryProcess400();
        if (cnabStandard === cnabStandard_1.CnabStandardValues.CNAB750)
            return new CnabDeliveryProcess750_1.CnabDeliveryProcess750();
        throw new customError_1.CustomError("INVALID_CNAB_STANDARD", "The given ".concat(cnabStandard, " value is not a valid CNAB standard."));
    };
    exports.instantiateCnabStandardClass = instantiateCnabStandardClass;
    var getInputData = function (_context) {
        var inputData = [];
        var getInputDataStartTime = new Date().getTime();
        var batchSize = (0, exports.getProcessBatchSize)();
        try {
            var pendingCnabDeliveryFiles = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFilesByStatus)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingGeneration);
            if (pendingCnabDeliveryFiles && pendingCnabDeliveryFiles.length > 0) {
                var pendingCnabDeliveryFile = pendingCnabDeliveryFiles[0];
                var cnabStandardClass = (0, exports.instantiateCnabStandardClass)(pendingCnabDeliveryFile.cnabStandard);
                var preparedInstallments = cnabStandardClass.prepareCnabDeliveryFile(pendingCnabDeliveryFile, batchSize);
                inputData = (0, arrayLib_1.convertArrayItemsToJsonString)(preparedInstallments);
            }
        }
        catch (e) {
            log.error("Error on getInputData stage", JSON.stringify(e));
        }
        log.debug("Remaining governance at the end of getInputData stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("getInputData time (ms)", new Date().getTime() - getInputDataStartTime);
        log.debug("getInputData stage: inputData", inputData);
        return inputData;
    };
    exports.getInputData = getInputData;
    var reduce = function (context) {
        var reduceStartTime = new Date().getTime();
        var preparedInstallments = JSON.parse(context.values[0]);
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(String(preparedInstallments.cnabDeliveryFileId));
        log.debug("reduce stage: preparedInstallments", preparedInstallments);
        log.debug("reduce stage: cnabDeliveryFile", cnabDeliveryFile);
        try {
            var cnabStandardClass = (0, exports.instantiateCnabStandardClass)(cnabDeliveryFile.cnabStandard);
            context.write(cnabTypes_1.ContextKeysEnum.CNAB_DELIVERY_FILE_ID, String(cnabDeliveryFile.id));
            cnabStandardClass.processInstallment(cnabDeliveryFile, preparedInstallments.transactionId, preparedInstallments.installments);
        }
        catch (e) {
            if (e.name == constants_1.Constants.RCRD_HAS_BEEN_CHANGED_ERROR) {
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: cnabDeliveryFile === null || cnabDeliveryFile === void 0 ? void 0 : cnabDeliveryFile.id,
                    invoice: preparedInstallments.transactionId,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_RCRD_HAS_BEEN_CHANGED_ERROR_MSG)
                });
            }
            else {
                log.error("Error on reduce stage", e);
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: cnabDeliveryFile === null || cnabDeliveryFile === void 0 ? void 0 : cnabDeliveryFile.id,
                    invoice: preparedInstallments.transactionId,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_UNEXPECTED_ERROR_MSG, [e])
                });
            }
        }
        log.debug("Remaining governance at the end of reduce stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("reduce time (ms)", new Date().getTime() - reduceStartTime);
    };
    exports.reduce = reduce;
    var summarize = function (context) {
        var summarizeStartTime = new Date().getTime();
        var cnabDeliveryFileId = (0, mapReduceUtilsLib_1.getSummaryOutputValueByKey)(context.output, cnabTypes_1.ContextKeysEnum.CNAB_DELIVERY_FILE_ID);
        log.debug("summarize stage: cnabDeliveryFileId", cnabDeliveryFileId);
        try {
            var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(cnabDeliveryFileId);
            var cnabStandardClass = (0, exports.instantiateCnabStandardClass)(cnabDeliveryFile.cnabStandard);
            cnabStandardClass.completeCnabDeliveryFileProcess(cnabDeliveryFile);
        }
        catch (e) {
            log.error("Error on summarize stage", JSON.stringify(e));
            (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                cnabFileId: Number(cnabDeliveryFileId),
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_UNEXPECTED_ERROR_MSG, [e])
            });
        }
        finally {
            queueNextProcessing();
        }
        log.debug("Remaining governance at the end of summarize stage", runtime_1.Runtime.getRemainingUsage());
        log.debug("summarize time (ms)", new Date().getTime() - summarizeStartTime);
    };
    exports.summarize = summarize;
    var getProcessBatchSize = function () {
        var batchSize = Number(runtime_1.Runtime.getCurrentScript().getParameter({
            name: cnabDeliveryFile_1.CnabDeliveryFileMapReduceParameters.BatchSize
        }));
        if (batchSize > BATCH_SIZE_MAX_VALUE) {
            batchSize = BATCH_SIZE_MAX_VALUE;
        }
        return batchSize || DEFAULT_BATCH_SIZE;
    };
    exports.getProcessBatchSize = getProcessBatchSize;
    var queueNextProcessing = function () {
        var pendingCnabDeliveryFiles = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFilesByStatus)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingGeneration);
        if (pendingCnabDeliveryFiles.length > 0) {
            log.audit("summarize", "number of requests for next run: " + pendingCnabDeliveryFiles.length);
            (0, cnabUtilsServerLib_1.queueCnabFileDeliveryProcessing)();
        }
    };
});
