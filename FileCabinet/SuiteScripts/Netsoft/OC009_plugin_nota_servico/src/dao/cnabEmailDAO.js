/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/transaction", "N/search", "./eDocumentEmailDAO", "../entity/eDocumentSubsidiaryPreferencesEntity", "../lib/installmentsLib", "../types/installment", "../types/subsidiary"], function (require, exports, dao_1, transaction_1, search, eDocumentEmailDAO_1, eDocumentSubsidiaryPreferencesEntity_1, installmentsLib_1, installment_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.searchCnabReturnFileEmailData = void 0;
    function searchCnabReturnFileEmailData(transactionId, installmentNumber) {
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            }),
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: transactionId
            })
        ];
        var columns = [
            { name: transaction_1.TransactionFields.CertifiedDocumentNumber },
            { name: transaction_1.TransactionFields.Entity },
            { name: subsidiary_1.SubsidiaryFields.InternalId, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.LegalName, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.EDocumentSender, join: subsidiary_1.SubsidiaryTable },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BankSlipFileId,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.BankSlipFileId, "}, {").concat(transaction_1.TransactionFields.BankSlipFileId, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BarCode,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.BarcodeNumber, "}, {").concat(transaction_1.TransactionCnabPaymentFields.BarCode, "})")
            }
        ];
        var searchResult = installmentSearch.runSearch(filters, columns);
        var emailData = null;
        if (searchResult.length > 0) {
            var cnabEmailResultData = searchResult.filter(function (result) { return result.getValue(installment_1.SearchInstallmentsFormulas.Installment) == installmentNumber; })[0];
            emailData = {
                certifiedDocumentNumber: cnabEmailResultData.getValue({ name: transaction_1.TransactionFields.CertifiedDocumentNumber }),
                subsidiaryLegalName: cnabEmailResultData.getValue({ name: subsidiary_1.SubsidiaryFields.LegalName, join: subsidiary_1.SubsidiaryTable }),
                subsidiaryName: cnabEmailResultData.getValue({ name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable }),
                installmentNumber: cnabEmailResultData.getValue(installment_1.SearchInstallmentsFormulas.Installment),
                dueDate: cnabEmailResultData.getValue(installment_1.SearchInstallmentsFormulas.DueDate),
                amount: cnabEmailResultData.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                bankSlipFile: cnabEmailResultData.getValue(installment_1.SearchInstallmentsFormulas.BankSlipFileId),
                barcodeNumber: cnabEmailResultData.getValue(installment_1.SearchInstallmentsFormulas.BarCode),
                totalNumberOfInstallments: searchResult.length,
                recipientsEmailAddresses: (0, eDocumentEmailDAO_1.queryEDocumentCustomerEmailRecipients)(cnabEmailResultData.getValue({ name: transaction_1.TransactionFields.Entity })),
                sender: (0, eDocumentSubsidiaryPreferencesEntity_1.getEDocumentSenderBySubsidiary)(cnabEmailResultData.getValue({ name: subsidiary_1.SubsidiaryFields.InternalId, join: subsidiary_1.SubsidiaryTable }))
            };
        }
        return emailData;
    }
    exports.searchCnabReturnFileEmailData = searchCnabReturnFileEmailData;
});
