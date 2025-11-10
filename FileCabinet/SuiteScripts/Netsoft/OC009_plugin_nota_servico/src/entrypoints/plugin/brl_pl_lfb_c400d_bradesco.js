/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../const/translationKeys", "../../types/transaction", "../../entity/bankingInformationEntity", "../../lib/cnabLogLib", "../../lib/stringFormatterLib", "../../lib/roundingLib", "../../translator/translator", "../../lib/cnabUtilsLib", "../../lib/datetimeLib", "../../lib/cnabPluginLib", "../../entity/cnabDeliveryFileEntity", "../../entity/salesDiscountEntity", "../../dao/cnabDeliveryFileDAO", "../../types/cnabDeliveryFileStatus", "../../types/customer", "../../types/installment", "../../types/cnabStandard"], function (require, exports, translationKeys_1, transaction_1, bankingInformationEntity_1, cnabLogLib_1, stringFormatterLib_1, roundingLib_1, translator_1, cnabUtilsLib_1, datetimeLib_1, cnabPluginLib_1, cnabDeliveryFileEntity_1, salesDiscountEntity_1, cnabDeliveryFileDAO_1, cnabDeliveryFileStatus_1, customer_1, installment_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBeneficiaryCompanyIdentification = exports.customizeSearch = exports.afterSaveOutputFile = exports.beforeSaveOutputFile = exports.processSourceFailure = exports.processSourceData = exports.getPendingRequestFailure = exports.afterGetPendingRequest = void 0;
    var Sources;
    (function (Sources) {
        Sources["FILE_HEADER_0"] = "0";
        Sources["FILE_DETAIL_1"] = "1";
    })(Sources || (Sources = {}));
    var FormulaFieldsEnum;
    (function (FormulaFieldsEnum) {
        FormulaFieldsEnum["DUE_DATE"] = "formulatext";
        FormulaFieldsEnum["ACCOUNT_NUMBER"] = "formulatext_1";
        FormulaFieldsEnum["ACCOUNT_CHECK_DIGIT"] = "formulatext_2";
        FormulaFieldsEnum["BRANCH_NUMBER"] = "formulatext_3";
        FormulaFieldsEnum["BRANCH_CHECK_DIGIT"] = "formulatext_4";
        FormulaFieldsEnum["PAYERS_ACCEPTANCE"] = "formulatext_5";
        FormulaFieldsEnum["BENEFICIARY_CODE"] = "formulatext_6";
        FormulaFieldsEnum["DAYS_UNTIL_PROTEST"] = "formulatext_7";
        FormulaFieldsEnum["GRACE_PERIOD_DAYS"] = "formulatext_8";
        FormulaFieldsEnum["BILLING_PORTFOLIO_VARIATION"] = "formulatext_9";
        FormulaFieldsEnum["DELIVERY_FILE_NUMBER"] = "formulatext_10";
        FormulaFieldsEnum["BANK_SLIP_ISSUE_DATE"] = "formulatext_11";
        FormulaFieldsEnum["DEADLINE_FOR_GRANTING_DISCOUNT"] = "formulatext_12";
        FormulaFieldsEnum["INTEREST_DATE"] = "formulatext_13";
        FormulaFieldsEnum["FINE_DATE"] = "formulatext_14";
    })(FormulaFieldsEnum || (FormulaFieldsEnum = {}));
    var EntityRegistrationTypeEnum;
    (function (EntityRegistrationTypeEnum) {
        EntityRegistrationTypeEnum["CPF"] = "01";
        EntityRegistrationTypeEnum["CNPJ"] = "02";
    })(EntityRegistrationTypeEnum || (EntityRegistrationTypeEnum = {}));
    var FineType;
    (function (FineType) {
        FineType["WITHOUT_FINE"] = "0";
        FineType["WITH_FINE"] = "2";
    })(FineType || (FineType = {}));
    function afterGetPendingRequest(request) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile);
    }
    exports.afterGetPendingRequest = afterGetPendingRequest;
    function getPendingRequestFailure(context) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(context.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.getPendingRequestFailure = getPendingRequestFailure;
    function processSourceData(source, request, data) {
        var returnData = data;
        if (source.code === Sources.FILE_HEADER_0) {
            (0, bankingInformationEntity_1.incrementCnabDeliveryFileNumber)(cnabStandard_1.CnabStandardValues.CNAB400, request.requestParams.bankingInformationId);
        }
        if (source.code === Sources.FILE_DETAIL_1) {
            var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(request.sourceRecordId);
            var transactionIds = Object.keys((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds));
            var salesDiscountMap = (0, salesDiscountEntity_1.getSalesDiscountMappingByTransactionIds)(transactionIds);
            return handleFileDetail1(data, request, cnabDeliveryFile, salesDiscountMap);
        }
        return returnData;
    }
    exports.processSourceData = processSourceData;
    function processSourceFailure(_source, request, errorMessage) {
        (0, cnabLogLib_1.createDeliveryFileLogRecord)({
            cnabFileId: Number(request.sourceRecordId),
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_UNEXPECTED_ERROR_MSG, [errorMessage])
        });
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.processSourceFailure = processSourceFailure;
    function beforeSaveOutputFile(fileName, requestFolderId, outputFileContents) {
        var fileProcessingRequestId = fileName.split("_")[0].slice(-2);
        var bradescoFileName = "CB".concat((0, datetimeLib_1.getTodayDateAsDD)()).concat((0, datetimeLib_1.getTodayMonthAsMM)()).concat(fileProcessingRequestId, ".REM");
        return {
            fileName: bradescoFileName,
            requestFolderId: requestFolderId,
            outputFileContents: (0, cnabUtilsLib_1.replaceLfLineBreakToCrLf)(outputFileContents)
        };
    }
    exports.beforeSaveOutputFile = beforeSaveOutputFile;
    function afterSaveOutputFile(fileId, request) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileGeneratedFile)(Number(request.sourceRecordId), Number(fileId));
        var deliveryFileStatus = cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated;
        if (request.requestParams.isPartial) {
            deliveryFileStatus = cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated;
            (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                cnabFileId: Number(request.sourceRecordId),
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_QUANTIFIED_FAILED_BANK_SLIPS_LOG_MSG, [
                    request.requestParams.generatedBankSlipQty,
                    request.requestParams.processedQty
                ])
            });
        }
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), deliveryFileStatus);
    }
    exports.afterSaveOutputFile = afterSaveOutputFile;
    function customizeSearch(source, request, sourceSearch) {
        if (source.code === Sources.FILE_DETAIL_1 && sourceSearch) {
            (0, cnabUtilsLib_1.customizeCnab400SavedSearch)(request, sourceSearch);
        }
        return sourceSearch;
    }
    exports.customizeSearch = customizeSearch;
    function handleFileDetail1(data, request, cnabDeliveryFile, salesDiscountMap) {
        var _a;
        var bankingInformationRelatedRecords = (0, bankingInformationEntity_1.getBankingInformationRelatedRecords)((_a = request.requestParams) === null || _a === void 0 ? void 0 : _a.bankingInformationId);
        if (data.length > 0) {
            data.forEach(function (row) {
                var _a, _b, _c, _d;
                var installmentNumber = getInstallmentNumber(row);
                var installmentKey = "".concat(row[transaction_1.TransactionStandardFields.Id], "-").concat(installmentNumber);
                var installment = (0, cnabUtilsLib_1.getCnab400SavedSearchExtraColumns)(row, salesDiscountMap, installmentKey);
                row["installmentKey"] = installmentKey;
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)] = (0, cnabUtilsLib_1.addSalesDiscountToAmount)(installment.amount, installment.salesDiscount);
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumero)] = installment.nossoNumero;
                row["billingDocumentIdentification"] = installmentKey;
                row["remittanceOccurrenceCode"] = (0, cnabUtilsLib_1.getRemittanceOccurrenceCodeByGenerationPurpose)(cnabDeliveryFile.generationPurpose);
                row["dueDate"] = (0, cnabUtilsLib_1.getDueDate)(row, cnabDeliveryFile);
                row["bankSecurityType"] = ((_a = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.bankSecurityType) === null || _a === void 0 ? void 0 : _a.code) || "";
                row["bankSlipIssueDate"] = row[FormulaFieldsEnum.BANK_SLIP_ISSUE_DATE];
                row["firstBillingInstruction"] = ((_b = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.firstBillingInstruction) === null || _b === void 0 ? void 0 : _b.code) || "";
                row["secondBillingInstruction"] = ((_c = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.secondBillingInstruction) === null || _c === void 0 ? void 0 : _c.code) || "";
                row["dailyInterestValue"] = multiplyValueByPercent(installment.amount, installment.dailyInterest);
                row["deadlineForGrantingDiscount"] = installment.salesDiscount ? (0, cnabUtilsLib_1.getDeadlineForGrantingDiscountDate)(row, cnabDeliveryFile) : "";
                row["payerRegistrationType"] = getPayerRegistrationType(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]);
                row["payerRegistrationNumber"] = (0, stringFormatterLib_1.removeFormatting)(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration)] || "");
                row["payerAddress"] = formatPayerAddress(row);
                row["payerName"] = getPayerName(row);
                row["beneficiaryCompanyIdentification"] = getBeneficiaryCompanyIdentification(row, bankingInformationRelatedRecords.billingPortfolio);
                row["fineType"] = installment.fine ? FineType.WITH_FINE : FineType.WITHOUT_FINE;
                row["finePercent"] = (0, cnabPluginLib_1.formatDecimalNumberWithOnlyDigits)(installment.fine);
                row["numberDigitConference"] = (0, cnabUtilsLib_1.generateNumberDigitConferenceBradesco)(installment.nossoNumero, bankingInformationRelatedRecords.billingPortfolio.code);
                row["currentDeliveryFile"] = row[FormulaFieldsEnum.DELIVERY_FILE_NUMBER];
                row["salesDiscount"] = (_d = installment.salesDiscount) === null || _d === void 0 ? void 0 : _d.toFixed(2);
            });
        }
        return data;
    }
    function getPayerRegistrationType(isPerson) {
        return isPerson ? EntityRegistrationTypeEnum.CPF : EntityRegistrationTypeEnum.CNPJ;
    }
    function getPayerName(row) {
        var payerName;
        if (row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]) {
            payerName = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName)].concat(" ", row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.LastName)]);
        }
        else {
            payerName = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName)];
        }
        return payerName;
    }
    function formatPayerAddress(row) {
        var customerAddress1 = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillingAddress1)];
        var customerAddress2 = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillingAddress2)];
        var customerAddress3 = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillingAddress3)];
        var city = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillCity)];
        return "".concat(customerAddress1, ", ").concat(customerAddress3, " ").concat(customerAddress2, " ").concat(city);
    }
    function multiplyValueByPercent(value, percent) {
        var result = (0, roundingLib_1.roundEven)((0, roundingLib_1.multiply)(value, (0, roundingLib_1.divide)(percent, 100)), 2);
        return String(result.toFixed(2)).replace(".", "");
    }
    function getBeneficiaryCompanyIdentification(row, billingPortfolio) {
        var _a, _b, _c, _d;
        var billingPorfolioCode = billingPortfolio.code ? (0, stringFormatterLib_1.padStart)((_a = billingPortfolio.code) === null || _a === void 0 ? void 0 : _a.substring(0, 3), "0", 3) : "000";
        var branchNumber = (0, stringFormatterLib_1.padStart)((_b = row[FormulaFieldsEnum.BRANCH_NUMBER]) === null || _b === void 0 ? void 0 : _b.substring(0, 5), "0", 5);
        var accountNumber = (0, stringFormatterLib_1.padStart)((_c = row[FormulaFieldsEnum.ACCOUNT_NUMBER]) === null || _c === void 0 ? void 0 : _c.substring(0, 7), "0", 7);
        var accountDigit = (_d = row[FormulaFieldsEnum.ACCOUNT_CHECK_DIGIT]) === null || _d === void 0 ? void 0 : _d.substring(0, 1);
        return "0".concat(billingPorfolioCode).concat(branchNumber).concat(accountNumber).concat(accountDigit);
    }
    exports.getBeneficiaryCompanyIdentification = getBeneficiaryCompanyIdentification;
    function getInstallmentNumber(row) {
        return row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber)] || installment_1.DefaultInstallmentNumber;
    }
});
