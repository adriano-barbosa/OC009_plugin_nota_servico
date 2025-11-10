/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/salesDiscountDAO"], function (require, exports, salesDiscountDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSalesDiscountMappingByTransactionIds = exports.createSalesDiscountAndApplyDiscount = void 0;
    var createSalesDiscountAndApplyDiscount = function (installmentProcess) {
        return (0, salesDiscountDAO_1.createSalesDiscount)(installmentProcess);
    };
    exports.createSalesDiscountAndApplyDiscount = createSalesDiscountAndApplyDiscount;
    var getSalesDiscountMappingByTransactionIds = function (transactionIds) {
        return (0, salesDiscountDAO_1.querySalesDiscountMappingByTransactionIds)(transactionIds);
    };
    exports.getSalesDiscountMappingByTransactionIds = getSalesDiscountMappingByTransactionIds;
});
