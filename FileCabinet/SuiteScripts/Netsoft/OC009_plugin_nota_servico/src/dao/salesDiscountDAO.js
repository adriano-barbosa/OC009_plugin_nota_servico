/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/record", "../types/transaction", "../lib/formatLib", "../types/installment", "../entity/itemEntity", "../types/item", "./locationDAO", "./customerDAO", "./subsidiaryDAO", "../entity/termEntity", "./dao", "../lib/roundingLib", "../entity/installmentEntity", "../types/salesDiscount"], function (require, exports, log, record, transaction_1, formatLib_1, installment_1, itemEntity_1, item_1, locationDAO_1, customerDAO_1, subsidiaryDAO_1, termEntity_1, dao_1, roundingLib_1, installmentEntity_1, salesDiscount_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySalesDiscountMappingByTransactionIds = exports.checkIfDiscountWillBeAppliedToThisLine = exports.applyDiscountOnSalesDiscount = exports.setDiscountSaleItemForSalesDiscount = exports.setBodyFieldsOnSalesDiscount = exports.createSalesDiscount = void 0;
    var createSalesDiscount = function (installmentProcess) {
        try {
            var salesDiscountRecord = record.create({
                type: salesDiscount_1.SalesDiscountCustomTransactionType,
                isDynamic: true
            });
            (0, exports.setBodyFieldsOnSalesDiscount)(salesDiscountRecord, installmentProcess);
            (0, exports.setDiscountSaleItemForSalesDiscount)(salesDiscountRecord, installmentProcess);
            (0, exports.applyDiscountOnSalesDiscount)(salesDiscountRecord, installmentProcess);
            return salesDiscountRecord.save();
        }
        catch (error) {
            log.error("Error when creating sales discount", error);
            throw error;
        }
    };
    exports.createSalesDiscount = createSalesDiscount;
    var setBodyFieldsOnSalesDiscount = function (salesDiscountRecord, installmentProcess) {
        var locationId = (0, locationDAO_1.queryTransactionLocationFromFirstItem)(installmentProcess.invoiceId);
        salesDiscountRecord.setValue({ fieldId: salesDiscount_1.SalesDiscountFields.Entity, value: installmentProcess.customerId });
        salesDiscountRecord.setValue({
            fieldId: transaction_1.TransactionFields.CustomerFederalTaxRegistration,
            value: (0, customerDAO_1.queryFederalTaxRegistrationByCustomerId)(installmentProcess.customerId.toString())
        });
        salesDiscountRecord.setValue({ fieldId: salesDiscount_1.SalesDiscountFields.Subsidiary, value: installmentProcess.subsidiaryId });
        salesDiscountRecord.setValue({
            fieldId: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
            value: (0, subsidiaryDAO_1.queryFederalTaxRegistrationBySubsidiaryId)(installmentProcess.subsidiaryId.toString())
        });
        salesDiscountRecord.setValue({ fieldId: transaction_1.TransactionFields.CreatedFrom, value: installmentProcess.invoiceId });
        salesDiscountRecord.setValue({ fieldId: salesDiscount_1.SalesDiscountFields.Installment, value: String(installmentProcess.installmentNumber) });
        salesDiscountRecord.setValue({ fieldId: salesDiscount_1.SalesDiscountFields.Location, value: locationId });
        salesDiscountRecord.setValue({ fieldId: transaction_1.TaxDetailsFields.TaxDetailsOverride, value: true });
    };
    exports.setBodyFieldsOnSalesDiscount = setBodyFieldsOnSalesDiscount;
    var setDiscountSaleItemForSalesDiscount = function (salesDiscountRecord, installmentProcess) {
        var salesDiscountItemId = (0, itemEntity_1.getItemIdByExternalId)(item_1.DefaultDiscountItemsExternalIds.DiscountSale);
        salesDiscountRecord.selectNewLine({ sublistId: transaction_1.TransactionSublists.Item });
        salesDiscountRecord.setCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionLineStandardFields.Item,
            value: salesDiscountItemId
        });
        salesDiscountRecord.setCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionLineStandardFields.Amount,
            value: (0, formatLib_1.parseCurrencyValue)(installmentProcess.discount)
        });
        salesDiscountRecord.commitLine({ sublistId: transaction_1.TransactionSublists.Item });
    };
    exports.setDiscountSaleItemForSalesDiscount = setDiscountSaleItemForSalesDiscount;
    var applyDiscountOnSalesDiscount = function (salesDiscountRecord, installmentProcess) {
        var applyCount = salesDiscountRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Apply });
        var term = (0, termEntity_1.getTermDataByTransactionId)(installmentProcess.invoiceId);
        var hasInstallments = (0, installmentEntity_1.transactionHasInstallments)(transaction_1.InvoiceRecordType, term.installment);
        for (var line = 0; line < applyCount; line++) {
            salesDiscountRecord.selectLine({ sublistId: transaction_1.TransactionSublists.Apply, line: line });
            if ((0, exports.checkIfDiscountWillBeAppliedToThisLine)(salesDiscountRecord, installmentProcess, hasInstallments)) {
                salesDiscountRecord.setCurrentSublistValue({
                    sublistId: transaction_1.TransactionSublists.Apply,
                    fieldId: transaction_1.TransactionApplySublistFields.Apply,
                    value: true
                });
                break;
            }
        }
    };
    exports.applyDiscountOnSalesDiscount = applyDiscountOnSalesDiscount;
    var checkIfDiscountWillBeAppliedToThisLine = function (record, installmentProcess, hasInstallments) {
        var installmentNumber = record.getCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Apply,
            fieldId: transaction_1.TransactionApplySublistFields.InstallmentNumber
        });
        var transactionType = record.getCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Apply,
            fieldId: transaction_1.TransactionApplySublistFields.TransactionType
        });
        var internalId = record.getCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Apply,
            fieldId: transaction_1.TransactionApplySublistFields.InternalId
        });
        return (transactionType == installment_1.SearchTransactionType.Invoice &&
            internalId == installmentProcess.invoiceId &&
            (installmentNumber == installmentProcess.installmentNumber || !hasInstallments));
    };
    exports.checkIfDiscountWillBeAppliedToThisLine = checkIfDiscountWillBeAppliedToThisLine;
    var querySalesDiscountMappingByTransactionIds = function (transactionIds) {
        if (!transactionIds || transactionIds.length === 0) {
            return {};
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var salesDiscountMap = {};
        var queryResult = queryWrapper.runSuiteQLPaged("\n        SELECT \n            ABS(".concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionStandardFields.ForeignTotal, ") AS ").concat(transaction_1.TransactionStandardFields.ForeignTotal, ",\n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Installment, ",\n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.CreatedFrom, "\n        FROM \n            ").concat(transaction_1.TransactionRecordType, " \n        WHERE \n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(salesDiscount_1.SalesDiscountCustomTransactionType, "' AND\n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.CreatedFrom, " IN (").concat(transactionIds.toString(), ")\n    "));
        queryResult.forEach(function (result) {
            var mapKey = "".concat(result[transaction_1.TransactionFields.CreatedFrom], "-").concat(result[transaction_1.TransactionFields.Installment]);
            var totalValue = Number(result[transaction_1.TransactionStandardFields.ForeignTotal]);
            if (!salesDiscountMap[mapKey]) {
                salesDiscountMap[mapKey] = totalValue;
            }
            else {
                salesDiscountMap[mapKey] = (0, roundingLib_1.sum)(salesDiscountMap[mapKey], totalValue);
            }
        });
        return salesDiscountMap;
    };
    exports.querySalesDiscountMappingByTransactionIds = querySalesDiscountMappingByTransactionIds;
});
