/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/search", "N/url", "../lib/xmlLib", "./dao", "../types/transaction", "../types/customer", "../lib/financeChargesLib", "../lib/dateTimeClientLib", "../entrypoints/spa/types", "../entity/paymentMethodEntity", "../lib/roundingLib", "../types/paymentMethod", "../entity/paymentFileStatusEntity", "./cnabDeliveryFileDAO", "../types/cnabDeliveryFile", "../entrypoints/spa/constants", "../types/employee", "../entity/transactionEnablementForCnabEntity", "../enum/transactionCustomTypesEnum", "../entity/cnabTypeOfPaymentEntity", "../entity/cnabTypeOfServiceEntity", "../entity/cnabCentralClearingHouseEntity", "../entity/cnabPurposeDocEntity", "../entity/cnabPurposeTedEntity", "../lib/installmentsLib", "../types/bankingInformation", "../const/constants", "../lib/cnabUtilsLib", "../types/invoice", "../types/installment", "../types/subsidiary", "../types/vendor", "../types/file", "N/query"], function (require, exports, tslib_1, search, url, xmlLib_1, dao_1, transaction_1, customer_1, financeChargesLib_1, dateTimeClientLib_1, types_1, paymentMethodEntity_1, roundingLib_1, paymentMethod_1, paymentFileStatusEntity_1, cnabDeliveryFileDAO_1, cnabDeliveryFile_1, constants_1, employee_1, transactionEnablementForCnabEntity_1, transactionCustomTypesEnum_1, cnabTypeOfPaymentEntity_1, cnabTypeOfServiceEntity_1, cnabCentralClearingHouseEntity_1, cnabPurposeDocEntity_1, cnabPurposeTedEntity_1, installmentsLib_1, bankingInformation_1, constants_2, cnabUtilsLib_1, invoice_1, installment_1, subsidiary_1, vendor_1, file_1, query) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryInstallmentBankSlipUrlsMapByTransactionId = exports.transactionHasReferenceNumberField = exports.getBankingInformationLinkData = exports.getSubsidiaryLinkData = exports.searchSalesDiscountInstallmentsInformation = exports.searchCnabDeliveryFileInstallmentsStatus = exports.searchCnabDeliveryFileInstallmentsInformation = exports.getTransactionLinkLabel = exports.getTransactionLinkData = exports.getEntityLinkData = exports.searchSpaInstallments = exports.searchSalesDiscountInstallments = exports.searchCnab750InstallmentsInformationMap = exports.searchCnab240InstallmentsInformationMap = exports.searchInstallmentsByTransactionIdsAndInstallmentNumbers = exports.searchInstallmentsByTransactionId = void 0;
    function searchInstallmentsByTransactionId(transactionId) {
        var installments = [];
        var installmentSearch = new dao_1.SearchWrapper(installment_1.InstallmentRecordType);
        var filters = search.createFilter({
            name: transaction_1.TransactionFields.InternalId,
            join: transaction_1.TransactionRecordType,
            operator: search.Operator.ANYOF,
            values: [transactionId]
        });
        var columns = [
            { name: installment_1.InstallmentFields.Amount },
            {
                name: installment_1.InstallmentFields.DueDateFormula,
                formula: "TO_CHAR({".concat(installment_1.InstallmentFields.DueDate, "}, 'YYYY-MM-DD\"T\"HH24:MI:SS')")
            },
            { name: installment_1.InstallmentFields.InstallmentNumber }
        ];
        var searchResult = installmentSearch.runSearch([filters], columns);
        searchResult.forEach(function (result) {
            installments.push({
                amount: result.getValue(installment_1.InstallmentFields.Amount),
                dueDate: result.getValue(installment_1.InstallmentFields.DueDateFormula),
                number: (0, xmlLib_1.padLeft)(result.getValue(installment_1.InstallmentFields.InstallmentNumber), "0", 3)
            });
        });
        return installments;
    }
    exports.searchInstallmentsByTransactionId = searchInstallmentsByTransactionId;
    function searchInstallmentsByTransactionIdsAndInstallmentNumbers(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        var transactionSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var filters = (0, cnabUtilsLib_1.getStartEndDateFilterExpression)([transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, ["T"]], startDate, endDate);
        var filterExpression = (0, cnabUtilsLib_1.getInstallmentKeyFilterExpression)(transactionIdsAndInstallmentNumbers, filters);
        var columns = [
            { name: transaction_1.TransactionFields.InternalId, sort: search.Sort.ASC },
            { name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType },
            {
                name: installment_1.SearchInstallmentsFormulas.Fine,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine, "}, {").concat(transaction_1.TransactionCnabPaymentFields.Fine, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DailyInterest,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DailyInterest, "}, {").concat(transaction_1.TransactionCnabPaymentFields.DailyInterest, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BankSlipFileId,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.BankSlipFileId, "}, {").concat(transaction_1.TransactionFields.BankSlipFileId, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.NossoNumero,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumero, "}, {").concat(transaction_1.TransactionFields.NossoNumero, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.NossoNumeroDV,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumeroDv, "}, {").concat(transaction_1.TransactionFields.NossoNumeroCheckDigit, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentMethod,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentFileStatus,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id})")
            }
        ];
        var searchResult = transactionSearch.searchPaged(filterExpression, columns);
        var installments = [];
        if (searchResult.length > 0) {
            searchResult.forEach(function (result) {
                var transactionId = result.getValue({
                    name: transaction_1.TransactionFields.InternalId
                });
                var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
                if (transactionIdsAndInstallmentNumbers[transactionId].indexOf(Number(installmentNumber)) > -1) {
                    installments.push({
                        invoiceId: transactionId,
                        installmentNumber: installmentNumber,
                        amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                        dueDate: result.getValue(installment_1.SearchInstallmentsFormulas.DueDate),
                        status: result.getValue({ name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType }),
                        paymentMethod: result.getValue(installment_1.SearchInstallmentsFormulas.PaymentMethod),
                        nossoNumero: result.getValue(installment_1.SearchInstallmentsFormulas.NossoNumero),
                        nossoNumeroDV: result.getValue(installment_1.SearchInstallmentsFormulas.NossoNumeroDV),
                        paymentFileStatus: result.getValue(installment_1.SearchInstallmentsFormulas.PaymentFileStatus),
                        bankSlipFileId: result.getValue(installment_1.SearchInstallmentsFormulas.BankSlipFileId),
                        fine: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.Fine) || 0, 100),
                        dailyInterest: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.DailyInterest) || 0, 100)
                    });
                }
            });
        }
        return installments;
    }
    exports.searchInstallmentsByTransactionIdsAndInstallmentNumbers = searchInstallmentsByTransactionIdsAndInstallmentNumbers;
    function searchCnab240InstallmentsInformationMap(transactionIdsAndInstallmentNumbers, requestId) {
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var transactionIds = Object.keys(transactionIdsAndInstallmentNumbers);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: transactionIds
            }),
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            })
        ];
        var columns = [
            { name: transaction_1.TransactionFields.InternalId },
            { name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType },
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
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentMethod,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.TypeOfPayment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfPayment, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.TypeOfPayment, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.TypeOfService,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfService, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.TypeOfService, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.CentralClearingHouse,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.CentralClearingHouse, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.CentralClearingHouse, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DocPurpose,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DocPurpose, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.DocPurpose, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.TedPurpose,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TedPurpose, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.TedPurpose, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.QrCode,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.QrCode, "}, {").concat(transaction_1.TransactionCnabPaymentFields.QrCode, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BarCode,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.BarcodeNumber, "}, {").concat(transaction_1.TransactionCnabPaymentFields.BarCode, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.VendorPaymentPreferences,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.VendorPaymentPreferences, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.VendorPaymentPreferences, ".id})")
            }
        ];
        var searchResult = installmentSearch.searchPaged(filters, columns);
        var installments = {};
        if (searchResult.length > 0) {
            var typeOfPaymentMap_1 = (0, cnabTypeOfPaymentEntity_1.getCnabTypeOfPaymentMap)(requestId);
            var typeOfServiceMap_1 = (0, cnabTypeOfServiceEntity_1.getCnabTypeOfServiceMap)(requestId);
            var centralClearingHouseMap_1 = (0, cnabCentralClearingHouseEntity_1.getCnabCentralClearingHouseMap)(requestId);
            var docPurposeMap_1 = (0, cnabPurposeDocEntity_1.getCnabPurposeDocMap)(requestId);
            var tedPurposeMap_1 = (0, cnabPurposeTedEntity_1.getCnabPurposeTedMap)(requestId);
            searchResult.forEach(function (result) {
                var _a, _b, _c, _d, _e, _f, _g;
                var transactionId = result.getValue(transaction_1.TransactionFields.InternalId);
                var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
                if (transactionIdsAndInstallmentNumbers[transactionId].indexOf(Number(installmentNumber)) > -1) {
                    var typeOfPaymentId = result.getValue(installment_1.SearchInstallmentsFormulas.TypeOfPayment);
                    var typeOfServiceId = result.getValue(installment_1.SearchInstallmentsFormulas.TypeOfService);
                    var centralClearingHouseId = result.getValue(installment_1.SearchInstallmentsFormulas.CentralClearingHouse);
                    var docPurposeId = result.getValue(installment_1.SearchInstallmentsFormulas.DocPurpose);
                    var tedPurposeId = result.getValue(installment_1.SearchInstallmentsFormulas.TedPurpose);
                    installments["".concat(transactionId, "-").concat(installmentNumber)] = {
                        vendorBillId: transactionId,
                        installmentNumber: installmentNumber,
                        status: result.getValue({ name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType }),
                        fineAmount: result.getValue(installment_1.SearchInstallmentsFormulas.FineAmount),
                        interestAmount: result.getValue(installment_1.SearchInstallmentsFormulas.InterestAmount),
                        amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                        dueDate: result.getValue(installment_1.SearchInstallmentsFormulas.DueDate),
                        qrCode: result.getValue(installment_1.SearchInstallmentsFormulas.QrCode),
                        barcodeNumber: result.getValue(installment_1.SearchInstallmentsFormulas.BarCode),
                        paymentPreferencesId: result.getValue(installment_1.SearchInstallmentsFormulas.VendorPaymentPreferences),
                        paymentMethodId: result.getValue(installment_1.SearchInstallmentsFormulas.PaymentMethod),
                        typeOfPaymentId: typeOfPaymentId,
                        typeOfServiceId: typeOfServiceId,
                        centralClearingHouseId: centralClearingHouseId,
                        docPurposeId: docPurposeId,
                        tedPurposeId: tedPurposeId,
                        typeOfPaymentCode: (_a = typeOfPaymentMap_1[typeOfPaymentId]) === null || _a === void 0 ? void 0 : _a.code,
                        typeOfPaymentExternalId: (_b = typeOfPaymentMap_1[typeOfPaymentId]) === null || _b === void 0 ? void 0 : _b.externalId,
                        typeOfServiceCode: (_c = typeOfServiceMap_1[typeOfServiceId]) === null || _c === void 0 ? void 0 : _c.code,
                        typeOfServiceExternalId: (_d = typeOfServiceMap_1[typeOfServiceId]) === null || _d === void 0 ? void 0 : _d.externalId,
                        centralClearingHouseCode: (_e = centralClearingHouseMap_1[centralClearingHouseId]) === null || _e === void 0 ? void 0 : _e.code,
                        docPurposeCode: (_f = docPurposeMap_1[docPurposeId]) === null || _f === void 0 ? void 0 : _f.code,
                        tedPurposeCode: (_g = tedPurposeMap_1[tedPurposeId]) === null || _g === void 0 ? void 0 : _g.code
                    };
                }
            });
        }
        return installments;
    }
    exports.searchCnab240InstallmentsInformationMap = searchCnab240InstallmentsInformationMap;
    function searchCnab750InstallmentsInformationMap(transactionIdsAndInstallmentNumbers) {
        var transactionSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var transactionIds = Object.keys(transactionIdsAndInstallmentNumbers);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: transactionIds
            }),
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            })
        ];
        var columns = [
            {
                name: installment_1.SearchInstallmentsFormulas.Fine,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine, "}, {").concat(transaction_1.TransactionCnabPaymentFields.Fine, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DailyInterest,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DailyInterest, "}, {").concat(transaction_1.TransactionCnabPaymentFields.DailyInterest, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentMethod,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PixTransferMethod,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PixTransferMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PixTransferMethod, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PixKey,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PixKey, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PixKey, ".id})")
            },
            { name: transaction_1.TransactionFields.InternalId }
        ];
        var searchResult = transactionSearch.searchPaged(filters, columns);
        var installments = [];
        if (searchResult.length > 0) {
            searchResult.forEach(function (result) {
                var transactionId = result.getValue({ name: transaction_1.TransactionFields.InternalId });
                var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
                if (transactionIdsAndInstallmentNumbers[transactionId].indexOf(Number(installmentNumber)) > -1) {
                    installments.push({
                        invoiceId: transactionId,
                        installmentNumber: installmentNumber,
                        amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                        dueDate: result.getValue(installment_1.SearchInstallmentsFormulas.DueDate),
                        paymentMethod: result.getValue(installment_1.SearchInstallmentsFormulas.PaymentMethod),
                        pixTransferMethod: result.getValue(installment_1.SearchInstallmentsFormulas.PixTransferMethod),
                        pixKey: result.getValue(installment_1.SearchInstallmentsFormulas.PixKey),
                        fine: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.Fine) || 0, 100),
                        dailyInterest: (0, roundingLib_1.multiply)(result.getValue(installment_1.SearchInstallmentsFormulas.DailyInterest) || 0, 100)
                    });
                }
            });
        }
        return installments;
    }
    exports.searchCnab750InstallmentsInformationMap = searchCnab750InstallmentsInformationMap;
    function searchSalesDiscountInstallments(params) {
        var installmentsSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var page = params.page, pageSize = params.pageSize, sort = params.sort;
        var installments = [];
        var filters = buildFiltersFromSalesDiscountParams(params);
        var columns = [
            { name: transaction_1.TransactionStandardFields.Terms },
            { name: transaction_1.TransactionStandardFields.Subsidiary },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentMethodName,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, "}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, "})")
            },
            { name: transaction_1.TransactionStandardFields.RecordType },
            { name: transaction_1.TransactionStandardFields.Type },
            {
                name: transaction_1.TransactionStandardFields.TransactionNumber,
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Transaction, sort)
            },
            { name: transaction_1.TransactionStandardFields.InternalId },
            {
                name: transaction_1.TransactionStandardFields.TransactionId,
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Invoice, sort)
            },
            { name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable },
            {
                name: customer_1.CustomerFields.NameFormula,
                join: customer_1.CustomerTable,
                formula: "CASE WHEN {".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type, "} = 'T' THEN ({").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, "} || {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, "}) ELSE {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, "} END"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Entity, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Installment, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.AmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)(),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.AmountRemaining, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.DueDate, sort)
            }
        ];
        var searchResult = installmentsSearch.runSearchByPage(page, pageSize, filters, columns);
        searchResult.result.forEach(function (result) {
            var installment = {
                invoiceId: Number(result.getValue({ name: transaction_1.TransactionStandardFields.InternalId })),
                invoice: (0, exports.getTransactionLinkData)(result),
                customerId: getEntityId(result),
                customer: (0, exports.getEntityLinkData)(result),
                installment: result.getValue({ name: installment_1.SearchInstallmentsFormulas.Installment }),
                dueDate: result.getValue({ name: installment_1.SearchInstallmentsFormulas.DueDate }),
                paymentMethod: result.getValue({ name: installment_1.SearchInstallmentsFormulas.PaymentMethodName }),
                amountRemaining: result.getValue({ name: installment_1.SearchInstallmentsFormulas.AmountRemaining }),
                amountAfterDiscount: result.getValue({ name: installment_1.SearchInstallmentsFormulas.AmountRemaining })
            };
            installments.push(installment);
        });
        return {
            total: searchResult.total,
            installments: installments
        };
    }
    exports.searchSalesDiscountInstallments = searchSalesDiscountInstallments;
    /**
     * Get the Invoice or Vendor Bill installments filtering by SpaInstallmentsParams.
     * This function is used on CNAB File Generation and Fine and Interest Charges SPA
     * @param params Search installments params
     * @returns {SpaInstallments} A list with invoice installments filtered by params
     */
    function searchSpaInstallments(params) {
        var installmentsSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var page = params.page, pageSize = params.pageSize, calculateFinanceCharge = params.calculateFinanceCharge, sort = params.sort;
        var installments = [];
        var filters = buildFiltersFromSpaParams(params);
        var columns = [
            { name: transaction_1.TransactionCnabPaymentFields.PaymentMethod },
            { name: transaction_1.TransactionStandardFields.Terms },
            { name: transaction_1.TransactionStandardFields.Subsidiary },
            { name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.InternalId, join: subsidiary_1.SubsidiaryTable },
            {
                name: transaction_1.TransactionStandardFields.TransactionNumber,
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Transaction, sort)
            },
            { name: transaction_1.TransactionStandardFields.InternalId },
            {
                name: transaction_1.TransactionStandardFields.Type,
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.TransactionType, sort)
            },
            { name: transaction_1.TransactionStandardFields.RecordType },
            {
                name: transaction_1.TransactionStandardFields.TransactionId,
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Transaction, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DocumentNumber,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.CertifiedDocumentNumber, "}, {").concat(transaction_1.TransactionFields.RpsNumber, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.DocumentNumber, sort)
            },
            { name: vendor_1.VendorFields.InternalId, join: vendor_1.VendorTable },
            { name: employee_1.EmployeeFields.InternalId, join: employee_1.EmployeeTable },
            { name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable },
            {
                name: customer_1.CustomerFields.NameFormula,
                join: customer_1.CustomerTable,
                formula: "CASE WHEN {".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type, "} = 'T' THEN ({").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, "} || {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, "}) ELSE {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, "} END"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Entity, sort)
            },
            { name: installment_1.InstallmentFields.PaymentMethod, join: installment_1.InstallmentRecordType },
            {
                name: installment_1.InstallmentFields.DueDateFormula,
                join: installment_1.InstallmentRecordType,
                formula: "TO_CHAR({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, 'YYYY-MM-DD')")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Installment, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)(),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.AmountRemaining, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.AmountRemaining,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.CreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.AmountRemaining, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.DueDate, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.EntityName,
                formula: "COALESCE({".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.EntityId, "}, {").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.EntityId, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.Entity, sort)
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BankingInformation,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.SubsidiaryBankingInformation, ".id}, {").concat(transaction_1.TransactionFields.BankingInformation, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BankingInformationName,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.SubsidiaryBankingInformation, "}, {").concat(transaction_1.TransactionFields.BankingInformation, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, "})"),
                sort: getSortDirectionByColumn(types_1.InstallmentsGridFields.BankingInformation, sort)
            }
        ];
        var searchResult = installmentsSearch.runSearchByPage(page, pageSize, filters, columns);
        searchResult.result.forEach(function (result) {
            var termId = Number(result.getValue({ name: transaction_1.TransactionStandardFields.Terms }));
            var dueDateFormula = result.getValue({
                name: installment_1.InstallmentFields.DueDateFormula,
                join: installment_1.InstallmentRecordType
            });
            var amountRemaining = getAmountRemaining(result, params);
            var installment = {
                transactionId: Number(result.getValue({ name: transaction_1.TransactionStandardFields.InternalId })),
                transaction: (0, exports.getTransactionLinkData)(result, true),
                transactionType: result.getText({ name: transaction_1.TransactionStandardFields.Type }),
                entityId: getEntityId(result),
                entity: (0, exports.getEntityLinkData)(result),
                subsidiaryId: Number(result.getValue({ name: transaction_1.TransactionStandardFields.Subsidiary })),
                subsidiary: (0, exports.getSubsidiaryLinkData)(result),
                documentNumber: Number(result.getValue({ name: installment_1.SearchInstallmentsFormulas.DocumentNumber })),
                installment: result.getValue({ name: installment_1.SearchInstallmentsFormulas.Installment }),
                originalDueDate: result.getValue({ name: installment_1.SearchInstallmentsFormulas.DueDate }),
                dueDate: result.getValue({ name: installment_1.SearchInstallmentsFormulas.DueDate }),
                paymentMethod: result.getText({ name: installment_1.InstallmentFields.PaymentMethod, join: installment_1.InstallmentRecordType }) ||
                    result.getText({ name: transaction_1.TransactionCnabPaymentFields.PaymentMethod }),
                amountRemaining: amountRemaining,
                originalAmountRemaining: amountRemaining,
                hasInstallmentsSupport: hasInstallmentsSupport(result),
                bankingInformation: (0, exports.getBankingInformationLinkData)(result)
            };
            if (calculateFinanceCharge) {
                var numberAmountRemaining = Number(result.getValue({ name: installment_1.SearchInstallmentsFormulas.AmountRemaining }));
                var financeCharges = (0, financeChargesLib_1.calculateFinanceCharges)(termId, numberAmountRemaining, dueDateFormula);
                installment = tslib_1.__assign(tslib_1.__assign({}, installment), { fine: financeCharges.fine, interest: financeCharges.interest, totalAmount: financeCharges.totalAmount });
            }
            installments.push(installment);
        });
        return {
            total: searchResult.total,
            installments: installments
        };
    }
    exports.searchSpaInstallments = searchSpaInstallments;
    function getAmountRemaining(result, params) {
        var amountRemaining;
        if (params.cnabStandard) {
            amountRemaining = result.getValue({ name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining });
        }
        else {
            amountRemaining = result.getValue({ name: installment_1.SearchInstallmentsFormulas.AmountRemaining });
        }
        return amountRemaining;
    }
    function hasInstallmentsSupport(result) {
        var transactionType = result.getValue({ name: transaction_1.TransactionStandardFields.Type });
        return transactionType === installment_1.SearchTransactionType.VendorBill || transactionType === installment_1.SearchTransactionType.Invoice;
    }
    function getEntityId(result) {
        return Number(result.getValue({ name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable }) ||
            result.getValue({ name: vendor_1.VendorFields.InternalId, join: vendor_1.VendorTable }) ||
            result.getValue({ name: employee_1.EmployeeFields.InternalId, join: employee_1.EmployeeTable }));
    }
    var getEntityLinkData = function (result) {
        var transactionType = result.getValue({ name: transaction_1.TransactionStandardFields.Type });
        var recordType = result.getValue({ name: transaction_1.TransactionStandardFields.RecordType });
        if (transactionType === installment_1.SearchTransactionType.Invoice) {
            return {
                url: url.resolveRecord({
                    recordType: customer_1.CustomerTable,
                    recordId: Number(result.getValue({ name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable }))
                }),
                target: "_blank",
                label: result.getValue({ name: customer_1.CustomerFields.NameFormula, join: customer_1.CustomerTable })
            };
        }
        if (transactionType === installment_1.SearchTransactionType.VendorBill ||
            transactionType === installment_1.SearchTransactionType.VendorPrepayment ||
            recordType.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE) > -1) {
            return {
                url: url.resolveRecord({
                    recordType: vendor_1.VendorTable,
                    recordId: Number(result.getValue({ name: vendor_1.VendorFields.InternalId, join: vendor_1.VendorTable }))
                }),
                target: "_blank",
                label: result.getValue({ name: installment_1.SearchInstallmentsFormulas.EntityName })
            };
        }
        return {
            url: url.resolveRecord({
                recordType: employee_1.EmployeeTable,
                recordId: Number(result.getValue({ name: employee_1.EmployeeFields.InternalId, join: employee_1.EmployeeTable }))
            }),
            target: "_blank",
            label: result.getValue({ name: installment_1.SearchInstallmentsFormulas.EntityName })
        };
    };
    exports.getEntityLinkData = getEntityLinkData;
    var getTransactionLinkData = function (result, considererRefNumber) {
        if (considererRefNumber === void 0) { considererRefNumber = false; }
        var recordType = result.getValue({ name: transaction_1.TransactionStandardFields.RecordType });
        return {
            url: url.resolveRecord({
                recordType: recordType,
                recordId: Number(result.getValue({ name: transaction_1.TransactionStandardFields.InternalId }))
            }),
            target: "_blank",
            label: (0, exports.getTransactionLinkLabel)(recordType, result, considererRefNumber)
        };
    };
    exports.getTransactionLinkData = getTransactionLinkData;
    var getTransactionLinkLabel = function (recordType, result, considererRefNumber) {
        if (recordType === invoice_1.InvoiceRecordType) {
            return result.getValue({ name: transaction_1.TransactionStandardFields.TransactionId });
        }
        if (transactionHasReferenceNumberField(recordType) && considererRefNumber) {
            return (result.getValue({ name: transaction_1.TransactionStandardFields.TransactionId }) ||
                result.getValue({ name: transaction_1.TransactionStandardFields.TransactionNumber }));
        }
        return result.getValue({ name: transaction_1.TransactionStandardFields.TransactionNumber });
    };
    exports.getTransactionLinkLabel = getTransactionLinkLabel;
    function buildFiltersFromSalesDiscountParams(params) {
        var subsidiaryId = params.subsidiaryId, dateRange = params.dateRange, customerId = params.customerId;
        var paymentMethodsIdMap = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
        var taxOrUtilityBillPaymentMethod = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode];
        var readyForGeneration = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration);
        var registered = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Registered);
        var rejected = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Rejected);
        var paymentStatusSearch = "".concat(readyForGeneration.id, ", ").concat(registered.id, ", ").concat(rejected.id);
        var filters = [];
        filters.push(search.createFilter({
            name: transaction_1.TransactionFields.Subsidiary,
            operator: search.Operator.ANYOF,
            values: [subsidiaryId]
        }), search.createFilter({
            name: transaction_1.TransactionStandardFields.MainLine,
            operator: search.Operator.IS,
            values: true
        }), search.createFilter({
            name: "formulanumeric",
            operator: search.Operator.GREATERTHAN,
            values: 0,
            formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.CreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})")
        }), search.createFilter({
            name: "formuladate",
            operator: search.Operator.WITHIN,
            values: [(0, dateTimeClientLib_1.formatDate)(dateRange.startDate), (0, dateTimeClientLib_1.formatDate)(dateRange.endDate)],
            formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
        }), search.createFilter({
            name: transaction_1.TransactionFields.Memorized,
            operator: search.Operator.IS,
            values: false
        }), search.createFilter({
            name: "formulatext",
            operator: search.Operator.IS,
            values: "yes",
            formula: "CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id}) IN (").concat(paymentStatusSearch, ") OR COALESCE({").concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id}) IS NULL THEN 'yes' ELSE 'no' END")
        }), search.createFilter({
            name: transaction_1.TransactionFields.Type,
            operator: search.Operator.ANYOF,
            values: [installment_1.SearchTransactionType.Invoice]
        }), search.createFilter({
            name: "formulatext",
            operator: search.Operator.IS,
            values: "no",
            formula: "CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id}) IN (").concat(taxOrUtilityBillPaymentMethod, ") THEN 'yes' ELSE 'no' END")
        }), search.createFilter({
            name: "formulatext",
            operator: search.Operator.ISNOTEMPTY,
            formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
        }));
        if (customerId) {
            filters.push(search.createFilter({
                name: transaction_1.TransactionStandardFields.Entity,
                operator: search.Operator.ANYOF,
                values: [customerId]
            }));
        }
        return filters;
    }
    function buildFiltersFromSpaParams(params) {
        var filters = [];
        buildCommonFiltersFromSpaParams(params, filters);
        buildCnabCommonFiltersFromSpaParams(params, filters);
        buildCnab240FiltersFromSpaParams(params, filters);
        buildCnab400FiltersFromSpaParams(params, filters);
        buildCnab750FiltersFromSpaParams(params, filters);
        buildFinanceChargeFiltersFromSpaParams(params, filters);
        return filters;
    }
    function buildCommonFiltersFromSpaParams(params, filters) {
        var entities = params.entities, subsidiaries = params.subsidiaries, dateRange = params.dateRange;
        var startDate = (0, dateTimeClientLib_1.formatDate)(dateRange.startDate);
        var endDate = (0, dateTimeClientLib_1.formatDate)(dateRange.endDate);
        filters.push([
            [transaction_1.TransactionFields.Subsidiary, search.Operator.ANYOF, subsidiaries],
            "AND",
            [transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, true],
            "AND",
            [
                "formulanumeric: COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.CreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})"),
                search.Operator.GREATERTHAN,
                0
            ],
            "AND",
            [
                "formuladate: COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})"),
                search.Operator.WITHIN,
                [startDate, endDate]
            ],
            "AND",
            [transaction_1.TransactionFields.Memorized, search.Operator.IS, false]
        ]);
        if (entities && entities.length > 0) {
            filters.push("AND", [transaction_1.TransactionStandardFields.Entity, search.Operator.ANYOF, entities]);
        }
    }
    function buildCnabCommonFiltersFromSpaParams(params, filters) {
        if (!params.calculateFinanceCharge && params.cnabStandard) {
            var paymentStatusSearch = getPaymentStatusIdForSearch(params);
            filters.push("AND", [
                [
                    "formulatext: CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id}) IN (").concat(paymentStatusSearch, ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ],
                "AND",
                [
                    "formulatext: CASE WHEN {".concat(transaction_1.TransactionFields.ApprovalStatus, ".id} IN (").concat(constants_2.Constants.TRANSACTION_APPROVED_STATUS, ") OR {").concat(transaction_1.TransactionFields.ApprovalStatus, ".id} is null THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ]
            ]);
            var pendingCnabDeliveryFileRequests = (0, cnabDeliveryFileDAO_1.queryPendingCnabDeliveryFileRequests)();
            // Extra filter to remove from the results all installments that are pending on CNAB Delivery File
            if (pendingCnabDeliveryFileRequests && pendingCnabDeliveryFileRequests.length > 0) {
                filters.push("AND", (0, cnabUtilsLib_1.buildFilterFormulasFromInstallmentAndTransactionIds)(pendingCnabDeliveryFileRequests, null, true));
            }
        }
    }
    function getPaymentStatusIdForSearch(params) {
        if (params.cnabStandard === constants_1.CnabStandard[400] &&
            (params.purposeOfFileGeneration === constants_1.PurposeOfGeneration.WriteOff || params.purposeOfFileGeneration === constants_1.PurposeOfGeneration.ChangeDueDate)) {
            var registered = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Registered);
            return registered.id.toString();
        }
        else {
            var readyForGeneration = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration);
            var rejected = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Rejected);
            return "".concat(readyForGeneration.id, ", ").concat(rejected.id);
        }
    }
    function buildCnab240FiltersFromSpaParams(params, filters) {
        var _a;
        if (params.cnabStandard === constants_1.CnabStandard[240]) {
            var paymentMethodsIdMap = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
            var bankTransfer = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.BankTransfer];
            var bankSlip = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.BankSlip];
            var taxOrUtiliyBillWithBarcode = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode];
            var customPurchaseTransactions = (0, transactionEnablementForCnabEntity_1.getPurchaseTransactionsEnabledForCnab)();
            filters.push("AND", [
                [
                    "formulatext: CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id}) IN (").concat(bankSlip, ", ").concat(bankTransfer, ", ").concat(taxOrUtiliyBillWithBarcode, ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ],
                "AND",
                [
                    transaction_1.TransactionFields.Type,
                    search.Operator.ANYOF,
                    tslib_1.__spreadArray([installment_1.SearchTransactionType.VendorBill, installment_1.SearchTransactionType.ExpenseReport, installment_1.SearchTransactionType.VendorPrepayment], customPurchaseTransactions, true)
                ],
                "AND",
                [transaction_1.TransactionFields.PaymentHold, search.Operator.IS, false]
            ]);
            if (((_a = params.bankInfo) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                filters.push("AND", [
                    //prettier-ignore
                    "formulatext: CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.SubsidiaryBankingInformation, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".id}) IN (").concat(params.bankInfo.toString(), ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ]);
            }
        }
    }
    function buildCnab400FiltersFromSpaParams(params, filters) {
        var _a;
        if (params.cnabStandard === constants_1.CnabStandard[400]) {
            var paymentMethodsIdMap = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
            var bankSlip = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.BankSlip];
            filters.push("AND", [
                [
                    "formulatext: CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id}) IN (").concat(bankSlip, ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ],
                "AND",
                [transaction_1.TransactionFields.Type, search.Operator.ANYOF, [installment_1.SearchTransactionType.Invoice]]
            ]);
            if (((_a = params.bankInfo) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                filters.push("AND", [
                    //prettier-ignore
                    "formulatext: CASE WHEN COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".id}) IN (").concat(params.bankInfo.toString(), ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ]);
            }
        }
    }
    function buildCnab750FiltersFromSpaParams(params, filters) {
        var _a;
        if (params.cnabStandard === constants_1.CnabStandard[750]) {
            var paymentMethodsIdMap = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
            var bankTransfer = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.BankTransfer];
            var pix = paymentMethodsIdMap[paymentMethod_1.PaymentMethodEnum.Pix];
            filters.push("AND", [
                [
                    "formulatext: CASE WHEN COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id}) IN (").concat(bankTransfer, ", ").concat(pix, ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ],
                "AND",
                [
                    "formulatext: COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PixKey, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PixKey, ".id})"),
                    search.Operator.ISNOTEMPTY,
                    ""
                ],
                "AND",
                [transaction_1.TransactionFields.Type, search.Operator.ANYOF, [installment_1.SearchTransactionType.Invoice]]
            ]);
            if (((_a = params.bankInfo) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                filters.push("AND", [
                    // prettier-ignore
                    "formulatext: CASE WHEN COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".id}) IN (").concat(params.bankInfo.toString(), ") THEN 'yes' ELSE 'no' END"),
                    search.Operator.IS,
                    "yes"
                ]);
            }
        }
    }
    function buildFinanceChargeFiltersFromSpaParams(params, filters) {
        var isFinanceChargeForSales = params.calculateFinanceCharge;
        var isFinanceChargeForPurchase = !params.calculateFinanceCharge && !params.cnabStandard;
        if (isFinanceChargeForSales || isFinanceChargeForPurchase) {
            filters.push("AND", [transaction_1.TransactionFields.RecordType, search.Operator.IS, params.transactionType]);
        }
    }
    function getSortDirectionByColumn(column, sortOptions) {
        var directionMap = {
            ascending: search.Sort.ASC,
            descending: search.Sort.DESC
        };
        if (!sortOptions &&
            (column === types_1.InstallmentsGridFields.Invoice || column === types_1.InstallmentsGridFields.Transaction || column === types_1.InstallmentsGridFields.Installment)) {
            return search.Sort.ASC;
        }
        if ((sortOptions === null || sortOptions === void 0 ? void 0 : sortOptions.column) === column) {
            return directionMap[sortOptions.direction];
        }
        return search.Sort.NONE;
    }
    function searchCnabDeliveryFileInstallmentsInformation(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var transactionIds = Object.keys(transactionIdsAndInstallmentNumbers);
        if (transactionIds.length < 1)
            return [];
        var paymentFileStatusMap = (0, paymentFileStatusEntity_1.getPaymentFileStatusExternalIdMapping)();
        var filters = (0, cnabUtilsLib_1.getStartEndDateFilterExpression)([transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, ["T"]], startDate, endDate);
        var filterExpression = (0, cnabUtilsLib_1.getInstallmentKeyFilterExpression)(transactionIdsAndInstallmentNumbers, filters);
        var columns = [
            { name: transaction_1.TransactionFields.InternalId, sort: search.Sort.ASC },
            { name: transaction_1.TransactionStandardFields.RecordType },
            { name: transaction_1.TransactionStandardFields.Type },
            { name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable },
            { name: transaction_1.TransactionStandardFields.TransactionId },
            { name: transaction_1.TransactionStandardFields.TransactionNumber },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentFileStatus,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentFileStatusName,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, "}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.EntityName,
                //Gets Entity name from Vendor, Employee or customer. Since Customer does not have the 'EntityId' field, a logic is needed to get the person or company name
                formula: "COALESCE(\n                {".concat(vendor_1.VendorTable, ".").concat(vendor_1.VendorFields.EntityId, "},\n                {").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.EntityId, "},\n                CASE WHEN {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type, "} = 'T'\n                    THEN ({").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, "} || {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, "})\n                    ELSE {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, "}\n                END)")
            }
        ];
        var searchResult = installmentSearch.searchPaged(filterExpression, columns);
        var installments = [];
        if (searchResult.length > 0) {
            searchResult.forEach(function (result) {
                var transactionId = result.getValue(transaction_1.TransactionFields.InternalId);
                var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
                installments.push({
                    transactionId: transactionId,
                    subsidiaryName: result.getValue({ name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable }),
                    transactionLink: (0, exports.getTransactionLinkData)(result),
                    installmentNumber: installmentNumber,
                    referenceNumber: getReferenceNumberValue(result),
                    transactionType: result.getText(transaction_1.TransactionStandardFields.Type),
                    entity: result.getValue(installment_1.SearchInstallmentsFormulas.EntityName),
                    amount: result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining),
                    dueDate: result.getValue(installment_1.SearchInstallmentsFormulas.DueDate),
                    statusName: result.getValue(installment_1.SearchInstallmentsFormulas.PaymentFileStatusName),
                    statusId: paymentFileStatusMap[result.getValue(installment_1.SearchInstallmentsFormulas.PaymentFileStatus)]
                });
            });
        }
        return installments;
    }
    exports.searchCnabDeliveryFileInstallmentsInformation = searchCnabDeliveryFileInstallmentsInformation;
    function getReferenceNumberValue(result) {
        var recordType = result.getValue({ name: transaction_1.TransactionStandardFields.RecordType });
        return transactionHasReferenceNumberField(recordType) ? result.getValue(transaction_1.TransactionStandardFields.TransactionId) : null;
    }
    function searchCnabDeliveryFileInstallmentsStatus(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var transactionIds = Object.keys(transactionIdsAndInstallmentNumbers);
        if (transactionIds.length < 1)
            return {};
        var paymentFileStatusMap = (0, paymentFileStatusEntity_1.getPaymentFileStatusExternalIdMapping)();
        var filters = (0, cnabUtilsLib_1.getStartEndDateFilterExpression)([transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, ["T"]], startDate, endDate);
        var filterExpression = (0, cnabUtilsLib_1.getInstallmentKeyFilterExpression)(transactionIdsAndInstallmentNumbers, filters);
        var columns = [
            { name: transaction_1.TransactionFields.InternalId, sort: search.Sort.ASC },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.PaymentFileStatus,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentFileStatus, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, ".id})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormulaWithTotalField)()
            }
        ];
        var searchResult = installmentSearch.searchPaged(filterExpression, columns);
        var installmentData = {};
        if (searchResult.length > 0) {
            searchResult.forEach(function (result) {
                var transactionId = result.getValue(transaction_1.TransactionFields.InternalId);
                var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
                installmentData["".concat(transactionId, "-").concat(installmentNumber)] = {
                    status: paymentFileStatusMap[result.getValue(installment_1.SearchInstallmentsFormulas.PaymentFileStatus)],
                    amountRemaining: Number(result.getValue(installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining))
                };
            });
        }
        return installmentData;
    }
    exports.searchCnabDeliveryFileInstallmentsStatus = searchCnabDeliveryFileInstallmentsStatus;
    function searchSalesDiscountInstallmentsInformation(transactionIdsAndInstallmentNumbers, startDate, endDate) {
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.TransactionRecordType);
        var transactionIds = Object.keys(transactionIdsAndInstallmentNumbers);
        if (transactionIds.length < 1)
            return [];
        var filters = (0, cnabUtilsLib_1.getStartEndDateFilterExpression)([transaction_1.TransactionStandardFields.MainLine, search.Operator.IS, ["T"]], startDate, endDate);
        var filterExpression = (0, cnabUtilsLib_1.getInstallmentKeyFilterExpression)(transactionIdsAndInstallmentNumbers, filters);
        var columns = [
            { name: transaction_1.TransactionFields.InternalId, sort: search.Sort.ASC },
            { name: transaction_1.TransactionStandardFields.RecordType },
            { name: transaction_1.TransactionStandardFields.Type },
            { name: transaction_1.TransactionStandardFields.TransactionId },
            { name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable },
            {
                name: installment_1.SearchInstallmentsFormulas.Installment,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber, "}, ").concat(installment_1.DefaultInstallmentNumber, ")")
            },
            {
                name: customer_1.CustomerFields.NameFormula,
                join: customer_1.CustomerTable,
                formula: "CASE WHEN {".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type, "} = 'T' THEN ({").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName, "} || {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName, "}) ELSE {").concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName, "} END")
            }
        ];
        var installments = [];
        var searchResult = installmentSearch.searchPaged(filterExpression, columns);
        searchResult.forEach(function (result) {
            var invoiceId = result.getValue(transaction_1.TransactionFields.InternalId);
            var installmentNumber = result.getValue(installment_1.SearchInstallmentsFormulas.Installment);
            installments.push({
                invoiceId: invoiceId,
                invoiceLink: (0, exports.getTransactionLinkData)(result),
                installmentNumber: installmentNumber,
                entityLink: (0, exports.getEntityLinkData)(result)
            });
        });
        return installments;
    }
    exports.searchSalesDiscountInstallmentsInformation = searchSalesDiscountInstallmentsInformation;
    var getSubsidiaryLinkData = function (result) {
        return {
            url: url.resolveRecord({
                recordType: subsidiary_1.SubsidiaryTable,
                recordId: Number(result.getValue({ name: subsidiary_1.SubsidiaryFields.InternalId, join: subsidiary_1.SubsidiaryTable }))
            }),
            target: "_blank",
            label: result.getValue({ name: subsidiary_1.SubsidiaryFields.NameNoHierarchy, join: subsidiary_1.SubsidiaryTable })
        };
    };
    exports.getSubsidiaryLinkData = getSubsidiaryLinkData;
    var getBankingInformationLinkData = function (result) {
        return {
            url: url.resolveRecord({
                recordType: bankingInformation_1.BankingInformationRecordType,
                recordId: Number(result.getValue({ name: installment_1.SearchInstallmentsFormulas.BankingInformation }))
            }),
            target: "_blank",
            label: result.getValue({ name: installment_1.SearchInstallmentsFormulas.BankingInformationName })
        };
    };
    exports.getBankingInformationLinkData = getBankingInformationLinkData;
    function transactionHasReferenceNumberField(recordType) {
        return recordType === constants_1.VendorBillRecordType || recordType.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE) > -1;
    }
    exports.transactionHasReferenceNumberField = transactionHasReferenceNumberField;
    var queryInstallmentBankSlipUrlsMapByTransactionId = function (transactionId) {
        if (!transactionId)
            return {};
        var installmentBankSlipUrlMap = {};
        var sql = "\n        SELECT\n            ".concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.QueryInstallmentFields.InstallmentNumber, " AS installmentnumber,\n            ").concat(query.Type.FILE, ".").concat(file_1.FileFields.Url, " AS bankslipurl\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n            JOIN ").concat(installment_1.InvoiceInstallmentTable, " ON ").concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.QueryInstallmentFields.Invoice, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, "\n            JOIN ").concat(query.Type.FILE, " ON ").concat(query.Type.FILE, ".").concat(file_1.FileFields.Id, " = ").concat(installment_1.InvoiceInstallmentTable, ".").concat(installment_1.InstallmentFields.BankSlipFileId, "\n        WHERE \n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        for (var _i = 0, result_1 = result; _i < result_1.length; _i++) {
            var line = result_1[_i];
            installmentBankSlipUrlMap[line["installmentnumber"]] = line["bankslipurl"];
        }
        return installmentBankSlipUrlMap;
    };
    exports.queryInstallmentBankSlipUrlsMapByTransactionId = queryInstallmentBankSlipUrlsMapByTransactionId;
});
