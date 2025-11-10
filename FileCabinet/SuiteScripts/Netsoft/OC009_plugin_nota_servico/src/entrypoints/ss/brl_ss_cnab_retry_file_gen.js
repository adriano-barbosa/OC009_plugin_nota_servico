/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/log", "../../entity/cnabDeliveryFileStatusEntity", "../../entity/cnabDeliveryFileEntity", "../../lib/lfbApiLib", "../../const/constants", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../spa/constants"], function (require, exports, log, cnabDeliveryFileStatusEntity_1, cnabDeliveryFileEntity_1, lfbApiLib_1, constants_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, constants_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var pendingGenerationStatusId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile);
            var retryContext = JSON.parse(context.request.body);
            (0, cnabDeliveryFileEntity_1.submitCnabDeliveryFields)(retryContext.cnabDeliveryFileId, [
                { id: cnabDeliveryFile_1.CnabDeliveryFileFields.Status, value: pendingGenerationStatusId.id },
                { id: cnabDeliveryFile_1.CnabDeliveryFileFields.ShowBannerMessage, value: true }
            ]);
            (0, lfbApiLib_1.createLFBFileProcessingRequest)({
                requestType: lfbApiLib_1.LfbRequestType.Build,
                fileLayoutId: retryContext.fileLayoutId,
                subsidiaryId: retryContext.subsidiaryId,
                startDate: retryContext.startDate,
                endDate: retryContext.endDate,
                requestParameters: {
                    installmentsAndTransactionIds: retryContext.installmentsAndTransactionIds,
                    bankingInformationId: retryContext.bankingInformationId
                },
                processInExpressQueue: true,
                processedFileFolderId: retryContext.processedFileFolderId,
                sourceRecordType: constants_2.CnabDeliveryFileRecordType,
                sourceRecordId: retryContext.cnabDeliveryFileId,
                appId: constants_1.Constants.SUITEAPP_ID
            });
        }
        catch (err) {
            log.error("Error occurred during CNAB Delivery File Reprocessing", err);
            throw err;
        }
    }
    exports.onRequest = onRequest;
});
