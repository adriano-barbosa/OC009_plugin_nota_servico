/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/salesDiscountRequestStatusDAO", "../dao/salesDiscountCreationRequestDAO", "../dao/scheduledScriptInstanceDAO", "../lib/emailLib", "../translator/translator", "../const/translationKeys", "../lib/dateTimeClientLib", "../types/salesDiscountCreationRequest"], function (require, exports, salesDiscountRequestStatusDAO_1, salesDiscountCreationRequestDAO_1, scheduledScriptInstanceDAO_1, emailLib_1, translator_1, translationKeys_1, dateTimeClientLib_1, salesDiscountCreationRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sendRequestCompletionEmail = exports.getSalesDiscountCreationRequestsByIds = exports.addSalesDiscountRequestData = exports.updateSalesDiscountCreationRequestWithStatus = exports.getPendingSalesDiscountCreationRequests = exports.installmentsArrayToObject = exports.formatInstallmentsAndTransaction = exports.SalesDiscountMapReduceDeploymentId = exports.SalesDiscountMapReduceScriptId = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SalesDiscountMapReduceScriptId = "customscript_brl_mr_sales_discount";
    exports.SalesDiscountMapReduceDeploymentId = "customdeploy_brl_mr_sales_discount";
    var formatInstallmentsAndTransaction = function (installmentsAndTransaction) {
        if (!installmentsAndTransaction)
            return [];
        return installmentsAndTransaction.split("|").map(function (transaction) { return transaction.replace("-", "|"); });
    };
    exports.formatInstallmentsAndTransaction = formatInstallmentsAndTransaction;
    function installmentsArrayToObject(installmentsAndTransactionIds) {
        var installmentsObject = {};
        installmentsAndTransactionIds.forEach(function (installmentReference) {
            var installmentReferenceSplit = installmentReference.split("|");
            var invoiceId = installmentReferenceSplit[0];
            var installmentNumber = Number(installmentReferenceSplit[1]);
            if (!installmentsObject[invoiceId]) {
                installmentsObject[invoiceId] = [];
            }
            installmentsObject[invoiceId].push(installmentNumber);
        });
        return installmentsObject;
    }
    exports.installmentsArrayToObject = installmentsArrayToObject;
    var getPendingSalesDiscountCreationRequests = function () {
        return (0, salesDiscountCreationRequestDAO_1.queryPendingSalesDiscountCreationRequests)();
    };
    exports.getPendingSalesDiscountCreationRequests = getPendingSalesDiscountCreationRequests;
    var updateSalesDiscountCreationRequestWithStatus = function (salesDiscountCreationRequestId, statusExternalId) {
        var status = (0, salesDiscountRequestStatusDAO_1.querySalesDiscountRequestStatusExternalId)(statusExternalId);
        (0, salesDiscountCreationRequestDAO_1.updateSalesDiscountCreationRequest)(salesDiscountCreationRequestId, [{ id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status, value: status }]);
    };
    exports.updateSalesDiscountCreationRequestWithStatus = updateSalesDiscountCreationRequestWithStatus;
    var addSalesDiscountRequestData = function (salesDiscountRequestData) {
        var requestId = (0, salesDiscountCreationRequestDAO_1.createSalesDiscountRequestData)(salesDiscountRequestData);
        (0, scheduledScriptInstanceDAO_1.queueMapReduce)(exports.SalesDiscountMapReduceScriptId, exports.SalesDiscountMapReduceDeploymentId);
        return requestId;
    };
    exports.addSalesDiscountRequestData = addSalesDiscountRequestData;
    var getSalesDiscountCreationRequestsByIds = function (requestIds) {
        return (0, salesDiscountCreationRequestDAO_1.querySalesDiscountCreationRequestsByIds)(requestIds);
    };
    exports.getSalesDiscountCreationRequestsByIds = getSalesDiscountCreationRequestsByIds;
    var sendRequestCompletionEmail = function (salesDiscountCreationRequest) {
        var startDate = (0, dateTimeClientLib_1.getUserFormattedDateFromDate)(salesDiscountCreationRequest.startDate);
        var endDate = (0, dateTimeClientLib_1.getUserFormattedDateFromDate)(salesDiscountCreationRequest.endDate);
        (0, emailLib_1.sendEmail)({
            sender: salesDiscountCreationRequest.owner,
            recipients: [salesDiscountCreationRequest.owner],
            subject: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SALES_DISCOUNT_APPLIED_DISCOUNT_EMAIL_SUBJECT),
            body: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SALES_DISCOUNT_APPLIED_DISCOUNT_EMAIL_BODY, [
                salesDiscountCreationRequest.employeeName,
                salesDiscountCreationRequest.subsidiaryName,
                startDate,
                endDate
            ])
        });
    };
    exports.sendRequestCompletionEmail = sendRequestCompletionEmail;
});
