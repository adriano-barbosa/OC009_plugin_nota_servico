/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * Fetches and processes Finance Charges
 *
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "N/log", "../../entity/fineInterestEntity", "../../entity/fineInterestCreationRequestEntity", "../../const/translationKeys", "../../translator/translator", "../../lib/emailLib", "../../lib/dateTimeClientLib", "../../enum/fineAndInterestRequestStatusEnum", "../../types/fineInterest", "../../types/fineInterestPurchase"], function (require, exports, log, fineInterestEntity_1, fineInterestCreationRequestEntity_1, translationKeys_1, translator_1, emailLib_1, dateTimeClientLib_1, fineAndInterestRequestStatusEnum_1, fineInterest_1, fineInterestPurchase_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.summarize = exports.map = exports.getInputData = void 0;
    var getInputData = function (_context) {
        var pendingCreationRequests = (0, fineInterestCreationRequestEntity_1.getPendingFineInterestCreationRequest)();
        log.debug("getInputData return value", JSON.stringify(pendingCreationRequests));
        return pendingCreationRequests;
    };
    exports.getInputData = getInputData;
    var map = function (context) {
        log.debug("map value", context.value);
        var pendingCreationRequest = JSON.parse(context.value);
        try {
            (0, fineInterestCreationRequestEntity_1.updateCreationRequestFields)(pendingCreationRequest.internalId, fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Processing);
            var requestParameters = pendingCreationRequest.requestParameters;
            requestParameters.forEach(function (requestParameter) {
                var transactionType = requestParameter.invoiceId ? fineInterest_1.FineInterestCustomTransactionType : fineInterestPurchase_1.FineInterestPurchaseCustomTransactionType;
                var transactionId = requestParameter.invoiceId || requestParameter.vendorBillId;
                var mandatoryFields = (0, fineInterestEntity_1.getFineInterestMandatoryFields)(transactionType, transactionId);
                if (mandatoryFields) {
                    (0, fineInterestEntity_1.createFineInterestTransaction)(transactionType, requestParameter, mandatoryFields, pendingCreationRequest);
                }
            });
        }
        catch (e) {
            log.error("Error on map stage", e);
            (0, fineInterestCreationRequestEntity_1.updateFailedPendingCreateRequest)(pendingCreationRequest.internalId, e);
            throw e;
        }
    };
    exports.map = map;
    var summarize = function (_summary) {
        var createdTransactionData = (0, fineInterestCreationRequestEntity_1.getFineInterestBatchProcessingResults)();
        if (createdTransactionData && createdTransactionData.length > 0) {
            createdTransactionData.forEach(function (result) {
                var startDate = (0, dateTimeClientLib_1.getUserFormattedDate)(result.requestParameters[0].startDate.toString());
                var endDate = (0, dateTimeClientLib_1.getUserFormattedDate)(result.requestParameters[0].endDate.toString());
                var transactionType = result.requestParameters[0].invoiceId ? fineInterest_1.FineInterestCustomTransactionType : fineInterestPurchase_1.FineInterestPurchaseCustomTransactionType;
                (0, emailLib_1.sendEmail)({
                    sender: result.owner,
                    recipients: [result.owner],
                    subject: (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINANCE_CHARGES_APPLIED_CHARGES_EMAIL_SUBJECT),
                    body: (0, translator_1.translate)(transactionType === fineInterest_1.FineInterestCustomTransactionType
                        ? translationKeys_1.TranslationKeys.FINANCE_CHARGES_APPLIED_CHARGES_EMAIL_BODY
                        : translationKeys_1.TranslationKeys.FINANCE_CHARGES_PURCHASE_APPLIED_CHARGES_EMAIL_BODY, [result.employeeName, result.subsidiaryName, startDate, endDate])
                });
                (0, fineInterestCreationRequestEntity_1.updateCompletedPendingRequest)(result.creationRequest, result.transactionCount);
            });
        }
        var pendingCreationRequests = (0, fineInterestCreationRequestEntity_1.getPendingFineInterestCreationRequest)();
        log.debug("summarize", "number of requests for next run: " + pendingCreationRequests.length);
        if (pendingCreationRequests.length > 0) {
            (0, fineInterestCreationRequestEntity_1.queueFineInterestBatchProcessing)();
        }
    };
    exports.summarize = summarize;
});
