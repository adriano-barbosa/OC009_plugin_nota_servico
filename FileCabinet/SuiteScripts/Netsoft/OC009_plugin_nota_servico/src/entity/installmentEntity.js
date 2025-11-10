/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/installmentDAO", "../types/invoice", "../types/vendorBill"], function (require, exports, installmentDAO_1, invoice_1, vendorBill_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getInstallmentBankSlipUrlsMapByTransactionId = exports.transactionHasInstallments = exports.getSalesDiscountInstallmentsInformation = exports.getCnabDeliveryFileInstallmentsStatus = exports.getCnabDeliveryFileInstallmentsInformation = exports.getCnab750InstallmentsInformationMap = exports.getCnab240InstallmentsInformationMap = exports.getInstallmentsByTransactionIdsAndInstallmentNumbers = exports.getSpaInstallments = exports.getSalesDiscountInstallments = exports.getTransactionInstallments = void 0;
    function getTransactionInstallments(transactionId) {
        return (0, installmentDAO_1.searchInstallmentsByTransactionId)(transactionId);
    }
    exports.getTransactionInstallments = getTransactionInstallments;
    function getSalesDiscountInstallments(params) {
        return (0, installmentDAO_1.searchSalesDiscountInstallments)(params);
    }
    exports.getSalesDiscountInstallments = getSalesDiscountInstallments;
    function getSpaInstallments(params) {
        return (0, installmentDAO_1.searchSpaInstallments)(params);
    }
    exports.getSpaInstallments = getSpaInstallments;
    function getInstallmentsByTransactionIdsAndInstallmentNumbers(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        return (0, installmentDAO_1.searchInstallmentsByTransactionIdsAndInstallmentNumbers)(transactionIdsAndInstallmentNumbers, startDate, endDate);
    }
    exports.getInstallmentsByTransactionIdsAndInstallmentNumbers = getInstallmentsByTransactionIdsAndInstallmentNumbers;
    function getCnab240InstallmentsInformationMap(transactionIdsAndInstallmentNumbers, requestId) {
        return (0, installmentDAO_1.searchCnab240InstallmentsInformationMap)(transactionIdsAndInstallmentNumbers, requestId);
    }
    exports.getCnab240InstallmentsInformationMap = getCnab240InstallmentsInformationMap;
    function getCnab750InstallmentsInformationMap(transactionIdsAndInstallmentNumbers) {
        return (0, installmentDAO_1.searchCnab750InstallmentsInformationMap)(transactionIdsAndInstallmentNumbers);
    }
    exports.getCnab750InstallmentsInformationMap = getCnab750InstallmentsInformationMap;
    function getCnabDeliveryFileInstallmentsInformation(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        return (0, installmentDAO_1.searchCnabDeliveryFileInstallmentsInformation)(transactionIdsAndInstallmentNumbers, startDate, endDate);
    }
    exports.getCnabDeliveryFileInstallmentsInformation = getCnabDeliveryFileInstallmentsInformation;
    function getCnabDeliveryFileInstallmentsStatus(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        return (0, installmentDAO_1.searchCnabDeliveryFileInstallmentsStatus)(transactionIdsAndInstallmentNumbers, startDate, endDate);
    }
    exports.getCnabDeliveryFileInstallmentsStatus = getCnabDeliveryFileInstallmentsStatus;
    function getSalesDiscountInstallmentsInformation(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        return (0, installmentDAO_1.searchSalesDiscountInstallmentsInformation)(transactionIdsAndInstallmentNumbers, startDate, endDate);
    }
    exports.getSalesDiscountInstallmentsInformation = getSalesDiscountInstallmentsInformation;
    function transactionHasInstallments(transactionType, termHasInstallment) {
        return ((transactionType.toLowerCase() == invoice_1.InvoiceRecordType && termHasInstallment) ||
            (transactionType.toLowerCase() == vendorBill_1.VendorBillRecordType && termHasInstallment));
    }
    exports.transactionHasInstallments = transactionHasInstallments;
    function getInstallmentBankSlipUrlsMapByTransactionId(transactionId) {
        return (0, installmentDAO_1.queryInstallmentBankSlipUrlsMapByTransactionId)(transactionId);
    }
    exports.getInstallmentBankSlipUrlsMapByTransactionId = getInstallmentBankSlipUrlsMapByTransactionId;
});
