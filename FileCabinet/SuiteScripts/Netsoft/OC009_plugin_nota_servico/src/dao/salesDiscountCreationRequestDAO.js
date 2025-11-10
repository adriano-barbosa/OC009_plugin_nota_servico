/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/salesDiscountRequestStatus", "./salesDiscountRequestStatusDAO", "../types/employee", "../lib/dateTimeClientLib", "../lib/formatLib", "../types/salesDiscountCreationRequest", "../types/subsidiary"], function (require, exports, dao_1, salesDiscountRequestStatus_1, salesDiscountRequestStatusDAO_1, employee_1, dateTimeClientLib_1, formatLib_1, salesDiscountCreationRequest_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createSalesDiscountRequestData = exports.convertStringToInstallmentAndTransactionIds = exports.updateSalesDiscountCreationRequest = exports.querySalesDiscountCreationRequestsByIds = exports.queryPendingSalesDiscountCreationRequests = void 0;
    var queryPendingSalesDiscountCreationRequests = function () {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT TOP 100\n            ".concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary, "\n        FROM\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, " (NOLOCK)\n        INNER JOIN ").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList, " (NOLOCK) ON (\n                ").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList, ".").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusFields.Id, " = ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status, "\n            )\n        WHERE\n            ").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList, ".").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusFields.ScriptId, " IN ('").concat(salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Pending, "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        var pendingRequests = [];
        queryResult.forEach(function (result) {
            pendingRequests.push({
                id: result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id],
                installmentAndTransactionIds: (0, exports.convertStringToInstallmentAndTransactionIds)(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds]),
                discountData: JSON.parse(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData]),
                subsidiaryId: result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary]
            });
        });
        return pendingRequests;
    };
    exports.queryPendingSalesDiscountCreationRequests = queryPendingSalesDiscountCreationRequests;
    var querySalesDiscountCreationRequestsByIds = function (requestIds) {
        if (!requestIds || requestIds.length <= 0)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Owner, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary, ",\n            NVL(").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName, ", ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, ") AS subsidiaryname,\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.EntityId, " as employeename,\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.StartDate, ",\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.EndDate, "\n        FROM\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, " (NOLOCK)\n        INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON (\n                ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, "\n            )\n        INNER JOIN ").concat(employee_1.EmployeeTable, " (NOLOCK) ON (\n                ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " = ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Owner, "\n            )\n        WHERE\n            ").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType, ".").concat(salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id, " IN ('").concat(requestIds.join("','"), "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        var salesDiscountCreationRequests = {};
        queryResult.forEach(function (result) {
            salesDiscountCreationRequests[result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id]] = {
                id: result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Id],
                installmentAndTransactionIds: (0, exports.convertStringToInstallmentAndTransactionIds)(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds]),
                discountData: JSON.parse(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData]),
                owner: result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Owner],
                subsidiaryId: result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary],
                subsidiaryName: result["subsidiaryname"],
                employeeName: result["employeename"],
                startDate: (0, formatLib_1.parseDateValue)(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.StartDate]),
                endDate: (0, formatLib_1.parseDateValue)(result[salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.EndDate])
            };
        });
        return salesDiscountCreationRequests;
    };
    exports.querySalesDiscountCreationRequestsByIds = querySalesDiscountCreationRequestsByIds;
    var updateSalesDiscountCreationRequest = function (salesDiscountCreationRequestId, fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType);
        recordWrapper.submitFields(salesDiscountCreationRequestId, fieldValues);
        return recordWrapper.recordObj;
    };
    exports.updateSalesDiscountCreationRequest = updateSalesDiscountCreationRequest;
    var convertStringToInstallmentAndTransactionIds = function (value) {
        if (!value)
            return [];
        var installmentAndTransactionIds = [];
        var items = value.split("|");
        items.forEach(function (item) {
            var separateItem = item.split("-");
            if (separateItem.length == 2) {
                installmentAndTransactionIds.push({
                    invoiceId: Number(separateItem[0]),
                    installmentNumber: Number(separateItem[1])
                });
            }
        });
        return installmentAndTransactionIds;
    };
    exports.convertStringToInstallmentAndTransactionIds = convertStringToInstallmentAndTransactionIds;
    var createSalesDiscountRequestData = function (salesDiscountRequestData) {
        var salesDiscountRequestWrapper = new dao_1.RecordWrapper(salesDiscountCreationRequest_1.SalesDiscountCreationRequestRecordType);
        var fields = [
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.InstallmentAndTransactionIds, value: salesDiscountRequestData.installments },
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.DiscountData, value: salesDiscountRequestData.discountData },
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Status, value: (0, salesDiscountRequestStatusDAO_1.querySalesDiscountRequestStatusByScriptId)(salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Pending).id },
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.Subsidiary, value: salesDiscountRequestData.subsidiaryId },
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.StartDate, value: (0, dateTimeClientLib_1.parseDate)(salesDiscountRequestData.startDate) },
            { id: salesDiscountCreationRequest_1.SalesDiscountCreationRequestFields.EndDate, value: (0, dateTimeClientLib_1.parseDate)(salesDiscountRequestData.endDate) }
        ];
        salesDiscountRequestWrapper.create(fields, false, false);
        var requestId = salesDiscountRequestWrapper.recordObj.save();
        return requestId;
    };
    exports.createSalesDiscountRequestData = createSalesDiscountRequestData;
});
