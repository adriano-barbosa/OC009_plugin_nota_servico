/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "./dao", "N/query", "../types/bank", "../types/bankingInformation", "../types/transaction", "N/search", "../entity/bankEntity", "../types/cnabDeliveryFileStatus", "../entity/cnabDeliveryFileStatusEntity", "../entity/termCustomFieldsEntity", "../entity/bankSecurityTypeEntity", "../entity/customerEntity", "../types/cnabStandard", "../entity/billingPortfolioEntity", "../types/cnabGenerationPurpose", "../lib/installmentsLib", "../entity/salesDiscountEntity", "../types/bankGlSubaccount", "../types/cnabDeliveryFile", "../types/customer", "../types/fileLayout", "../types/installment", "../types/subsidiary", "../enum/certifiedEDocumentStatusEnum", "../error/customError", "../lib/fieldUtilsLib"], function (require, exports, tslib_1, dao_1, query_1, bank_1, bankingInformation_1, transaction_1, search, bankEntity_1, cnabDeliveryFileStatus_1, cnabDeliveryFileStatusEntity_1, termCustomFieldsEntity_1, bankSecurityTypeEntity_1, customerEntity_1, cnabStandard_1, billingPortfolioEntity_1, cnabGenerationPurpose_1, installmentsLib_1, salesDiscountEntity_1, bankGlSubaccount_1, cnabDeliveryFile_1, customer_1, fileLayout_1, installment_1, subsidiary_1, certifiedEDocumentStatusEnum_1, customError_1, fieldUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getInstallmentTransactionSpecificValues = exports.formatInstallmentsAndTransaction = exports.queryCnabDeliveryFileDataLogById = exports.queryCnabDeliveryFileStatusById = exports.queryPendingCnabDeliveryFileRequests = exports.queryCnabDeliveryFileById = exports.updateCnabDeliveryFileGeneratedFile = exports.updateCnabDeliveryFileWithStatus = exports.stringifyInstallmentAndTransactionIds = exports.formatInstallmentAndTransactionIds = exports.searchCnabDataByInvoiceId = exports.queryCnabDeliveryFileStatusMappingByTransactionTypeAndId = exports.queryCnabDeliveryFilesByStatus = void 0;
    var queryCnabDeliveryFilesByStatus = function (status) {
        var _a;
        var queryWrapper = new dao_1.QueryWrapper(bankGlSubaccount_1.CnabDeliveryFileRecordType);
        var cnabDeliveryFiles = [];
        var cnabStandardJoin = queryWrapper.query.join({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Standard });
        var generationPurposeJoin = queryWrapper.query.join({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.GenerationPurpose });
        var bankingInformationJoin = queryWrapper.query.join({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation });
        var cnabStandardScriptIdAlias = "cnabStandardScriptId";
        var generationPurposeScriptIdAlias = "generationPurposeScriptId";
        var currentNossoNumeroAlias = "currentNossoNumero";
        var bankingInformationIdAlias = "bankingInformationId";
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.RemovedInstallmentAndTransactionIds
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate
            }),
            queryWrapper.query.createColumn({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData
            }),
            cnabStandardJoin.createColumn({
                fieldId: cnabStandard_1.CnabStandardFields.ScriptId,
                alias: cnabStandardScriptIdAlias
            }),
            generationPurposeJoin.createColumn({
                fieldId: cnabGenerationPurpose_1.CnabGenerationPurposeFields.ScriptId,
                alias: generationPurposeScriptIdAlias
            }),
            bankingInformationJoin.createColumn({
                fieldId: bankingInformation_1.BankingInformationFields.CurrentNossoNumero,
                alias: currentNossoNumeroAlias
            }),
            bankingInformationJoin.createColumn({
                fieldId: bankingInformation_1.BankingInformationFields.Id,
                alias: bankingInformationIdAlias
            })
        ];
        var cnabDeliveryFileStatusId = (_a = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(status)) === null || _a === void 0 ? void 0 : _a.id;
        var condition = null;
        if (cnabDeliveryFileStatusId) {
            condition = queryWrapper.query.createCondition({
                fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status,
                operator: query_1.Operator.EQUAL,
                values: [(0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(status).id]
            });
        }
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            queryResult.forEach(function (result) {
                cnabDeliveryFiles.push({
                    id: result[cnabDeliveryFile_1.CnabDeliveryFileFields.Id],
                    subsidiary: result[cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary],
                    bankingInformation: {
                        id: result[bankingInformationIdAlias],
                        currentNossoNumero: result[currentNossoNumeroAlias]
                    },
                    totalAmount: result[cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount],
                    status: result[cnabDeliveryFile_1.CnabDeliveryFileFields.Status],
                    installmentAndTransactionIds: formatInstallmentAndTransactionIds(result[cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds]),
                    removedInstallmentAndTransactionIds: formatInstallmentAndTransactionIds(result[cnabDeliveryFile_1.CnabDeliveryFileFields.RemovedInstallmentAndTransactionIds]),
                    fileLayout: result[cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout],
                    startDate: result[cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate],
                    endDate: result[cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate],
                    paymentData: result[cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData],
                    cnabStandard: result[cnabStandardScriptIdAlias],
                    generationPurpose: result[generationPurposeScriptIdAlias]
                });
            });
        }
        return cnabDeliveryFiles;
    };
    exports.queryCnabDeliveryFilesByStatus = queryCnabDeliveryFilesByStatus;
    function queryCnabDeliveryFileStatusMappingByTransactionTypeAndId(transactionType, transactionId) {
        if (!transactionType || !transactionId)
            return {};
        var _a = (0, exports.getInstallmentTransactionSpecificValues)(transactionType), installmentTable = _a.installmentTable, installmentTransactionColumn = _a.installmentTransactionColumn;
        var deliveryFileStatusMap = {};
        var sql = "\n        SELECT\n            ".concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " AS statusscriptid,\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Name, " AS statusname,\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " AS statusid,\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, " AS deliveryfileid\n        FROM\n            ").concat(transaction_1.TransactionRecordType, "\n            JOIN ").concat(installmentTable, " ON ").concat(installmentTable, ".").concat(installmentTransactionColumn, " = ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " \n            JOIN ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, " ON ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, " = ").concat(installmentTable, ".").concat(installment_1.InstallmentFields.CnabDeliveryFile, "\n            JOIN ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, " ON ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, "\n        WHERE \n            ").concat(transaction_1.TransactionRecordType, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    ");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        for (var _i = 0, result_1 = result; _i < result_1.length; _i++) {
            var line = result_1[_i];
            var deliveryFileId = line["deliveryfileid"];
            if (deliveryFileStatusMap[deliveryFileId])
                continue;
            deliveryFileStatusMap[deliveryFileId] = {
                id: line["statusid"],
                scriptId: line["statusscriptid"],
                name: line["statusname"]
            };
        }
        return deliveryFileStatusMap;
    }
    exports.queryCnabDeliveryFileStatusMappingByTransactionTypeAndId = queryCnabDeliveryFileStatusMappingByTransactionTypeAndId;
    function searchCnabDataByInvoiceId(invoiceId) {
        var _a, _b;
        var installmentSearch = new dao_1.SearchWrapper(transaction_1.InvoiceRecordType);
        var salesDiscountMap = (0, salesDiscountEntity_1.getSalesDiscountMappingByTransactionIds)([String(invoiceId)]);
        var filters = [
            search.createFilter({
                name: transaction_1.TransactionFields.InternalId,
                operator: search.Operator.ANYOF,
                values: [invoiceId]
            }),
            search.createFilter({
                name: transaction_1.TransactionStandardFields.MainLine,
                operator: search.Operator.IS,
                values: true
            })
        ];
        var columns = [
            // Transaction
            { name: transaction_1.TransactionFields.InternalId },
            { name: transaction_1.TransactionFields.Terms },
            { name: transaction_1.TransactionFields.TranId },
            { name: transaction_1.TransactionFields.CertifiedDocumentNumber },
            { name: transaction_1.TransactionFields.EDocumentStatus },
            // Installment
            {
                name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining,
                formula: (0, installmentsLib_1.getAmountRemainingFormula)()
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDate,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.DueDateFormula,
                formula: "TO_CHAR(COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.DueDate, "}, {").concat(transaction_1.TransactionStandardFields.TransactionDate, "}), 'DD/MM/YYYY')")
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
            },
            {
                name: installment_1.SearchInstallmentsFormulas.NossoNumero,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumero, "}, {").concat(transaction_1.TransactionFields.NossoNumero, "})")
            },
            {
                name: installment_1.SearchInstallmentsFormulas.BankSlipFileId,
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.BankSlipFileId, "}, {").concat(transaction_1.TransactionFields.BankSlipFileId, "})")
            },
            { name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType },
            // Banking Information
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BankingInformation,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".id})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.Bank,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Bank, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Bank, ".id})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.Name,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Name, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Name, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.Subsidiary,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.Subsidiary, ".id})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BranchNumber,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BranchNumber, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BranchNumber, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BranchCheckDigit,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BranchCheckDigit, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BranchCheckDigit, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.AccountNumber,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AccountNumber, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AccountNumber, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.AccountCheckDigit,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AccountCheckDigit, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AccountCheckDigit, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BeneficiaryCode,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BeneficiaryCode, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BeneficiaryCode, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.CurrentNossoNumero,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.CurrentNossoNumero, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.CurrentNossoNumero, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.AgreementNumberCnab400,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AgreementNumberCnab400, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AgreementNumberCnab400, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.AgreementNumberCnab240,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AgreementNumberCnab240, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.AgreementNumberCnab240, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BillingPortfolio,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BillingPortfolio, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BillingPortfolio, ".id})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BillingPortfolioVariation,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BillingPortfolioVariation, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BillingPortfolioVariation, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BankSlipInstructions,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BankSlipInstructions, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BankSlipInstructions, "})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.BankSecurityType,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BankSecurityType, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.BankSecurityType, ".id})")
            },
            {
                name: bankingInformation_1.SearchBankingInformationFormulas.PayersAcceptance,
                formula: "COALESCE({".concat(transaction_1.TransactionFields.BankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.PayersAcceptance, "}, {").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ".").concat(bankingInformation_1.BankingInformationFields.PayersAcceptance, "})")
            },
            // Customer
            { name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable },
            { name: customer_1.CustomerFields.FederalTaxRegistration, join: customer_1.CustomerTable },
            { name: customer_1.CustomerFields.CompanyName, join: customer_1.CustomerTable },
            { name: customer_1.CustomerFields.FirstName, join: customer_1.CustomerTable },
            { name: customer_1.CustomerFields.MiddleName, join: customer_1.CustomerTable },
            { name: customer_1.CustomerFields.LastName, join: customer_1.CustomerTable },
            // Subsidiary
            { name: subsidiary_1.SubsidiaryFields.Name, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.LegalName, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.FederalTaxRegistration, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.Address1, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.Address2, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.Address3, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.City, join: subsidiary_1.SubsidiaryTable },
            { name: subsidiary_1.SubsidiaryFields.ZipCode, join: subsidiary_1.SubsidiaryTable }
        ];
        var searchResult = installmentSearch.searchPaged(filters, columns);
        var cnabData = {
            customer: null,
            transaction: null,
            subsidiary: null,
            bankingInformation: null,
            bank: null,
            term: null,
            installments: []
        };
        if (searchResult.length > 0) {
            cnabData.bankingInformation = {
                id: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BankingInformation
                }),
                name: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.Name
                }),
                bank: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.Bank
                }),
                subsidiary: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.Subsidiary
                }),
                branchNumber: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BranchNumber
                }),
                branchCheckDigit: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BranchCheckDigit
                }),
                accountNumber: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.AccountNumber
                }),
                accountCheckDigit: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.AccountCheckDigit
                }),
                beneficiaryCode: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BeneficiaryCode
                }),
                currentNossoNumero: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.CurrentNossoNumero
                }),
                agreementNumberCnab400: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.AgreementNumberCnab400
                }),
                agreementNumberCnab240: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.AgreementNumberCnab240
                }),
                billingPortfolio: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BillingPortfolio
                }),
                billingPortfolioCode: (_a = (0, billingPortfolioEntity_1.getBillingPortfolioById)(searchResult[0].getValue({ name: bankingInformation_1.SearchBankingInformationFormulas.BillingPortfolio }))) === null || _a === void 0 ? void 0 : _a.code,
                billingPortfolioVariation: searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BillingPortfolioVariation
                }),
                bankSlipInstructions: (_b = searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BankSlipInstructions
                })) === null || _b === void 0 ? void 0 : _b.replace(/\r\n/g, "<br/>"),
                bankSecurityType: (0, bankSecurityTypeEntity_1.getBankSecurityTypeAbbreviation)(searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.BankSecurityType
                })),
                payersAcceptance: (0, fieldUtilsLib_1.parseBooleanFieldValue)(searchResult[0].getValue({
                    name: bankingInformation_1.SearchBankingInformationFormulas.PayersAcceptance
                }))
            };
            cnabData.bank = (0, bankEntity_1.getBankById)(cnabData.bankingInformation.bank);
            var termId = searchResult[0].getValue(transaction_1.TransactionFields.Terms);
            cnabData.term = (0, termCustomFieldsEntity_1.getTermCustomFieldsByTerm)(termId);
            var certifiedStatusId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionId)(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified);
            var eDocumentStatus = searchResult[0].getValue({ name: transaction_1.TransactionFields.EDocumentStatus });
            cnabData.transaction = {
                id: invoiceId,
                tranId: searchResult[0].getValue({ name: transaction_1.TransactionFields.TranId }),
                certifiedDocumentNumber: certifiedStatusId == eDocumentStatus
                    ? searchResult[0].getValue({ name: transaction_1.TransactionFields.CertifiedDocumentNumber })
                    : null
            };
            cnabData.customer = {
                id: searchResult[0].getValue({ name: customer_1.CustomerFields.InternalId, join: customer_1.CustomerTable }),
                name: getCustomerName(searchResult[0]),
                federalTaxRegistration: searchResult[0].getValue({
                    name: customer_1.CustomerFields.FederalTaxRegistration,
                    join: customer_1.CustomerTable
                }),
                fullAddress: formatCustomerAddress(searchResult[0].getValue({
                    name: customer_1.CustomerFields.InternalId,
                    join: customer_1.CustomerTable
                }))
            };
            cnabData.subsidiary = {
                name: getSubsidiaryName(searchResult[0]),
                federalTaxRegistration: searchResult[0].getValue({
                    name: subsidiary_1.SubsidiaryFields.FederalTaxRegistration,
                    join: subsidiary_1.SubsidiaryTable
                }),
                fullAddress: formatSubsidiaryAddress(searchResult[0])
            };
            searchResult.forEach(function (result) {
                var installmentNumber = result.getValue({ name: installment_1.SearchInstallmentsFormulas.Installment });
                cnabData.installments.push({
                    invoiceId: invoiceId,
                    installmentNumber: installmentNumber,
                    amount: result.getValue({ name: installment_1.SearchInstallmentsFormulas.ForeignCurrencyAmountRemaining }),
                    dueDate: result.getValue({ name: installment_1.SearchInstallmentsFormulas.DueDateFormula }),
                    status: result.getValue({ name: installment_1.InstallmentFields.Status, join: installment_1.InstallmentRecordType }),
                    paymentMethod: result.getValue({ name: installment_1.SearchInstallmentsFormulas.PaymentMethod }),
                    paymentFileStatus: result.getValue({ name: installment_1.SearchInstallmentsFormulas.PaymentFileStatus }),
                    bankSlipFileId: result.getValue({ name: installment_1.SearchInstallmentsFormulas.BankSlipFileId }),
                    nossoNumero: result.getValue({ name: installment_1.SearchInstallmentsFormulas.NossoNumero }),
                    fine: result.getValue({ name: installment_1.InstallmentFields.Fine, join: installment_1.InstallmentRecordType }),
                    dailyInterest: result.getValue({
                        name: installment_1.InstallmentFields.DailyInterest,
                        join: installment_1.InstallmentRecordType
                    }),
                    salesDiscount: salesDiscountMap["".concat(invoiceId, "-").concat(installmentNumber)] || 0
                });
            });
        }
        return cnabData;
    }
    exports.searchCnabDataByInvoiceId = searchCnabDataByInvoiceId;
    function formatInstallmentAndTransactionIds(installmentsAsString) {
        var fieldValueAsObject = {};
        if (!installmentsAsString)
            return fieldValueAsObject;
        installmentsAsString.split("|").forEach(function (invoiceIdAndInstallmentNumber) {
            var invoiceIdAndInstallmentNumberSplit = invoiceIdAndInstallmentNumber.split("-");
            var invoiceId = Number(invoiceIdAndInstallmentNumberSplit[0]);
            var installmentRef = Number(invoiceIdAndInstallmentNumberSplit[1]);
            if (!fieldValueAsObject.hasOwnProperty(invoiceId)) {
                fieldValueAsObject[invoiceId] = [];
            }
            fieldValueAsObject[invoiceId].push(installmentRef);
        });
        return fieldValueAsObject;
    }
    exports.formatInstallmentAndTransactionIds = formatInstallmentAndTransactionIds;
    function stringifyInstallmentAndTransactionIds(installmentAndTransactionObject) {
        var installmentTransactionArray = [];
        Object.keys(installmentAndTransactionObject).forEach(function (transactionId) {
            installmentAndTransactionObject[transactionId].forEach(function (installmentNumber) {
                installmentTransactionArray.push("".concat(transactionId, "-").concat(installmentNumber));
            });
        });
        return installmentTransactionArray.join("|");
    }
    exports.stringifyInstallmentAndTransactionIds = stringifyInstallmentAndTransactionIds;
    function getCustomerName(result) {
        var firstName = result.getValue({ name: customer_1.CustomerFields.FirstName, join: customer_1.CustomerTable });
        var lastName = result.getValue({ name: customer_1.CustomerFields.LastName, join: customer_1.CustomerTable });
        return (result.getValue({
            name: customer_1.CustomerFields.CompanyName,
            join: customer_1.CustomerTable
        }) || "".concat(firstName, " ").concat(lastName));
    }
    function formatCustomerAddress(id) {
        var customerAddress = (0, customerEntity_1.getCustomerBillingAddress)(id);
        if (customerAddress) {
            var street = customerAddress.street, addressNumber = customerAddress.addressNumber, neighborhood = customerAddress.neighborhood, city = customerAddress.city, zipCode = customerAddress.zipCode;
            return "".concat(street, ", ").concat(addressNumber, " - ").concat(neighborhood, " - ").concat(city, " - ").concat(zipCode);
        }
        return "";
    }
    function getSubsidiaryName(result) {
        return (result.getValue({ name: subsidiary_1.SubsidiaryFields.LegalName, join: subsidiary_1.SubsidiaryTable }) ||
            result.getValue({ name: subsidiary_1.SubsidiaryFields.Name, join: subsidiary_1.SubsidiaryTable }));
    }
    function formatSubsidiaryAddress(result) {
        var street = result.getValue({ name: subsidiary_1.SubsidiaryFields.Address1, join: subsidiary_1.SubsidiaryTable });
        var neighborhood = result.getValue({ name: subsidiary_1.SubsidiaryFields.Address2, join: subsidiary_1.SubsidiaryTable });
        var addressNumber = result.getValue({ name: subsidiary_1.SubsidiaryFields.Address3, join: subsidiary_1.SubsidiaryTable });
        var city = result.getValue({ name: subsidiary_1.SubsidiaryFields.City, join: subsidiary_1.SubsidiaryTable });
        var zipCode = result.getValue({ name: subsidiary_1.SubsidiaryFields.ZipCode, join: subsidiary_1.SubsidiaryTable });
        return "".concat(street, ", ").concat(addressNumber, " - ").concat(neighborhood, " - ").concat(city, " - ").concat(zipCode);
    }
    function updateCnabDeliveryFileWithStatus(cnabDeliveryFileId, status) {
        var _a;
        var cnabDeliveryFileWrapper = new dao_1.RecordWrapper(bankGlSubaccount_1.CnabDeliveryFileRecordType);
        cnabDeliveryFileWrapper.submitFields(cnabDeliveryFileId, [
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.Status,
                value: (_a = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(status)) === null || _a === void 0 ? void 0 : _a.id
            }
        ]);
    }
    exports.updateCnabDeliveryFileWithStatus = updateCnabDeliveryFileWithStatus;
    function updateCnabDeliveryFileGeneratedFile(cnabDeliveryFileId, fileId) {
        var cnabDeliveryFileWrapper = new dao_1.RecordWrapper(bankGlSubaccount_1.CnabDeliveryFileRecordType);
        cnabDeliveryFileWrapper.submitFields(cnabDeliveryFileId, [
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.File,
                value: fileId
            }
        ]);
    }
    exports.updateCnabDeliveryFileGeneratedFile = updateCnabDeliveryFileGeneratedFile;
    var queryCnabDeliveryFileById = function (id) {
        if (id == null)
            return null;
        var Aliases;
        (function (Aliases) {
            Aliases["status"] = "status";
            Aliases["nossoNumero"] = "nossonumero";
            Aliases["bankingInformation"] = "bankinginformation";
            Aliases["deliveryFileFolderId"] = "deliveryfilefolderid";
            Aliases["bankSlipGenerationDisabled"] = "bankslipgenerationdisabled";
            Aliases["purpose"] = "purpose";
            Aliases["standard"] = "standard";
        })(Aliases || (Aliases = {}));
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate, ",\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate, ",\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " AS ").concat(Aliases.status, ",\n            ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.CurrentNossoNumero, " AS ").concat(Aliases.nossoNumero, ",\n            ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Id, " AS ").concat(Aliases.bankingInformation, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileFolderId, " AS ").concat(Aliases.deliveryFileFolderId, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DisableBankSlipGeneration, " AS ").concat(Aliases.bankSlipGenerationDisabled, ",\n            ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, ".").concat(cnabGenerationPurpose_1.CnabGenerationPurposeFields.ScriptId, " AS ").concat(Aliases.purpose, ",\n            ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.ScriptId, " AS ").concat(Aliases.standard, "\n        FROM\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, "\n            JOIN ").concat(cnabStandard_1.CnabStandardCustomList, " ON ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Standard, " =  ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.Id, "\n            JOIN ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, " ON ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, " = ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, "\n            LEFT JOIN ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, " ON ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.GenerationPurpose, " = ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, ".").concat(cnabGenerationPurpose_1.CnabGenerationPurposeFields.Id, "\n            JOIN ").concat(bankingInformation_1.BankingInformationRecordType, " ON ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation, " = ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Id, "\n            JOIN ").concat(bank_1.BankRecordType, " ON ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Bank, " = ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, "\n        WHERE\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.Id],
                subsidiary: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary],
                bankingInformation: {
                    id: queryResult[0][Aliases.bankingInformation],
                    currentNossoNumero: queryResult[0][Aliases.nossoNumero],
                    bank: {
                        banksSlipGenerationDisabled: queryResult[0][Aliases.bankSlipGenerationDisabled] === "T",
                        deliveryFileFolderId: queryResult[0][Aliases.deliveryFileFolderId]
                    }
                },
                totalAmount: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount],
                status: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.Status],
                installmentAndTransactionIds: formatInstallmentAndTransactionIds(queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds]),
                paymentData: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData],
                fileLayout: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout],
                startDate: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate],
                endDate: queryResult[0][cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate],
                cnabStandard: queryResult[0][Aliases.standard],
                generationPurpose: queryResult[0][Aliases.purpose]
            };
        }
        return null;
    };
    exports.queryCnabDeliveryFileById = queryCnabDeliveryFileById;
    var queryPendingCnabDeliveryFileRequests = function () {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds, "\n        FROM\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, " (NOLOCK) \n        INNER JOIN\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, " (NOLOCK) ON ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, "\n        WHERE\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " IN (\n                '").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingGeneration, "', \n                '").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingBankSlips, "', \n                '").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingCNABFile, "'\n            )\n    ");
        var pendingRequests = queryWrapper.runSuiteQL(sql);
        return pendingRequests.reduce(function (previous, current) {
            return tslib_1.__spreadArray(tslib_1.__spreadArray([], previous, true), (0, exports.formatInstallmentsAndTransaction)(current[cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds]), true);
        }, []);
    };
    exports.queryPendingCnabDeliveryFileRequests = queryPendingCnabDeliveryFileRequests;
    var queryCnabDeliveryFileStatusById = function (id) {
        if (id == null)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var status = null;
        var sql = "\n        SELECT\n            ".concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Name, " as statusname,\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " as statusid,\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " as statusscriptid,\n        FROM\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, " (NOLOCK) \n        INNER JOIN\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, " (NOLOCK) ON ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, "\n        WHERE\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            status = {
                name: queryResult[0]["statusname"],
                id: queryResult[0]["statusid"],
                scriptId: queryResult[0]["statusscriptid"]
            };
        }
        return status;
    };
    exports.queryCnabDeliveryFileStatusById = queryCnabDeliveryFileStatusById;
    var queryCnabDeliveryFileDataLogById = function (cnabDeliveryFileId) {
        if (cnabDeliveryFileId == null)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var data = null;
        var sql = "\n        SELECT\n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Name, " AS bank,\n            ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.ScriptId, " AS standard,\n            ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, ".").concat(cnabGenerationPurpose_1.CnabGenerationPurposeFields.ScriptId, " AS purpose,\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, " AS subsidiary,\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds, " AS installments,\n            ").concat(fileLayout_1.FileLayoutRecordType, ".").concat(bankingInformation_1.FileLayoutFields.Name, " AS layout,\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " as status\n        FROM\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, "\n            JOIN ").concat(bankingInformation_1.BankingInformationRecordType, " ON ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation, "\n            JOIN ").concat(bank_1.BankRecordType, " ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Bank, "\n            JOIN ").concat(cnabStandard_1.CnabStandardCustomList, " ON ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Standard, "\n            JOIN ").concat(subsidiary_1.SubsidiaryTable, " ON ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary, "\n            LEFT JOIN ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, " ON ").concat(cnabGenerationPurpose_1.CnabGenerationPurposeCustomList, ".").concat(cnabGenerationPurpose_1.CnabGenerationPurposeFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.GenerationPurpose, "\n            JOIN ").concat(fileLayout_1.FileLayoutRecordType, " ON ").concat(fileLayout_1.FileLayoutRecordType, ".").concat(bankingInformation_1.FileLayoutFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout, "\n            JOIN ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, " ON ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, ".").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Status, "\n        WHERE\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(cnabDeliveryFile_1.CnabDeliveryFileFields.Id, " = ").concat(cnabDeliveryFileId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            data = {
                bank: queryResult[0]["bank"],
                standard: queryResult[0]["standard"],
                purpose: queryResult[0]["purpose"],
                subsidiary: queryResult[0]["subsidiary"],
                installmentsCount: queryResult[0]["installments"].split("|").length,
                layout: queryResult[0]["layout"],
                status: queryResult[0]["status"]
            };
        }
        return data;
    };
    exports.queryCnabDeliveryFileDataLogById = queryCnabDeliveryFileDataLogById;
    var formatInstallmentsAndTransaction = function (installmentsAndTransaction) {
        if (installmentsAndTransaction === "")
            return [];
        return installmentsAndTransaction === null || installmentsAndTransaction === void 0 ? void 0 : installmentsAndTransaction.split("|").map(function (transaction) { return transaction.replace("-", "|"); });
    };
    exports.formatInstallmentsAndTransaction = formatInstallmentsAndTransaction;
    var getInstallmentTransactionSpecificValues = function (transactionType) {
        var _a;
        var mapping = (_a = {},
            _a[transaction_1.TransactionTypes.Invoice] = { installmentTable: installment_1.InvoiceInstallmentTable, installmentTransactionColumn: transactionType },
            _a[transaction_1.TransactionTypes.VendorBill] = { installmentTable: installment_1.VendorBillInstallmentTable, installmentTransactionColumn: transactionType },
            _a);
        if (!mapping[transactionType])
            throw new customError_1.CustomError("No mapping found", "No installment record values found for transaction type: " + transactionType);
        return mapping[transactionType];
    };
    exports.getInstallmentTransactionSpecificValues = getInstallmentTransactionSpecificValues;
});
