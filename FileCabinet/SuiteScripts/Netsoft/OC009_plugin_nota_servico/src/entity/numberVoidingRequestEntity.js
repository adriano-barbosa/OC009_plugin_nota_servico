/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/numberVoidingRequestDAO", "../dao/dao", "../dao/voidingRequestStatusDAO", "../types/numberVoidingRequest", "../types/voidingRequestStatus"], function (require, exports, numberVoidingRequestDAO_1, dao_1, voidingRequestStatusDAO_1, numberVoidingRequest_1, voidingRequestStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateNumberVoidingRequestWithStatus = exports.createNumberVoidingRequest = exports.getPendingNumberVoidingRequests = exports.getNumbersInProcessToVoid = exports.NumberVoidingRequestDeploymentId = exports.NumberVoidingRequestScriptId = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.NumberVoidingRequestScriptId = "customscript_brl_mr_number_voiding";
    exports.NumberVoidingRequestDeploymentId = "customdeploy_brl_mr_number_voiding";
    // Stryker restore all
    function getNumbersInProcessToVoid(options) {
        return (0, numberVoidingRequestDAO_1.queryNumbersInProcessToVoid)(options);
    }
    exports.getNumbersInProcessToVoid = getNumbersInProcessToVoid;
    function getPendingNumberVoidingRequests() {
        return (0, numberVoidingRequestDAO_1.queryPendingNumberVoidingRequests)();
    }
    exports.getPendingNumberVoidingRequests = getPendingNumberVoidingRequests;
    function createNumberVoidingRequest(options) {
        var numberVoidingRequestWrapper = new dao_1.RecordWrapper(numberVoidingRequest_1.NumberVoidingRequestRecordType);
        var status = (0, voidingRequestStatusDAO_1.queryVoidingRequestStatusIdByExternalId)(voidingRequestStatus_1.VoidingRequestStatusValues.Pending);
        var fields = [
            { id: numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary, value: options.subsidiary },
            { id: numberVoidingRequest_1.NumberVoidingRequestFields.EDocumentSeries, value: options.eDocumentSeries },
            { id: numberVoidingRequest_1.NumberVoidingRequestFields.VoidedEDocumentNumbers, value: options.numbersToVoid },
            { id: numberVoidingRequest_1.NumberVoidingRequestFields.Status, value: status }
        ];
        numberVoidingRequestWrapper.create(fields, false, false);
        return numberVoidingRequestWrapper.recordObj.save();
    }
    exports.createNumberVoidingRequest = createNumberVoidingRequest;
    function updateNumberVoidingRequestWithStatus(numberVoidingRequestId, statusExternalId, statusDetails) {
        if (statusDetails === void 0) { statusDetails = ""; }
        var cnabDeliveryFileWrapper = new dao_1.RecordWrapper(numberVoidingRequest_1.NumberVoidingRequestRecordType);
        var status = (0, voidingRequestStatusDAO_1.queryVoidingRequestStatusIdByExternalId)(statusExternalId);
        cnabDeliveryFileWrapper.submitFields(numberVoidingRequestId, [
            {
                id: numberVoidingRequest_1.NumberVoidingRequestFields.Status,
                value: status
            },
            {
                id: numberVoidingRequest_1.NumberVoidingRequestFields.StatusDetails,
                value: statusDetails
            }
        ]);
    }
    exports.updateNumberVoidingRequestWithStatus = updateNumberVoidingRequestWithStatus;
});
