/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/transaction", "N/search", "../lib/formatLib", "../types/installment", "../types/vendorBill", "../lib/installmentsLib"], function (require, exports, dao_1, transaction_1, search, formatLib_1, installment_1, vendorBill_1, installmentsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.searchVendorBillInstallmentData = exports.queryVendorBillByAccessKey = void 0;
    var queryVendorBillByAccessKey = function (vendorBillId, accessKey, federalTaxRegistration) {
        if (!accessKey)
            return null;
        var sqlQuery = "\n        SELECT\n            ".concat(transaction_1.TransactionFields.Id, "\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n        WHERE\n            ").concat(transaction_1.TransactionFields.Type, " = '").concat(vendorBill_1.VendorBillTransactionType, "' AND\n            ").concat(transaction_1.TransactionFields.AccessKey, " = '").concat(accessKey, "'\n    ");
        if (vendorBillId) {
            sqlQuery += "\n            AND ".concat(transaction_1.TransactionFields.Id, " <> ").concat(vendorBillId, "\n        ");
        }
        if (federalTaxRegistration) {
            sqlQuery += "\n            AND ".concat(transaction_1.TransactionFields.VendorFederalTaxRegistration, " = '").concat(federalTaxRegistration, "'\n        ");
        }
        return new dao_1.QueryWrapper().runSuiteQL(sqlQuery);
    };
    exports.queryVendorBillByAccessKey = queryVendorBillByAccessKey;
    var searchVendorBillInstallmentData = function (vendorBillId, installmentNumber) {
        if (!vendorBillId || !installmentNumber)
            return null;
        var vendorBillInstallmentData = null;
        var vendorBillSearch = new dao_1.SearchWrapper(vendorBill_1.VendorBillRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            }),
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: [vendorBillId]
            })
        ];
        var columns = [
            { name: transaction_1.TransactionStandardFields.Entity },
            { name: transaction_1.TransactionStandardFields.Subsidiary },
            { name: transaction_1.TransactionStandardFields.Account },
            { name: transaction_1.TransactionStandardFields.Location },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.FineAmount,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.FineAmount, "}, {").concat(transaction_1.TransactionCnabPaymentFields.FineAmount, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.InterestAmount,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InterestAmount, "}, {").concat(transaction_1.TransactionCnabPaymentFields.InterestAmount, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            }
        ];
        var searchResult = vendorBillSearch.runSearch(filters, columns);
        for (var _i = 0, searchResult_1 = searchResult; _i < searchResult_1.length; _i++) {
            var result = searchResult_1[_i];
            var transactionInstallmentNumber = Number(result.getValue(installment_1.SearchInstallmentsFormulas.Installment));
            if (transactionInstallmentNumber == installmentNumber) {
                vendorBillInstallmentData = {
                    vendor: result.getValue({ name: transaction_1.TransactionStandardFields.Entity }),
                    subsidiary: result.getValue({ name: transaction_1.TransactionStandardFields.Subsidiary }),
                    account: result.getValue({ name: transaction_1.TransactionStandardFields.Account }),
                    location: result.getValue({ name: transaction_1.TransactionStandardFields.Location }),
                    installment: {
                        amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                        dueDate: (0, formatLib_1.parseDateValue)(result.getValue(installment_1.SearchInstallmentsFormulas.DueDate)),
                        fineAmount: result.getValue(installment_1.SearchInstallmentsFormulas.FineAmount),
                        interestAmount: result.getValue(installment_1.SearchInstallmentsFormulas.InterestAmount)
                    }
                };
                break;
            }
        }
        return vendorBillInstallmentData;
    };
    exports.searchVendorBillInstallmentData = searchVendorBillInstallmentData;
});
