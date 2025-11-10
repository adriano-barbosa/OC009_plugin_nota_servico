/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./taskLib", "N/log", "../dao/dao", "./dateTimeClientLib", "../entity/cnabDeliveryFileEntity", "../entity/cnabGenerationPurposeEntity", "../types/cnabDeliveryFile", "../types/cnabStandard"], function (require, exports, taskLib_1, log, dao_1, dateTimeClientLib_1, cnabDeliveryFileEntity_1, cnabGenerationPurposeEntity_1, cnabDeliveryFile_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createCnabDeliveryFileRequest = exports.queueCnabRemoveInstallmentsFromFileProcessing = exports.queueCnabFileDeliveryProcessing = void 0;
    var queueCnabFileDeliveryProcessing = function () {
        try {
            var result = (0, taskLib_1.queueMapReduceScript)(cnabDeliveryFile_1.CnabDeliveryFileScriptId, cnabDeliveryFile_1.CnabDeliveryFileDeploymentId);
            log.debug("queueMapReduceScript result", result);
        }
        catch (e) {
            treatCnabQueueError(e, cnabDeliveryFile_1.CnabDeliveryFileScriptId, cnabDeliveryFile_1.CnabDeliveryFileDeploymentId);
        }
    };
    exports.queueCnabFileDeliveryProcessing = queueCnabFileDeliveryProcessing;
    var queueCnabRemoveInstallmentsFromFileProcessing = function () {
        try {
            var result = (0, taskLib_1.queueMapReduceScript)(cnabDeliveryFile_1.CnabRemoveInstallmentFromDeliveryFileScriptId, cnabDeliveryFile_1.CnabRemoveInstallmentFromDeliveryFileDeploymentId);
            log.debug("queueMapReduceScript result", result);
        }
        catch (e) {
            treatCnabQueueError(e, cnabDeliveryFile_1.CnabRemoveInstallmentFromDeliveryFileScriptId, cnabDeliveryFile_1.CnabRemoveInstallmentFromDeliveryFileDeploymentId);
        }
    };
    exports.queueCnabRemoveInstallmentsFromFileProcessing = queueCnabRemoveInstallmentsFromFileProcessing;
    function treatCnabQueueError(error, scriptId, deploymentId) {
        if (error !== null && error.name === "MAP_REDUCE_ALREADY_RUNNING") {
            log.audit("restartBatchProcessing", "It was attempted to restart the map/reduce script ".concat(scriptId, " with deployment ").concat(deploymentId, " but it is already running."));
        }
        else {
            log.error("error", error);
        }
    }
    var createCnabDeliveryFileRequest = function (cnabDeliveryFile) {
        var cnabDeliveryFileWrapper = new dao_1.RecordWrapper(cnabDeliveryFile_1.CnabDeliveryFileRecordType);
        var fields = [
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary, value: cnabDeliveryFile.subsidiaryId },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation, value: cnabDeliveryFile.bankInfoId },
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.Standard,
                value: (0, cnabDeliveryFileEntity_1.getCnabStandardIdByScriptId)(cnabDeliveryFile.cnabStandard)
            },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount, value: cnabDeliveryFile.totalAmount },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds, value: cnabDeliveryFile.installments },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.ShowBannerMessage, value: true },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate, value: (0, dateTimeClientLib_1.parseDate)(cnabDeliveryFile.startDate) },
            { id: cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate, value: (0, dateTimeClientLib_1.parseDate)(cnabDeliveryFile.endDate) }
        ];
        if (cnabDeliveryFile.cnabStandard === cnabStandard_1.CnabStandardValues.CNAB400) {
            fields.push({ id: cnabDeliveryFile_1.CnabDeliveryFileFields.GenerationPurpose, value: (0, cnabGenerationPurposeEntity_1.getCnabGenerationPurposeIdByScriptId)(cnabDeliveryFile.generationPurpose) });
        }
        if (cnabDeliveryFile.fileLayout) {
            fields.push({ id: cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout, value: cnabDeliveryFile.fileLayout });
        }
        if (cnabDeliveryFile.paymentData) {
            fields.push({ id: cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData, value: cnabDeliveryFile.paymentData });
        }
        cnabDeliveryFileWrapper.create(fields, false, false);
        var requestId = cnabDeliveryFileWrapper.recordObj.save();
        (0, exports.queueCnabFileDeliveryProcessing)();
        return requestId;
    };
    exports.createCnabDeliveryFileRequest = createCnabDeliveryFileRequest;
});
