/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/bankingInformationDAO", "../types/bankingInformation", "../types/cnabStandard"], function (require, exports, bankingInformationDAO_1, bankingInformation_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.incrementBankingInformationNossoNumero = exports.getSubsidiariesWithoutSubaccountMapping = exports.getBankGlSubaccountValidation = exports.incrementCnabDeliveryFileNumber = exports.getDeliveryLayoutByBankInfoAndCnabStandard = exports.getBankNameAndGLAccountIdByTransactionAndInstallment = exports.getEmployeePaymentDataByTransactionId = exports.getBankNameAndGLAccountIdByTransaction = exports.getBankNameAndGLAccountIdByInvoice = exports.getBankReturnLayoutByBankingInformation = exports.updateBankingInformationFields = exports.getCnab750BankingInformationById = exports.getBankingInformationRelatedRecords = exports.getBankingInformationById = exports.getActiveBankingInformationBySubsidiaries = void 0;
    function getActiveBankingInformationBySubsidiaries(subsidiaries, cnabStandard) {
        if (cnabStandard === void 0) { cnabStandard = null; }
        return (0, bankingInformationDAO_1.queryActiveBankingInformationBySubsidiaries)(subsidiaries, cnabStandard);
    }
    exports.getActiveBankingInformationBySubsidiaries = getActiveBankingInformationBySubsidiaries;
    var getBankingInformationById = function (bankingInformationId) {
        return (0, bankingInformationDAO_1.queryBankingInformationById)(bankingInformationId);
    };
    exports.getBankingInformationById = getBankingInformationById;
    function getBankingInformationRelatedRecords(bankingInformationId) {
        return (0, bankingInformationDAO_1.queryBankingInformationRelatedRecords)(bankingInformationId);
    }
    exports.getBankingInformationRelatedRecords = getBankingInformationRelatedRecords;
    function getCnab750BankingInformationById(bankingInformationId) {
        return (0, bankingInformationDAO_1.queryCnab750BankingInformationById)(bankingInformationId);
    }
    exports.getCnab750BankingInformationById = getCnab750BankingInformationById;
    var updateBankingInformationFields = function (recordId, fieldValues) {
        (0, bankingInformationDAO_1.submitBankingInformationFields)(recordId, fieldValues);
    };
    exports.updateBankingInformationFields = updateBankingInformationFields;
    var getBankReturnLayoutByBankingInformation = function (bankInfoId) {
        return (0, bankingInformationDAO_1.queryBankReturnLayoutByBankingInformation)(bankInfoId);
    };
    exports.getBankReturnLayoutByBankingInformation = getBankReturnLayoutByBankingInformation;
    var getBankNameAndGLAccountIdByInvoice = function (invoiceId) {
        return (0, bankingInformationDAO_1.queryBankNameAndGLAccountIdByInvoiceId)(invoiceId);
    };
    exports.getBankNameAndGLAccountIdByInvoice = getBankNameAndGLAccountIdByInvoice;
    var getBankNameAndGLAccountIdByTransaction = function (transactionId) {
        return (0, bankingInformationDAO_1.queryBankNameAndGLAccountIdByTransactionId)(transactionId);
    };
    exports.getBankNameAndGLAccountIdByTransaction = getBankNameAndGLAccountIdByTransaction;
    var getEmployeePaymentDataByTransactionId = function (transactionId) {
        return (0, bankingInformationDAO_1.queryEmployeePaymentDataTransactionId)(transactionId);
    };
    exports.getEmployeePaymentDataByTransactionId = getEmployeePaymentDataByTransactionId;
    var getBankNameAndGLAccountIdByTransactionAndInstallment = function (transactionId, installmentNumber) {
        return (0, bankingInformationDAO_1.searchBankNameAndGLAccountIdByTransactionAndInstallment)(transactionId, installmentNumber);
    };
    exports.getBankNameAndGLAccountIdByTransactionAndInstallment = getBankNameAndGLAccountIdByTransactionAndInstallment;
    var getDeliveryLayoutByBankInfoAndCnabStandard = function (cnabStandard, bankInfoId) {
        return (0, bankingInformationDAO_1.queryDeliveryLayoutByBankInfoAndCnabStandard)(cnabStandard, bankInfoId);
    };
    exports.getDeliveryLayoutByBankInfoAndCnabStandard = getDeliveryLayoutByBankInfoAndCnabStandard;
    var incrementCnabDeliveryFileNumber = function (cnabStandard, bankInfoId) {
        var _a, _b;
        var deliveryFileNumberFieldMap = (_a = {},
            _a[cnabStandard_1.CnabStandardValues.CNAB240] = bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab240,
            _a[cnabStandard_1.CnabStandardValues.CNAB400] = bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumber,
            _a[cnabStandard_1.CnabStandardValues.CNAB750] = bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab750,
            _a);
        var fieldId = deliveryFileNumberFieldMap[cnabStandard];
        var bankingInformation = (0, exports.getBankingInformationById)(Number(bankInfoId));
        if (bankingInformation && fieldId) {
            var deliveryFileNumberValueMap = (_b = {},
                _b[cnabStandard_1.CnabStandardValues.CNAB240] = bankingInformation.currentDeliveryFileNumberCnab240 + 1,
                _b[cnabStandard_1.CnabStandardValues.CNAB400] = bankingInformation.currentDeliveryFileNumber + 1,
                _b[cnabStandard_1.CnabStandardValues.CNAB750] = bankingInformation.currentDeliveryFileNumberCnab750 + 1,
                _b);
            (0, exports.updateBankingInformationFields)(bankInfoId, [
                {
                    id: fieldId,
                    value: deliveryFileNumberValueMap[cnabStandard]
                }
            ]);
        }
    };
    exports.incrementCnabDeliveryFileNumber = incrementCnabDeliveryFileNumber;
    var getBankGlSubaccountValidation = function (bankingInformationId, subsidiaryId, childAccountId) {
        return (0, bankingInformationDAO_1.queryBankGlSubaccountValidation)(bankingInformationId, subsidiaryId, childAccountId);
    };
    exports.getBankGlSubaccountValidation = getBankGlSubaccountValidation;
    var getSubsidiariesWithoutSubaccountMapping = function (bankingInformationId, subsidiaryIds) {
        return (0, bankingInformationDAO_1.querySubsidiariesWithoutSubaccountMapping)(bankingInformationId, subsidiaryIds);
    };
    exports.getSubsidiariesWithoutSubaccountMapping = getSubsidiariesWithoutSubaccountMapping;
    var incrementBankingInformationNossoNumero = function (bankingInformationId, currentNossoNumero) {
        (0, exports.updateBankingInformationFields)(String(bankingInformationId), [{ id: bankingInformation_1.BankingInformationFields.CurrentNossoNumero, value: currentNossoNumero + 1 }]);
    };
    exports.incrementBankingInformationNossoNumero = incrementBankingInformationNossoNumero;
});
