/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/salesDiscountCreationLog"], function (require, exports, dao_1, salesDiscountCreationLog_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountCreationLogFieldValues = exports.querySalesDiscountCreationLogsMap = exports.querySalesDiscountCreationLogByFilters = exports.updateSalesDiscountCreationLog = exports.createSalesDiscountCreationLog = void 0;
    var createSalesDiscountCreationLog = function (salesDiscountCreationLog) {
        var fieldValues = (0, exports.getSalesDiscountCreationLogFieldValues)(salesDiscountCreationLog);
        var recordWrapper = new dao_1.RecordWrapper(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType);
        recordWrapper.create(fieldValues, false, true);
        return recordWrapper.recordObj;
    };
    exports.createSalesDiscountCreationLog = createSalesDiscountCreationLog;
    var updateSalesDiscountCreationLog = function (salesDiscountCreationLogId, salesDiscountCreationLog) {
        var fieldValues = (0, exports.getSalesDiscountCreationLogFieldValues)(salesDiscountCreationLog);
        var recordWrapper = new dao_1.RecordWrapper(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType);
        recordWrapper.submitFields(salesDiscountCreationLogId, fieldValues);
        return recordWrapper.recordObj;
    };
    exports.updateSalesDiscountCreationLog = updateSalesDiscountCreationLog;
    var querySalesDiscountCreationLogByFilters = function (filters) {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Id, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Status, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.ErrorDescription, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountId, "\n        FROM\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, " (NOLOCK)\n        WHERE\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId, " = '").concat(filters.salesDiscountCreationRequestId, "' AND\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId, " = '").concat(filters.invoiceId, "' AND\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment, " = '").concat(filters.installment, "'\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        var result = null;
        if ((queryResult === null || queryResult === void 0 ? void 0 : queryResult.length) > 0) {
            result = {
                id: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Id],
                installment: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment],
                invoiceId: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId],
                salesDiscountCreationRequestId: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId],
                status: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Status],
                errorDescription: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.ErrorDescription],
                salesDiscountId: queryResult[0][salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountId]
            };
        }
        return result;
    };
    exports.querySalesDiscountCreationLogByFilters = querySalesDiscountCreationLogByFilters;
    var querySalesDiscountCreationLogsMap = function (salesDiscountCreationRequestId) {
        if (salesDiscountCreationRequestId == null) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Id, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Status, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.ErrorDescription, ",\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountId, "\n        FROM\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, " (NOLOCK)\n        WHERE\n            ").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogRecordType, ".").concat(salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId, " = '").concat(salesDiscountCreationRequestId, "'");
        var queryResult = queryWrapper.runSuiteQL(sql);
        var result = {};
        if ((queryResult === null || queryResult === void 0 ? void 0 : queryResult.length) > 0) {
            queryResult.forEach(function (log) {
                result["".concat(log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId], "-").concat(log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment])] = {
                    id: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Id],
                    installment: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment],
                    invoiceId: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId],
                    salesDiscountCreationRequestId: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId],
                    status: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Status],
                    errorDescription: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.ErrorDescription],
                    salesDiscountId: log[salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountId]
                };
            });
        }
        return result;
    };
    exports.querySalesDiscountCreationLogsMap = querySalesDiscountCreationLogsMap;
    var getSalesDiscountCreationLogFieldValues = function (recordData) {
        var fieldValues = [
            { id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountCreationRequestId, value: recordData.salesDiscountCreationRequestId },
            { id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.InvoiceId, value: recordData.invoiceId },
            { id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Installment, value: String(recordData.installment) }
        ];
        if (recordData.status) {
            fieldValues.push({ id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.Status, value: recordData.status });
        }
        if (recordData.errorDescription) {
            fieldValues.push({ id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.ErrorDescription, value: recordData.errorDescription });
        }
        if (recordData.salesDiscountId) {
            fieldValues.push({ id: salesDiscountCreationLog_1.SalesDiscountCreationLogFields.SalesDiscountId, value: recordData.salesDiscountId });
        }
        return fieldValues;
    };
    exports.getSalesDiscountCreationLogFieldValues = getSalesDiscountCreationLogFieldValues;
});
