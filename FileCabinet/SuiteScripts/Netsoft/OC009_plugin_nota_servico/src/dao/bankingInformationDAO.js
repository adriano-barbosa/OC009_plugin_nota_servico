/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "N/query", "../types/bankSecurityType", "../types/bank", "../types/transaction", "N/search", "../types/bankAccountType", "../entrypoints/spa/constants", "N/url", "../types/account", "../types/bankGlSubaccount", "../types/bankingInformation", "../types/billingInstruction", "../types/billingPortfolio", "../types/fileLayout", "../types/installment", "../types/subsidiary"], function (require, exports, dao_1, query_1, bankSecurityType_1, bank_1, transaction_1, search, bankAccountType_1, constants_1, url, account_1, bankGlSubaccount_1, bankingInformation_1, billingInstruction_1, billingPortfolio_1, fileLayout_1, installment_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySubsidiariesWithoutSubaccountMapping = exports.queryBankGlSubaccountValidation = exports.getCnabStandardFilter = exports.queryDeliveryLayoutByBankInfoAndCnabStandard = exports.searchBankNameAndGLAccountIdByTransactionAndInstallment = exports.queryEmployeePaymentDataTransactionId = exports.queryBankNameAndGLAccountIdByTransactionId = exports.queryBankNameAndGLAccountIdByInvoiceId = exports.queryBankReturnLayoutByBankingInformation = exports.submitBankingInformationFields = exports.queryBankingInformationRelatedRecords = exports.queryCnab750BankingInformationById = exports.queryBankingInformationById = exports.queryActiveBankingInformationBySubsidiaries = void 0;
    var queryActiveBankingInformationBySubsidiaries = function (subsidiaries, cnabStandard) {
        if (cnabStandard === void 0) { cnabStandard = null; }
        var queryWrapper = new dao_1.QueryWrapper();
        var bankingInformations = [];
        var query = "\n        SELECT\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, "\n        FROM \n            ").concat(bankingInformation_1.BankingInformationTable, "\n        WHERE \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.IsInactive, " = 'F' AND\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, " IN (").concat(subsidiaries.toString(), ")");
        query += "\r\n" + getCnabStandardFilter(cnabStandard);
        var queryResults = queryWrapper.runSuiteQL(query);
        queryResults.forEach(function (result) {
            bankingInformations.push({
                id: result[bankingInformation_1.BankingInformationFields.Id],
                name: result[bankingInformation_1.BankingInformationFields.Name],
                bank: result[bankingInformation_1.BankingInformationFields.Bank],
                subsidiary: result[bankingInformation_1.BankingInformationFields.Subsidiary],
                url: url.resolveRecord({
                    recordId: result[bankingInformation_1.BankingInformationFields.Id],
                    recordType: bankingInformation_1.BankingInformationTable
                })
            });
        });
        return bankingInformations;
    };
    exports.queryActiveBankingInformationBySubsidiaries = queryActiveBankingInformationBySubsidiaries;
    var queryBankingInformationById = function (bankInfoId) {
        if (!bankInfoId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var bankInfo = null;
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BranchNumber, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BranchCheckDigit, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.AccountNumber, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.AccountCheckDigit, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumber, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.AgreementNumberCnab240, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab750, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab240, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.CurrentNossoNumero, "\n        FROM \n            ").concat(bankingInformation_1.BankingInformationTable, "\n        WHERE \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankInfoId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            //@ts-ignore
            bankInfo = {
                id: queryResults[0][bankingInformation_1.BankingInformationFields.Id],
                name: queryResults[0][bankingInformation_1.BankingInformationFields.Name],
                bank: queryResults[0][bankingInformation_1.BankingInformationFields.Bank],
                subsidiary: queryResults[0][bankingInformation_1.BankingInformationFields.Subsidiary],
                branchNumber: queryResults[0][bankingInformation_1.BankingInformationFields.BranchNumber],
                branchCheckDigit: queryResults[0][bankingInformation_1.BankingInformationFields.BranchCheckDigit],
                accountNumber: queryResults[0][bankingInformation_1.BankingInformationFields.AccountNumber],
                accountCheckDigit: queryResults[0][bankingInformation_1.BankingInformationFields.AccountCheckDigit],
                agreementNumberCnab240: queryResults[0][bankingInformation_1.BankingInformationFields.AgreementNumberCnab240],
                currentDeliveryFileNumber: queryResults[0][bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumber],
                currentDeliveryFileNumberCnab750: queryResults[0][bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab750],
                currentDeliveryFileNumberCnab240: queryResults[0][bankingInformation_1.BankingInformationFields.CurrentDeliveryFileNumberCnab240],
                currentNossoNumero: queryResults[0][bankingInformation_1.BankingInformationFields.CurrentNossoNumero]
            };
        }
        return bankInfo;
    };
    exports.queryBankingInformationById = queryBankingInformationById;
    var queryCnab750BankingInformationById = function (bankInfoId) {
        if (!bankInfoId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var bankInfo = null;
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT TOP 1\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BranchNumber, ",\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.AccountNumber, ",\n            ").concat(bankAccountType_1.BankAccountTypeList, ".").concat(bankAccountType_1.BankAccountTypeFields.ScriptId, "\n        FROM \n            ").concat(bankingInformation_1.BankingInformationTable, "\n        INNER JOIN\n            ").concat(bankAccountType_1.BankAccountTypeList, " ON ").concat(bankAccountType_1.BankAccountTypeList, ".").concat(bankAccountType_1.BankAccountTypeFields.Id, " = ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BankAccountType, "\n        WHERE \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankInfoId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            bankInfo = {
                id: queryResults[0][bankingInformation_1.BankingInformationFields.Id],
                branchNumber: queryResults[0][bankingInformation_1.BankingInformationFields.BranchNumber],
                accountNumber: queryResults[0][bankingInformation_1.BankingInformationFields.AccountNumber],
                bankAccontTypeScriptId: queryResults[0][bankAccountType_1.BankAccountTypeFields.ScriptId]
            };
        }
        return bankInfo;
    };
    exports.queryCnab750BankingInformationById = queryCnab750BankingInformationById;
    var queryBankingInformationRelatedRecords = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(bankingInformation_1.BankingInformationTable);
        var bankSecurityTypeJoin = queryWrapper.query.join({ fieldId: bankingInformation_1.BankingInformationFields.BankSecurityType });
        var firstBillingInstructionJoin = queryWrapper.query.join({ fieldId: bankingInformation_1.BankingInformationFields.FirstBillingInstruction });
        var secondBillingInstructionJoin = queryWrapper.query.join({ fieldId: bankingInformation_1.BankingInformationFields.SecondBillingInstruction });
        var billingPortfolioJoin = queryWrapper.query.join({ fieldId: bankingInformation_1.BankingInformationFields.BillingPortfolio });
        var columns = [
            bankSecurityTypeJoin.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Id,
                alias: "bankSecurityId"
            }),
            bankSecurityTypeJoin.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Code
            }),
            bankSecurityTypeJoin.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Abbreviation
            }),
            firstBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Id,
                alias: "firstBillingInstructionId"
            }),
            firstBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Code,
                alias: "firstBillingInstructionCode"
            }),
            firstBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Abbreviation,
                alias: "firstBillingInstructionAbbreviation"
            }),
            secondBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Id,
                alias: "secondBillingInstructionId"
            }),
            secondBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Code,
                alias: "secondBillingInstructionCode"
            }),
            secondBillingInstructionJoin.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Abbreviation,
                alias: "secondBillingInstructionAbbreviation"
            }),
            billingPortfolioJoin.createColumn({
                fieldId: billingPortfolio_1.BillingPortfolioFields.Id,
                alias: "billingPortfolioId"
            }),
            billingPortfolioJoin.createColumn({
                fieldId: billingPortfolio_1.BillingPortfolioFields.Code,
                alias: "billingPortfolioCode"
            }),
            billingPortfolioJoin.createColumn({
                fieldId: billingPortfolio_1.BillingPortfolioFields.Abbreviation,
                alias: "billingPortfolioAbbreviation"
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: bankingInformation_1.BankingInformationFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        var bankingInformationRelatedRecords = {
            id: id,
            bankSecurityType: null,
            billingPortfolio: null,
            firstBillingInstruction: null,
            secondBillingInstruction: null
        };
        if (queryResult.length > 0) {
            bankingInformationRelatedRecords.bankSecurityType = {
                id: queryResult[0]["bankSecurityId"],
                code: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Code],
                abbreviation: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Abbreviation]
            };
            bankingInformationRelatedRecords.firstBillingInstruction = {
                id: queryResult[0]["firstBillingInstructionId"],
                code: queryResult[0]["firstBillingInstructionCode"],
                abbreviation: queryResult[0]["firstBillingInstructionAbbreviation"]
            };
            bankingInformationRelatedRecords.secondBillingInstruction = {
                id: queryResult[0]["secondBillingInstructionId"],
                code: queryResult[0]["secondBillingInstructionCode"],
                abbreviation: queryResult[0]["secondBillingInstructionAbbreviation"]
            };
            bankingInformationRelatedRecords.billingPortfolio = {
                id: queryResult[0]["billingPortfolioId"],
                code: queryResult[0]["billingPortfolioCode"],
                abbreviation: queryResult[0]["billingPortfolioAbbreviation"]
            };
        }
        return bankingInformationRelatedRecords;
    };
    exports.queryBankingInformationRelatedRecords = queryBankingInformationRelatedRecords;
    var submitBankingInformationFields = function (recordId, fieldValues) {
        var bankingInformationFileWrapper = new dao_1.RecordWrapper(bankingInformation_1.BankingInformationTable);
        bankingInformationFileWrapper.submitFields(recordId, fieldValues);
    };
    exports.submitBankingInformationFields = submitBankingInformationFields;
    var queryBankReturnLayoutByBankingInformation = function (bankInfoId) {
        if (!bankInfoId)
            return null;
        var bankingInformationWrapper = new dao_1.QueryWrapper();
        var result = bankingInformationWrapper.runSuiteQL("\n        SELECT\n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.ReturnFileLayoutCnab240, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.ReturnFileLayoutCnab400, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.ReturnFileLayoutCnab750, "\n        FROM\n            ").concat(bankingInformation_1.BankingInformationTable, "\n        JOIN\n            ").concat(bank_1.BankRecordType, " ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, "\n        WHERE\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankInfoId, "\n    "));
        if (result && result.length > 0) {
            return {
                cnab240: result[0][bank_1.BankFields.ReturnFileLayoutCnab240] || "",
                cnab400: result[0][bank_1.BankFields.ReturnFileLayoutCnab400] || "",
                cnab750: result[0][bank_1.BankFields.ReturnFileLayoutCnab750] || ""
            };
        }
        return null;
    };
    exports.queryBankReturnLayoutByBankingInformation = queryBankReturnLayoutByBankingInformation;
    var queryBankNameAndGLAccountIdByInvoiceId = function (invoiceId) {
        if (!invoiceId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var bankNameAndGLAccount = { glAccountId: null, bankInfoName: "" };
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BankGLAccount, " AS bankglaccountid,\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, " AS bankinfoname\n        FROM ").concat(transaction_1.TransactionTable, "\n        INNER JOIN ").concat(bankingInformation_1.BankingInformationTable, " (NOLOCK) ON ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.BankingInformation, " OR\n                                                          ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, "\n        WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(invoiceId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            bankNameAndGLAccount.glAccountId = queryResults[0]["bankglaccountid"];
            bankNameAndGLAccount.bankInfoName = queryResults[0]["bankinfoname"];
        }
        return bankNameAndGLAccount;
    };
    exports.queryBankNameAndGLAccountIdByInvoiceId = queryBankNameAndGLAccountIdByInvoiceId;
    var queryBankNameAndGLAccountIdByTransactionId = function (transactionId) {
        if (!transactionId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var bankNameAndGLAccount = { glAccountId: null, bankInfoName: "" };
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BankGLAccount, " AS bankglaccountid,\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, " AS bankinfoname\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        INNER JOIN \n            ").concat(bankingInformation_1.BankingInformationTable, " (NOLOCK) ON \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, "\n        WHERE \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            bankNameAndGLAccount.glAccountId = queryResults[0]["bankglaccountid"];
            bankNameAndGLAccount.bankInfoName = queryResults[0]["bankinfoname"];
        }
        return bankNameAndGLAccount;
    };
    exports.queryBankNameAndGLAccountIdByTransactionId = queryBankNameAndGLAccountIdByTransactionId;
    var queryEmployeePaymentDataTransactionId = function (transactionId) {
        if (!transactionId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var employeePaymentData = { glAccountId: null, bankInfoName: "", transactionAccount: null };
        var sql = "\n        SELECT\n            ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BankGLAccount, " AS bankglaccountid,\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, " AS bankinfoname,\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.ExpenseAccount, "\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        INNER JOIN \n            ").concat(bankingInformation_1.BankingInformationTable, " (NOLOCK) ON \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, "\n        LEFT JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " AND\n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.AccountingLineType, " = '").concat(transaction_1.AccountingLineTypes.AccountsPayable, "'\n        WHERE \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var queryResults = queryWrapper.runSuiteQL(sql);
        if (queryResults && queryResults.length > 0) {
            employeePaymentData.glAccountId = queryResults[0]["bankglaccountid"];
            employeePaymentData.bankInfoName = queryResults[0]["bankinfoname"];
            employeePaymentData.transactionAccount = queryResults[0][transaction_1.TransactionLineStandardFields.ExpenseAccount];
        }
        return employeePaymentData;
    };
    exports.queryEmployeePaymentDataTransactionId = queryEmployeePaymentDataTransactionId;
    var searchBankNameAndGLAccountIdByTransactionAndInstallment = function (transactionId, installmentNumber) {
        if (!transactionId || !installmentNumber)
            return null;
        var installmentSearch = new dao_1.SearchWrapper(installment_1.InstallmentRecordType);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                join: transaction_1.TransactionRecordType,
                operator: search.Operator.ANYOF,
                values: [transactionId]
            }),
            search.createFilter({
                name: installment_1.InstallmentFields.InstallmentNumber,
                operator: search.Operator.EQUALTO,
                values: installmentNumber
            })
        ];
        var columns = [
            { name: bankingInformation_1.BankingInformationFields.BankGLAccount, join: installment_1.InstallmentFields.SubsidiaryBankingInformation },
            { name: bankingInformation_1.BankingInformationFields.Name, join: installment_1.InstallmentFields.SubsidiaryBankingInformation }
        ];
        var searchResult = installmentSearch.runSearch(filters, columns);
        var bankNameAndGLAccount = { glAccountId: null, bankInfoName: "" };
        if (searchResult.length > 0) {
            bankNameAndGLAccount.glAccountId = Number(searchResult[0].getValue({
                name: bankingInformation_1.BankingInformationFields.BankGLAccount,
                join: installment_1.InstallmentFields.SubsidiaryBankingInformation
            }));
            bankNameAndGLAccount.bankInfoName = searchResult[0].getValue({
                name: bankingInformation_1.BankingInformationFields.Name,
                join: installment_1.InstallmentFields.SubsidiaryBankingInformation
            });
        }
        return bankNameAndGLAccount;
    };
    exports.searchBankNameAndGLAccountIdByTransactionAndInstallment = searchBankNameAndGLAccountIdByTransactionAndInstallment;
    var queryDeliveryLayoutByBankInfoAndCnabStandard = function (cnabStandard, bankInfoId) {
        var _a;
        var queryWrapper = new dao_1.QueryWrapper();
        var layout = null;
        var cnabAlias = {
            240: "cnab240",
            400: "cnab400",
            750: "cnab750"
        };
        var cnabStandardMap = (_a = {},
            _a[constants_1.CnabStandard[240]] = cnabAlias[240],
            _a[constants_1.CnabStandard[400]] = cnabAlias[400],
            _a[constants_1.CnabStandard[750]] = cnabAlias[750],
            _a);
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab240, " AS ").concat(cnabAlias[240], ", \n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab400, " AS ").concat(cnabAlias[400], ", \n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab750, " AS ").concat(cnabAlias[750], "\n        FROM \n            ").concat(bankingInformation_1.BankingInformationTable, " \n        JOIN\n            ").concat(bank_1.BankRecordType, " ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, "\n        LEFT JOIN \n            ").concat(fileLayout_1.FileLayoutRecordType, " AS cnab240Layout ON cnab240Layout.").concat(bankingInformation_1.FileLayoutFields.Id, " = ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab240, "\n        LEFT JOIN \n            ").concat(fileLayout_1.FileLayoutRecordType, " AS cnab400Layout ON cnab400Layout.").concat(bankingInformation_1.FileLayoutFields.Id, " = ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab400, "\n        LEFT JOIN \n            ").concat(fileLayout_1.FileLayoutRecordType, " AS cnab750Layout ON cnab750Layout.").concat(bankingInformation_1.FileLayoutFields.Id, " = ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileLayoutCnab750, "\n        WHERE \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankInfoId, "\n    "));
        queryResult.forEach(function (result) {
            layout = result[cnabStandardMap[cnabStandard]];
        });
        return layout;
    };
    exports.queryDeliveryLayoutByBankInfoAndCnabStandard = queryDeliveryLayoutByBankInfoAndCnabStandard;
    function getCnabStandardFilter(cnabStandard) {
        var filter = "";
        switch (cnabStandard) {
            case constants_1.CnabStandard[240]:
                filter = " AND ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.EnableCnab240, " = 'T'");
                break;
            case constants_1.CnabStandard[400]:
                filter = " AND ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.EnableCnab400, " = 'T'");
                break;
            case constants_1.CnabStandard[750]:
                filter = " AND ".concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.EnableCnab750, " = 'T'");
                break;
        }
        return filter;
    }
    exports.getCnabStandardFilter = getCnabStandardFilter;
    var queryBankGlSubaccountValidation = function (bankingInformationId, subsidiaryId, childAccountId) {
        if (!bankingInformationId)
            return null;
        var childAccountAlias = "childacct";
        var subsidiaryAccountAlias = "subsacct";
        var bankingInformationSubsidiaryAlias = "bankinginfosubs";
        var existingBankGlId = "bankglid";
        var sql = "SELECT parentaccount.".concat(account_1.AccountFields.DisplayName, ",\n                         ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, " as ").concat(bankingInformationSubsidiaryAlias, ",\n                         ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, ",\n                         childaccount.").concat(account_1.AccountFields.DisplayName, " as ").concat(childAccountAlias, ",\n                         ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.AccountId, " as ").concat(subsidiaryAccountAlias, ",\n                         ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Id, " as ").concat(existingBankGlId, "\n                     FROM ").concat(bankingInformation_1.BankingInformationTable, " (NOLOCK)\n                     LEFT JOIN ").concat(account_1.AccountTable, " as parentaccount (NOLOCK) ON\n                         ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.BankGLAccount, " = parentaccount.").concat(account_1.AccountFields.Id, "\n                     LEFT JOIN ").concat(account_1.AccountTable, " as childaccount (NOLOCK) ON\n                         childaccount.").concat(account_1.AccountFields.Parent, " = parentaccount.").concat(account_1.AccountFields.Id, " AND\n                         childaccount.").concat(account_1.AccountFields.Id, " = ").concat(childAccountId, "\n                     LEFT JOIN ").concat(account_1.AccountSubsidiaryTable, " (NOLOCK) ON\n                         ").concat(childAccountId, " = ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.AccountId, " AND\n                         ").concat(account_1.AccountSubsidiaryTable, ".").concat(account_1.AccountSubsidiaryFields.SubsidiaryId, " = ").concat(subsidiaryId, "\n                     LEFT JOIN ").concat(bankGlSubaccount_1.BankGlSubaccountTable, " (NOLOCK) ON\n                         ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary, " = ").concat(subsidiaryId, " AND\n                         ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subaccount, " = ").concat(childAccountId, " AND\n                         ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo, " = ").concat(bankingInformationId, "\n                     WHERE ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankingInformationId);
        var validation = null;
        var queryResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (queryResult && queryResult.length > 0) {
            validation = {
                bankingInformationAccountName: queryResult[0][account_1.AccountFields.DisplayName],
                bankingInformationName: queryResult[0][bankingInformation_1.BankingInformationFields.Name],
                bankingInformationSubsidiaryId: queryResult[0][bankingInformationSubsidiaryAlias],
                isSubaccountChildOfBankingAccount: !!queryResult[0][childAccountAlias],
                isSubaccountOfSubsidiary: !!queryResult[0][subsidiaryAccountAlias],
                isCombinationUnique: !queryResult[0][existingBankGlId]
            };
        }
        return validation;
    };
    exports.queryBankGlSubaccountValidation = queryBankGlSubaccountValidation;
    var querySubsidiariesWithoutSubaccountMapping = function (bankingInformationId, subsidiariesIds) {
        if (!bankingInformationId || !subsidiariesIds || subsidiariesIds.length < 1)
            return [];
        var sql = "SELECT ".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, "\n                         FROM ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK)\n                         LEFT JOIN ").concat(bankGlSubaccount_1.BankGlSubaccountTable, " (NOLOCK) ON\n                             ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo, " = ").concat(bankingInformationId, " AND\n                             ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, "\n                         WHERE\n                               ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " IN (").concat(subsidiariesIds.join(", "), ") AND\n                               ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Id, " IS NULL");
        var subsidiaryNames = [];
        var queryResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        for (var _i = 0, queryResult_1 = queryResult; _i < queryResult_1.length; _i++) {
            var line = queryResult_1[_i];
            subsidiaryNames.push(line[subsidiary_1.SubsidiaryFields.Name]);
        }
        return subsidiaryNames;
    };
    exports.querySubsidiariesWithoutSubaccountMapping = querySubsidiariesWithoutSubaccountMapping;
});
