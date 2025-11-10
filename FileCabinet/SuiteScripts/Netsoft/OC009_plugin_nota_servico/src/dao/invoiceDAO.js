define(["require", "exports", "N/search", "../lib/roundingLib", "../entity/paymentFileStatusEntity", "./dao", "../types/installment", "../types/transaction", "../lib/formatLib", "../entity/termEntity", "../lib/installmentsLib"], function (require, exports, search, roundingLib_1, paymentFileStatusEntity_1, dao_1, installment_1, transaction_1, formatLib_1, termEntity_1, installmentsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.searchInvoiceInstallmentData = void 0;
    var searchInvoiceInstallmentData = function (invoiceId, installmentNumber) {
        var invoiceInstallmentData = null;
        var invoiceSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var invoiceTerm = (0, termEntity_1.getTermDataByTransactionId)(invoiceId);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            }),
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: [invoiceId]
            })
        ];
        var columns = [
            { name: transaction_1.TransactionStandardFields.Entity },
            { name: transaction_1.TransactionStandardFields.Subsidiary },
            { name: transaction_1.TransactionStandardFields.Account },
            { name: transaction_1.TransactionStandardFields.Location },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Fine,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine, "}, {").concat(transaction_1.TransactionCnabPaymentFields.Fine, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DailyInterest,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DailyInterest, "}, {").concat(transaction_1.TransactionCnabPaymentFields.DailyInterest, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentFileStatus,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            }
        ];
        var searchResult = invoiceSearch.runSearch(filters, columns);
        searchResult.forEach(function (result) {
            var _a;
            var installmentNumberResult = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
            if (installmentNumber == installmentNumberResult || !(invoiceTerm === null || invoiceTerm === void 0 ? void 0 : invoiceTerm.installment)) {
                invoiceInstallmentData = {
                    customer: result.getValue({ name: transaction_1.TransactionStandardFields.Entity }),
                    subsidiary: result.getValue({ name: transaction_1.TransactionStandardFields.Subsidiary }),
                    account: result.getValue({ name: transaction_1.TransactionStandardFields.Account }),
                    location: result.getValue({ name: transaction_1.TransactionStandardFields.Location }),
                    installment: {
                        amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                        dueDate: (0, formatLib_1.parseDateValue)(result.getValue(installment_1.SearchInstallmentsFormulas.DueDate)),
                        fine: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.Fine) || 0, 100),
                        dailyInterest: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.DailyInterest) || 0, 100),
                        paymentFileStatusScriptId: (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusById)(result.getValue(installment_1.SearchInstallmentsFormulas.PaymentFileStatus))) === null || _a === void 0 ? void 0 : _a.scriptId
                    }
                };
            }
        });
        return invoiceInstallmentData;
    };
    exports.searchInvoiceInstallmentData = searchInvoiceInstallmentData;
});
