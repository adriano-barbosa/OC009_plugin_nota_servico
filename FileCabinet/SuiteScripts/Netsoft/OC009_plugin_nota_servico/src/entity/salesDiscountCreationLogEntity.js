/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../dao/salesDiscountCreationLogDAO"], function (require, exports, tslib_1, salesDiscountCreationLogDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountCreationLogsMap = exports.getSalesDiscountCreationLogByFilters = exports.getSalesDiscountCreationLogFieldsFromInstallment = exports.updateSalesDiscountCreationLogByFilter = exports.addSalesDiscountCreationLog = void 0;
    var addSalesDiscountCreationLog = function (salesDiscountCreationLog) {
        (0, salesDiscountCreationLogDAO_1.createSalesDiscountCreationLog)(salesDiscountCreationLog);
    };
    exports.addSalesDiscountCreationLog = addSalesDiscountCreationLog;
    var updateSalesDiscountCreationLogByFilter = function (filters, recordData) {
        var salesDiscountCreationLog = (0, salesDiscountCreationLogDAO_1.querySalesDiscountCreationLogByFilters)(filters);
        if (!salesDiscountCreationLog)
            return;
        (0, salesDiscountCreationLogDAO_1.updateSalesDiscountCreationLog)(salesDiscountCreationLog.id, tslib_1.__assign(tslib_1.__assign({}, filters), recordData));
    };
    exports.updateSalesDiscountCreationLogByFilter = updateSalesDiscountCreationLogByFilter;
    var getSalesDiscountCreationLogFieldsFromInstallment = function (installment) {
        return {
            salesDiscountCreationRequestId: installment.salesDiscountCreationRequestId,
            installment: installment.installmentNumber,
            invoiceId: installment.invoiceId
        };
    };
    exports.getSalesDiscountCreationLogFieldsFromInstallment = getSalesDiscountCreationLogFieldsFromInstallment;
    var getSalesDiscountCreationLogByFilters = function (filters) {
        return (0, salesDiscountCreationLogDAO_1.querySalesDiscountCreationLogByFilters)(filters);
    };
    exports.getSalesDiscountCreationLogByFilters = getSalesDiscountCreationLogByFilters;
    var getSalesDiscountCreationLogsMap = function (salesDiscountCreationRequestId) {
        return (0, salesDiscountCreationLogDAO_1.querySalesDiscountCreationLogsMap)(salesDiscountCreationRequestId);
    };
    exports.getSalesDiscountCreationLogsMap = getSalesDiscountCreationLogsMap;
});
