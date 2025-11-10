/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType MapReduceScript
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../entity/salesDiscountCreationRequestEntity", "../../dao/scheduledScriptInstanceDAO", "../../entity/salesDiscountCreationLogEntity", "../../entity/salesDiscountEntity", "../../entity/salesDiscountStatusEntity", "../../types/salesDiscountRequestStatus", "../../types/salesDiscountStatus"], function (require, exports, tslib_1, log, salesDiscountCreationRequestEntity_1, scheduledScriptInstanceDAO_1, salesDiscountCreationLogEntity_1, salesDiscountEntity_1, salesDiscountStatusEntity_1, salesDiscountRequestStatus_1, salesDiscountStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountCreationRequestIdFromContextOutput = exports.summarize = exports.reduce = exports.map = exports.getInputData = void 0;
    function getInputData(_context) {
        var inputData = [];
        try {
            inputData = (0, salesDiscountCreationRequestEntity_1.getPendingSalesDiscountCreationRequests)();
        }
        catch (error) {
            log.error("Error on getInputData stage", error);
        }
        return inputData;
    }
    exports.getInputData = getInputData;
    function map(context) {
        var pendingRequest = JSON.parse(context.value);
        try {
            (0, salesDiscountCreationRequestEntity_1.updateSalesDiscountCreationRequestWithStatus)(pendingRequest.id, salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processing);
            pendingRequest.installmentAndTransactionIds.forEach(function (installment) {
                var installmentAndTransactionIdKey = "".concat(installment.invoiceId, "-").concat(installment.installmentNumber);
                var contextKey = "".concat(pendingRequest.id, "-").concat(installment.invoiceId, "-").concat(installment.installmentNumber);
                context.write(contextKey, {
                    salesDiscountCreationRequestId: pendingRequest.id,
                    invoiceId: installment.invoiceId,
                    installmentNumber: installment.installmentNumber,
                    discount: pendingRequest.discountData[installmentAndTransactionIdKey].discount,
                    customerId: pendingRequest.discountData[installmentAndTransactionIdKey].customerId,
                    subsidiaryId: pendingRequest.subsidiaryId
                });
            });
        }
        catch (error) {
            log.error("Error on map stage", error);
            (0, salesDiscountCreationRequestEntity_1.updateSalesDiscountCreationRequestWithStatus)(pendingRequest.id, salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Failed);
        }
    }
    exports.map = map;
    function reduce(context) {
        var installmentProcess = JSON.parse(context.values[0]);
        var salesDiscountCreationLogMandatoryFields = (0, salesDiscountCreationLogEntity_1.getSalesDiscountCreationLogFieldsFromInstallment)(installmentProcess);
        try {
            (0, salesDiscountCreationLogEntity_1.addSalesDiscountCreationLog)(tslib_1.__assign(tslib_1.__assign({}, salesDiscountCreationLogMandatoryFields), { status: (0, salesDiscountStatusEntity_1.getSalesDiscountStatusIdByScriptId)(salesDiscountStatus_1.SalesDiscountStatusOptions.ApplyingDiscount) }));
            var salesDiscountId = (0, salesDiscountEntity_1.createSalesDiscountAndApplyDiscount)(installmentProcess);
            if (salesDiscountId > 0) {
                (0, salesDiscountCreationLogEntity_1.updateSalesDiscountCreationLogByFilter)(salesDiscountCreationLogMandatoryFields, {
                    status: (0, salesDiscountStatusEntity_1.getSalesDiscountStatusIdByScriptId)(salesDiscountStatus_1.SalesDiscountStatusOptions.DiscountApplied),
                    salesDiscountId: salesDiscountId
                });
            }
        }
        catch (error) {
            log.error("Error on reduce stage", error);
            (0, salesDiscountCreationLogEntity_1.updateSalesDiscountCreationLogByFilter)(salesDiscountCreationLogMandatoryFields, {
                status: (0, salesDiscountStatusEntity_1.getSalesDiscountStatusIdByScriptId)(salesDiscountStatus_1.SalesDiscountStatusOptions.Failed),
                errorDescription: error.message
            });
        }
        context.write(context.key, installmentProcess.salesDiscountCreationRequestId.toString());
    }
    exports.reduce = reduce;
    function summarize(context) {
        try {
            var processedRequestsIds = (0, exports.getSalesDiscountCreationRequestIdFromContextOutput)(context.output);
            var processedRequestsMap_1 = (0, salesDiscountCreationRequestEntity_1.getSalesDiscountCreationRequestsByIds)(processedRequestsIds);
            if (processedRequestsIds.length > 0) {
                processedRequestsIds.forEach(function (requestId) {
                    (0, salesDiscountCreationRequestEntity_1.updateSalesDiscountCreationRequestWithStatus)(requestId, salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processed);
                    (0, salesDiscountCreationRequestEntity_1.sendRequestCompletionEmail)(processedRequestsMap_1[requestId]);
                });
            }
            var pendingSalesDiscountCreationRequests = (0, salesDiscountCreationRequestEntity_1.getPendingSalesDiscountCreationRequests)();
            if (pendingSalesDiscountCreationRequests.length > 0) {
                (0, scheduledScriptInstanceDAO_1.queueMapReduce)(salesDiscountCreationRequestEntity_1.SalesDiscountMapReduceScriptId, salesDiscountCreationRequestEntity_1.SalesDiscountMapReduceDeploymentId);
            }
        }
        catch (error) {
            log.error("Error on summarize stage", error);
        }
    }
    exports.summarize = summarize;
    var getSalesDiscountCreationRequestIdFromContextOutput = function (output) {
        var salesDiscountCreationRequestIds = {};
        output.iterator().each(function (_key, value) {
            salesDiscountCreationRequestIds[Number(value)] = Number(value);
            return true;
        });
        return Object.keys(salesDiscountCreationRequestIds).map(function (id) { return Number(id); });
    };
    exports.getSalesDiscountCreationRequestIdFromContextOutput = getSalesDiscountCreationRequestIdFromContextOutput;
});
