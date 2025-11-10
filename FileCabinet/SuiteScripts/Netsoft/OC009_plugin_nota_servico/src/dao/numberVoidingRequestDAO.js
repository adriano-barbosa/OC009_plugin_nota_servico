/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/numberVoidingProcess", "../enum/certifiedEDocumentStatusEnum", "../types/numberVoidingRequest", "../types/voidingRequestStatus"], function (require, exports, dao_1, numberVoidingProcess_1, certifiedEDocumentStatusEnum_1, numberVoidingRequest_1, voidingRequestStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryNumberVoidingRequestIdByProcessId = exports.queryHasPendingProcesses = exports.setNumberVoidingRequestStatusAsCompleted = exports.queryPendingNumberVoidingRequests = exports.queryNumbersInProcessToVoid = void 0;
    function queryNumbersInProcessToVoid(options) {
        var numbersInProcess = [];
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.VoidedEDocumentNumbers, "\n        FROM\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, " (NOLOCK)\n            INNER JOIN ").concat(voidingRequestStatus_1.VoidingRequestStatusList, " (NOLOCK) \n            ON ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.Id, " =  ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Status, "\n        WHERE\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.EDocumentSeries, " = ").concat(options.eDocumentSeries, " AND \n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary, " = ").concat(options.subsidiary, " AND \n            ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.ScriptId, " IN (\n                '").concat(voidingRequestStatus_1.VoidingRequestStatusValues.Pending, "',\n                '").concat(voidingRequestStatus_1.VoidingRequestStatusValues.Processing, "'\n            )\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        queryResult.forEach(function (result) {
            var numbers = JSON.parse(result[numberVoidingRequest_1.NumberVoidingRequestFields.VoidedEDocumentNumbers]);
            if (numbers) {
                numbersInProcess.push.apply(numbersInProcess, numbers.map(function (item) { return Number(item.number); }));
            }
        });
        return numbersInProcess;
    }
    exports.queryNumbersInProcessToVoid = queryNumbersInProcessToVoid;
    function queryPendingNumberVoidingRequests() {
        var pendingRequests = [];
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Id, ",\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary, ",\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.EDocumentSeries, ",\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.VoidedEDocumentNumbers, "\n        FROM\n            ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, " (NOLOCK)\n            INNER JOIN ").concat(voidingRequestStatus_1.VoidingRequestStatusList, " (NOLOCK) ON \n                       ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.Id, " =  ").concat(numberVoidingRequest_1.NumberVoidingRequestRecordType, ".").concat(numberVoidingRequest_1.NumberVoidingRequestFields.Status, "\n        WHERE\n            ").concat(voidingRequestStatus_1.VoidingRequestStatusList, ".").concat(voidingRequestStatus_1.VoidingRequestStatusFields.ScriptId, " IN ('").concat(voidingRequestStatus_1.VoidingRequestStatusValues.Pending, "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        queryResult.forEach(function (result) {
            pendingRequests.push({
                id: result[numberVoidingRequest_1.NumberVoidingRequestFields.Id],
                subsidiary: result[numberVoidingRequest_1.NumberVoidingRequestFields.Subsidiary],
                eDocumentSeries: result[numberVoidingRequest_1.NumberVoidingRequestFields.EDocumentSeries],
                numbers: JSON.parse(result[numberVoidingRequest_1.NumberVoidingRequestFields.VoidedEDocumentNumbers])
            });
        });
        return pendingRequests;
    }
    exports.queryPendingNumberVoidingRequests = queryPendingNumberVoidingRequests;
    function setNumberVoidingRequestStatusAsCompleted(numberVoidingProcessId) {
        var hasPendingProcess = (0, exports.queryHasPendingProcesses)(numberVoidingProcessId);
        if (!hasPendingProcess) {
            var recordWrapperObj = new dao_1.RecordWrapper(numberVoidingRequest_1.NumberVoidingRequestRecordType);
            var fieldValues = [
                {
                    id: numberVoidingRequest_1.NumberVoidingRequestFields.Status,
                    value: new dao_1.CustomListWrapper(voidingRequestStatus_1.VoidingRequestStatusList).getCustomListOptionId(voidingRequestStatus_1.VoidingRequestStatusValues.Completed)
                }
            ];
            var numberVoidingRequestId = (0, exports.queryNumberVoidingRequestIdByProcessId)(numberVoidingProcessId);
            recordWrapperObj.submitFields(numberVoidingRequestId, fieldValues);
        }
    }
    exports.setNumberVoidingRequestStatusAsCompleted = setNumberVoidingRequestStatusAsCompleted;
    var queryHasPendingProcesses = function (numberVoidingProcessId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, "\n        FROM\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK)\n            JOIN ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK) AS process ON process.").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, " = ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, "\n            JOIN ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " (NOLOCK) ON ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.Id, " = process.").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Status, "\n        WHERE\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, " = ").concat(numberVoidingProcessId, " AND \n            ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.ScriptId, " IN ('").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted, "', '").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification, "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        return queryResult.length > 0;
    };
    exports.queryHasPendingProcesses = queryHasPendingProcesses;
    var queryNumberVoidingRequestIdByProcessId = function (numberVoidingProcessId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var numberVoidingRequestId = null;
        var sql = "\n        SELECT\n            ".concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest, " AS id\n        FROM\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, " (NOLOCK)\n        WHERE\n            ").concat(numberVoidingProcess_1.NumberVoidingProcessRecordType, ".").concat(numberVoidingProcess_1.NumberVoidingProcessFields.Id, " = ").concat(numberVoidingProcessId, " \n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            numberVoidingRequestId = queryResult[0]["id"];
        }
        return numberVoidingRequestId;
    };
    exports.queryNumberVoidingRequestIdByProcessId = queryNumberVoidingRequestIdByProcessId;
});
