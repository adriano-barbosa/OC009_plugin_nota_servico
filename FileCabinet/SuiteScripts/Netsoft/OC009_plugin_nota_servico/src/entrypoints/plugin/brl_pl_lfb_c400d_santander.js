/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../const/translationKeys", "../../dao/cnabDeliveryFileDAO", "../../entity/bankingInformationEntity", "../../lib/cnabLogLib", "../../lib/stringFormatterLib", "../../translator/translator", "../../lib/cnabUtilsLib", "../../lib/roundingLib", "../../lib/cnabPluginLib", "../../entity/cnabDeliveryFileEntity", "../../entity/salesDiscountEntity", "../../types/transaction", "../../types/cnabDeliveryFileStatus", "../../types/customer", "../../types/installment", "../../types/subsidiary"], function (require, exports, translationKeys_1, cnabDeliveryFileDAO_1, bankingInformationEntity_1, cnabLogLib_1, stringFormatterLib_1, translator_1, cnabUtilsLib_1, roundingLib_1, cnabPluginLib_1, cnabDeliveryFileEntity_1, salesDiscountEntity_1, transaction_1, cnabDeliveryFileStatus_1, customer_1, installment_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSubsidiaryRegistrationType = exports.getAccountComplement = exports.getAccountComplementIdentifier = exports.customizeSearch = exports.afterSaveOutputFile = exports.beforeSaveOutputFile = exports.processSourceFailure = exports.processSourceData = exports.getPendingRequestFailure = exports.afterGetPendingRequest = void 0;
    var Sources;
    (function (Sources) {
        Sources["FILE_DETAIL_1"] = "1";
        Sources["FILE_TRAILER_9"] = "9";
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
        FormulaFieldsEnum["DAYS_UNITL_FINE"] = "formulatext_15";
    })(FormulaFieldsEnum || (FormulaFieldsEnum = {}));
    var EntityRegistrationTypeEnum;
    (function (EntityRegistrationTypeEnum) {
        EntityRegistrationTypeEnum["CPF"] = "01";
        EntityRegistrationTypeEnum["CNPJ"] = "02";
    })(EntityRegistrationTypeEnum || (EntityRegistrationTypeEnum = {}));
    var FineType;
    (function (FineType) {
        FineType["WITHOUT_FINE"] = "0";
        FineType["WITH_FINE"] = "4";
    })(FineType || (FineType = {}));
    var CPF_LENGTH_WITH_SYMBOLS = 14;
    var CNPJ_LENGTH_WITH_SYMBOLS = 18;
    var SUBSIDIARY_ACCOUNT_MAX_LENGTH = 8;
    var DAYS_UNTIL_PROTEST_CODE = "06";
    var InstallmentAmount;
    (function (InstallmentAmount) {
        InstallmentAmount[InstallmentAmount["INIT_POSITON"] = 127] = "INIT_POSITON";
        InstallmentAmount[InstallmentAmount["END_POSITON"] = 139] = "END_POSITON";
        InstallmentAmount[InstallmentAmount["LENGTH"] = 13] = "LENGTH";
    })(InstallmentAmount || (InstallmentAmount = {}));
    var InstallmentQuantity;
    (function (InstallmentQuantity) {
        InstallmentQuantity[InstallmentQuantity["LENGTH"] = 6] = "LENGTH";
    })(InstallmentQuantity || (InstallmentQuantity = {}));
    var TrailerPlaceHolders;
    (function (TrailerPlaceHolders) {
        TrailerPlaceHolders["InstallmentsQuantity"] = "{INSTALLMENTS_QUANTITY}";
        TrailerPlaceHolders["InstallmentsAmount"] = "{INSTALLMENTS_AMOUNT}";
    })(TrailerPlaceHolders || (TrailerPlaceHolders = {}));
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
        if (source.code === Sources.FILE_DETAIL_1) {
            var transactionIds = Object.keys((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds));
            var salesDiscountMap = (0, salesDiscountEntity_1.getSalesDiscountMappingByTransactionIds)(transactionIds);
            return handleFileDetail1(data, request, salesDiscountMap);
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
        return {
            fileName: (0, cnabUtilsLib_1.formatCnabDeliveryFileName)(fileName),
            requestFolderId: requestFolderId,
            outputFileContents: (0, cnabUtilsLib_1.replaceLfLineBreakToCrLf)(replaceTrailerPlaceHolders(outputFileContents))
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
    function replaceTrailerPlaceHolders(outputFileContents) {
        var rows = outputFileContents.split("\n");
        var installmentsAmount = 0;
        // The count must consider the header and trailer as part of the quantity of documents.
        var installmentsQuantity = 2;
        rows.forEach(function (row) {
            if (isSectionDetail(row)) {
                installmentsQuantity++;
                installmentsAmount = (0, roundingLib_1.sum)(installmentsAmount, getInstallmentAmount(row));
            }
        });
        outputFileContents = outputFileContents.replace(TrailerPlaceHolders.InstallmentsQuantity, (0, stringFormatterLib_1.padStart)(installmentsQuantity.toString(), "0", InstallmentQuantity.LENGTH));
        outputFileContents = outputFileContents.replace(TrailerPlaceHolders.InstallmentsAmount, (0, stringFormatterLib_1.padStart)(installmentsAmount.toString(), "0", InstallmentAmount.LENGTH));
        return outputFileContents;
    }
    function isSectionDetail(row) {
        return row.substring(0, 1) === Sources.FILE_DETAIL_1;
    }
    function getInstallmentAmount(row) {
        return Number(row.substring(InstallmentAmount.INIT_POSITON - 1, InstallmentAmount.END_POSITON));
    }
    function handleFileDetail1(data, request, salesDiscountMap) {
        var _a;
        var bankingInformationRelatedRecords = (0, bankingInformationEntity_1.getBankingInformationRelatedRecords)((_a = request.requestParams) === null || _a === void 0 ? void 0 : _a.bankingInformationId);
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(request.sourceRecordId);
        if (data.length > 0) {
            data.forEach(function (row) {
                var _a, _b, _c;
                var installmentNumber = getInstallmentNumber(row);
                var installmentKey = "".concat(row[transaction_1.TransactionStandardFields.Id], "-").concat(installmentNumber);
                var fineDate = (0, cnabUtilsLib_1.getFineDate)(row, cnabDeliveryFile);
                var installment = (0, cnabUtilsLib_1.getCnab400SavedSearchExtraColumns)(row, salesDiscountMap, installmentKey);
                row["installmentKey"] = installmentKey;
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)] = (0, cnabUtilsLib_1.addSalesDiscountToAmount)(installment.amount, installment.salesDiscount);
                row["nossoNumeroWithDAC"] = installment.nossoNumero + installment.nossoNumeroDV;
                row["dailyInterestValue"] = multiplyValueByPercent(installment.amount, installment.dailyInterest);
                row["remittanceOccurrenceCode"] = (0, cnabUtilsLib_1.getRemittanceOccurrenceCodeByGenerationPurpose)(cnabDeliveryFile.generationPurpose);
                row["dueDate"] = (0, cnabUtilsLib_1.getDueDate)(row, cnabDeliveryFile);
                row["payerRegistrationType"] = getPayerRegistrationType(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]);
                row["payerRegistrationNumber"] = (0, stringFormatterLib_1.removeFormatting)(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration)] || "");
                row["payerName"] = getPayerName(row);
                row["firstBillingInstruction"] = ((_a = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.firstBillingInstruction) === null || _a === void 0 ? void 0 : _a.code) || "";
                row["secondBillingInstruction"] = ((_b = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.secondBillingInstruction) === null || _b === void 0 ? void 0 : _b.code) || "";
                row["subsidiaryRegistrationType"] = getSubsidiaryRegistrationType(row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)]);
                row["subsidiaryRegistrationNumber"] = (0, stringFormatterLib_1.removeFormatting)(row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)] || "");
                row["branchNumber"] = getBranchNumber(row);
                row["accountNumber"] = getAccountNumber(row);
                row["accountComplementIdentifier"] = getAccountComplementIdentifier(row);
                row["accountComplement"] = getAccountComplement(row);
                row["fineType"] = installment.fine ? FineType.WITH_FINE : FineType.WITHOUT_FINE;
                row["finePercent"] = (0, cnabPluginLib_1.formatDecimalNumberWithOnlyDigits)(installment.fine);
                row["daysUntilFine"] = formatFineDateToDDMMYY(fineDate);
                row["deadlineForGrantingDiscount"] = (0, cnabUtilsLib_1.getDeadlineForGrantingDiscountDate)(row, cnabDeliveryFile);
                row["billingPortfolioCode"] = bankingInformationRelatedRecords.billingPortfolio.code;
                row["securityTypeCode"] = bankingInformationRelatedRecords.bankSecurityType.code;
                row["billingDocumentIdentification"] = installmentKey;
                row["bankSlipIssueDate"] = row[FormulaFieldsEnum.BANK_SLIP_ISSUE_DATE];
                row["daysUntilProtest"] = getDaysUntilProtest(row, bankingInformationRelatedRecords);
                row["salesDiscount"] = (_c = installment.salesDiscount) === null || _c === void 0 ? void 0 : _c.toFixed(2);
            });
        }
        return data;
    }
    function formatFineDateToDDMMYY(date) {
        return "".concat(date.substring(0, 2)).concat(date.substring(2, 4)).concat(date.slice(-2));
    }
    function getDaysUntilProtest(row, bankingInformationRelatedRecords) {
        return bankingInformationRelatedRecords.firstBillingInstruction.code === DAYS_UNTIL_PROTEST_CODE ||
            bankingInformationRelatedRecords.secondBillingInstruction.code === DAYS_UNTIL_PROTEST_CODE
            ? row[FormulaFieldsEnum.DAYS_UNTIL_PROTEST]
            : "";
    }
    function getBranchNumber(row) {
        return "".concat(row[FormulaFieldsEnum.BRANCH_NUMBER]).concat(row[FormulaFieldsEnum.BRANCH_CHECK_DIGIT]);
    }
    function formatAccountNumber(row) {
        return "".concat(row[FormulaFieldsEnum.ACCOUNT_NUMBER], "-").concat(row[FormulaFieldsEnum.ACCOUNT_CHECK_DIGIT]);
    }
    function getAccountNumber(row) {
        var subsidiaryAccount = formatAccountNumber(row);
        return subsidiaryAccount.length > SUBSIDIARY_ACCOUNT_MAX_LENGTH ? subsidiaryAccount.substring(0, 8) : subsidiaryAccount;
    }
    function getAccountComplementIdentifier(row) {
        var subsidiaryAccount = formatAccountNumber(row);
        return subsidiaryAccount.length > SUBSIDIARY_ACCOUNT_MAX_LENGTH ? "I" : " ";
    }
    exports.getAccountComplementIdentifier = getAccountComplementIdentifier;
    function getAccountComplement(row) {
        var subsidiaryAccount = formatAccountNumber(row);
        return subsidiaryAccount.length > SUBSIDIARY_ACCOUNT_MAX_LENGTH ? subsidiaryAccount.replace("-", "").slice(-2) : " ";
    }
    exports.getAccountComplement = getAccountComplement;
    function getSubsidiaryRegistrationType(federalTaxRegistration) {
        var registrationType = "";
        if (federalTaxRegistration.length === CPF_LENGTH_WITH_SYMBOLS) {
            registrationType = EntityRegistrationTypeEnum.CPF;
        }
        else if (federalTaxRegistration.length === CNPJ_LENGTH_WITH_SYMBOLS) {
            registrationType = EntityRegistrationTypeEnum.CNPJ;
        }
        return registrationType;
    }
    exports.getSubsidiaryRegistrationType = getSubsidiaryRegistrationType;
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
    function getInstallmentNumber(row) {
        return row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber)] || installment_1.DefaultInstallmentNumber;
    }
    function multiplyValueByPercent(value, percent) {
        var result = (0, roundingLib_1.roundEven)((0, roundingLib_1.multiply)(value, (0, roundingLib_1.divide)(percent, 100)), 2);
        return String(result.toFixed(2)).replace(".", "");
    }
});
