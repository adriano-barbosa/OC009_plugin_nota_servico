/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../const/translationKeys", "../../dao/cnabDeliveryFileDAO", "../../types/transaction", "../../entity/bankingInformationEntity", "../../lib/cnabLogLib", "../../lib/stringFormatterLib", "../../lib/roundingLib", "../../translator/translator", "../../lib/cnabUtilsLib", "../../entity/cnabDeliveryFileEntity", "../../entity/salesDiscountEntity", "../../types/cnabDeliveryFileStatus", "../../types/customer", "../../types/installment", "../../types/subsidiary"], function (require, exports, translationKeys_1, cnabDeliveryFileDAO_1, transaction_1, bankingInformationEntity_1, cnabLogLib_1, stringFormatterLib_1, roundingLib_1, translator_1, cnabUtilsLib_1, cnabDeliveryFileEntity_1, salesDiscountEntity_1, cnabDeliveryFileStatus_1, customer_1, installment_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBeneficiaryRegistrationType = exports.beforeSaveOutputFile = exports.customizeSearch = exports.afterSaveOutputFile = exports.processSourceFailure = exports.processSourceData = exports.getPendingRequestFailure = exports.afterGetPendingRequest = void 0;
    var Sources;
    (function (Sources) {
        Sources["FILE_DETAIL_1"] = "1";
        Sources["FILE_DETAIL_2"] = "2";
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
    var TitleStatus;
    (function (TitleStatus) {
        TitleStatus["ACCEPTED"] = "A";
        TitleStatus["NOT_ACCEPTED"] = "N";
    })(TitleStatus || (TitleStatus = {}));
    var EntityRegistrationTypeEnum;
    (function (EntityRegistrationTypeEnum) {
        EntityRegistrationTypeEnum["CPF"] = "01";
        EntityRegistrationTypeEnum["CNPJ"] = "02";
    })(EntityRegistrationTypeEnum || (EntityRegistrationTypeEnum = {}));
    // Defined by PM while we don't have the appropriate fields in billing portfolio custom records
    var DefaultBillingPortfolio = {
        code: "I",
        type: "D"
    };
    var DEFAULT_COLLECTION_BRANCH = "00000";
    var CPF_LENGTH_WITH_SYMBOLS = 14;
    var CNPJ_LENGTH_WITH_SYMBOLS = 18;
    function afterGetPendingRequest(request) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile);
    }
    exports.afterGetPendingRequest = afterGetPendingRequest;
    function getPendingRequestFailure(context) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(context.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.getPendingRequestFailure = getPendingRequestFailure;
    function processSourceData(source, request, data) {
        var _a;
        var returnData = data;
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(request.sourceRecordId);
        var bankingInformationRelatedRecords = (0, bankingInformationEntity_1.getBankingInformationRelatedRecords)((_a = request.requestParams) === null || _a === void 0 ? void 0 : _a.bankingInformationId);
        if (source.code === Sources.FILE_DETAIL_1) {
            var transactionIds = Object.keys((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds));
            var salesDiscountMap = (0, salesDiscountEntity_1.getSalesDiscountMappingByTransactionIds)(transactionIds);
            return handleFileDetail1({
                data: data,
                cnabDeliveryFile: cnabDeliveryFile,
                bankingInformationRelatedRecords: bankingInformationRelatedRecords,
                salesDiscountMap: salesDiscountMap
            });
        }
        if (source.code === Sources.FILE_DETAIL_2) {
            return handleFileDetail2({ data: data, cnabDeliveryFile: cnabDeliveryFile });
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
    function beforeSaveOutputFile(fileName, requestFolderId, outputFileContents) {
        return {
            fileName: (0, cnabUtilsLib_1.formatCnabDeliveryFileName)(fileName),
            requestFolderId: requestFolderId,
            outputFileContents: (0, cnabUtilsLib_1.replaceLfLineBreakToCrLf)(outputFileContents)
        };
    }
    exports.beforeSaveOutputFile = beforeSaveOutputFile;
    function handleFileDetail1(context) {
        var data = context.data, cnabDeliveryFile = context.cnabDeliveryFile, bankingInformationRelatedRecords = context.bankingInformationRelatedRecords, salesDiscountMap = context.salesDiscountMap;
        if (data.length > 0) {
            data.forEach(function (row) {
                var _a, _b, _c, _d, _e;
                var installmentNumber = getInstallmentNumber(row);
                var installmentKey = "".concat(row[transaction_1.TransactionStandardFields.Id], "-").concat(installmentNumber);
                var installment = (0, cnabUtilsLib_1.getCnab400SavedSearchExtraColumns)(row, salesDiscountMap, installmentKey);
                row["installmentKey"] = installmentKey;
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)] = (0, cnabUtilsLib_1.addSalesDiscountToAmount)(installment.amount, installment.salesDiscount);
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine)] = installment.fine;
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.NossoNumero)] = installment.nossoNumero;
                row["beneficiaryRegistrationType"] = getBeneficiaryRegistrationType(row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)]);
                row["beneficiaryRegistrationNumber"] = (0, stringFormatterLib_1.removeFormatting)(row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)] || "");
                row["billingDocumentIdentification"] = installmentKey;
                row["billingPortfolioNumber"] = (_a = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.billingPortfolio) === null || _a === void 0 ? void 0 : _a.code;
                row["billingPortfolioCode"] = DefaultBillingPortfolio.code;
                row["remittanceOccurrenceCode"] = (0, cnabUtilsLib_1.getRemittanceOccurrenceCodeByGenerationPurpose)(cnabDeliveryFile.generationPurpose);
                row["dueDate"] = (0, cnabUtilsLib_1.getDueDate)(row, cnabDeliveryFile);
                row["billingDocumentNumber"] = "".concat(row[transaction_1.TransactionStandardFields.TransactionId], "-").concat(installmentNumber);
                row["branchNumber"] = row[FormulaFieldsEnum.BRANCH_NUMBER];
                row["accountNumber"] = row[FormulaFieldsEnum.ACCOUNT_NUMBER];
                row["accountCheckDigit"] = row[FormulaFieldsEnum.ACCOUNT_CHECK_DIGIT];
                row["collectionBranch"] = DEFAULT_COLLECTION_BRANCH;
                row["bankSecurityType"] = ((_b = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.bankSecurityType) === null || _b === void 0 ? void 0 : _b.code) || "";
                row["isBankSecurityAccepted"] = row[FormulaFieldsEnum.PAYERS_ACCEPTANCE] == "T" ? TitleStatus.ACCEPTED : TitleStatus.NOT_ACCEPTED;
                row["bankSlipIssueDate"] = row[FormulaFieldsEnum.BANK_SLIP_ISSUE_DATE];
                row["firstBillingInstruction"] = ((_c = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.firstBillingInstruction) === null || _c === void 0 ? void 0 : _c.code) || "";
                row["secondBillingInstruction"] = ((_d = bankingInformationRelatedRecords === null || bankingInformationRelatedRecords === void 0 ? void 0 : bankingInformationRelatedRecords.secondBillingInstruction) === null || _d === void 0 ? void 0 : _d.code) || "";
                row["dailyInterestValue"] = multiplyValueByPercent(installment.amount, installment.dailyInterest);
                row["deadlineForGrantingDiscount"] = (0, cnabUtilsLib_1.getDeadlineForGrantingDiscountDate)(row, cnabDeliveryFile);
                row["payerRegistrationType"] = getPayerRegistrationType(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]);
                row["payerRegistrationNumber"] = (0, stringFormatterLib_1.removeFormatting)(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FederalTaxRegistration)] || "");
                row["payerAddress"] = formatPayerAddress(row);
                row["payerName"] = getPayerName(row);
                row["payerCity"] = (0, cnabUtilsLib_1.removeStateFromCityName)(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillCity)]);
                row["interestDate"] = (0, cnabUtilsLib_1.getInterestDate)(row, cnabDeliveryFile);
                row["salesDiscount"] = (_e = installment.salesDiscount) === null || _e === void 0 ? void 0 : _e.toFixed(2);
            });
        }
        return data;
    }
    function handleFileDetail2(context) {
        var data = context.data, cnabDeliveryFile = context.cnabDeliveryFile;
        if (data.length > 0) {
            data.forEach(function (row) {
                row["fineDate"] = (0, cnabUtilsLib_1.getFineDate)(row, cnabDeliveryFile);
                row["fineValue"] = multiplyValueByPercent(Number(row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)]), row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.Fine)]);
            });
        }
        return data;
    }
    function getBeneficiaryRegistrationType(federalTaxRegistration) {
        var beneficiaryRegistrationType = "";
        if (federalTaxRegistration.length === CPF_LENGTH_WITH_SYMBOLS) {
            beneficiaryRegistrationType = EntityRegistrationTypeEnum.CPF;
        }
        else if (federalTaxRegistration.length === CNPJ_LENGTH_WITH_SYMBOLS) {
            beneficiaryRegistrationType = EntityRegistrationTypeEnum.CNPJ;
        }
        return beneficiaryRegistrationType;
    }
    exports.getBeneficiaryRegistrationType = getBeneficiaryRegistrationType;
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
        var customerAddress3 = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillingAddress3)];
        return customerAddress3 ? "".concat(customerAddress1, ", ").concat(customerAddress3) : customerAddress1;
    }
    function multiplyValueByPercent(value, percent) {
        var result = (0, roundingLib_1.roundEven)((0, roundingLib_1.multiply)(value, (0, roundingLib_1.divide)(percent, 100)), 2);
        return String(result.toFixed(2)).replace(".", "");
    }
    function getInstallmentNumber(row) {
        return row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber)] || installment_1.DefaultInstallmentNumber;
    }
});
