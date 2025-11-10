/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "N/search", "../../const/translationKeys", "../../dao/cnabDeliveryFileDAO", "../../types/transaction", "../../entity/bankingInformationEntity", "../../entity/installmentEntity", "../../lib/cnabLogLib", "../../lib/stringFormatterLib", "../../lib/installmentsLib", "../../lib/roundingLib", "../../translator/translator", "../../lib/cnabUtilsLib", "../../entity/cnabDeliveryFileEntity", "../../entity/pixTransferMethodEntity", "../../entity/pixPreferencesEntity", "../../types/bankAccountType", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard", "../../types/customer", "../../types/installment", "../../types/pixTransferMethod", "../../types/subsidiary"], function (require, exports, search, translationKeys_1, cnabDeliveryFileDAO_1, transaction_1, bankingInformationEntity_1, installmentEntity_1, cnabLogLib_1, stringFormatterLib_1, installmentsLib_1, roundingLib_1, translator_1, cnabUtilsLib_1, cnabDeliveryFileEntity_1, pixTransferMethodEntity_1, pixPreferencesEntity_1, bankAccountType_1, cnabDeliveryFileStatus_1, cnabStandard_1, customer_1, installment_1, pixTransferMethod_1, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.customizeSearch = exports.afterSaveOutputFile = exports.beforeSaveOutputFile = exports.processSourceFailure = exports.processSourceData = exports.getPendingRequestFailure = exports.afterGetPendingRequest = void 0;
    var Sources;
    (function (Sources) {
        Sources["FILE_DETAIL_1"] = "1";
        Sources["FILE_DETAIL_3"] = "3";
    })(Sources || (Sources = {}));
    var FormulaFieldsEnum;
    (function (FormulaFieldsEnum) {
        FormulaFieldsEnum["DUE_DATE"] = "formulatext";
        FormulaFieldsEnum["ACCOUNT_NUMBER"] = "formulatext_1";
        FormulaFieldsEnum["BRANCH_NUMBER"] = "formulatext_2";
        FormulaFieldsEnum["TYPE_OF_ACCOUNT"] = "formulatext_3";
        FormulaFieldsEnum["GRACE_PERIOD_DAYS"] = "formulatext_4";
    })(FormulaFieldsEnum || (FormulaFieldsEnum = {}));
    var EntityRegistrationTypeEnum;
    (function (EntityRegistrationTypeEnum) {
        EntityRegistrationTypeEnum["CPF"] = "01";
        EntityRegistrationTypeEnum["CNPJ"] = "02";
    })(EntityRegistrationTypeEnum || (EntityRegistrationTypeEnum = {}));
    var Cnab750BankAccountType;
    (function (Cnab750BankAccountType) {
        Cnab750BankAccountType["AccountChecking"] = "CACC";
        Cnab750BankAccountType["AccountSavings"] = "SVGS";
    })(Cnab750BankAccountType || (Cnab750BankAccountType = {}));
    var CodePixTransferMethod;
    (function (CodePixTransferMethod) {
        CodePixTransferMethod["Static"] = "1";
        CodePixTransferMethod["Dynamic"] = "2";
        CodePixTransferMethod["Tranfer"] = "3";
    })(CodePixTransferMethod || (CodePixTransferMethod = {}));
    var CPF_LENGTH_WITH_SYMBOLS = 14;
    var CNPJ_LENGTH_WITH_SYMBOLS = 18;
    var InstallmentAmount;
    (function (InstallmentAmount) {
        InstallmentAmount[InstallmentAmount["INIT_POSITON"] = 187] = "INIT_POSITON";
        InstallmentAmount[InstallmentAmount["END_POSITON"] = 203] = "END_POSITON";
        InstallmentAmount[InstallmentAmount["LENGTH"] = 17] = "LENGTH";
    })(InstallmentAmount || (InstallmentAmount = {}));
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
        var installments = (0, installmentEntity_1.getCnab750InstallmentsInformationMap)((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds));
        if (source.code === Sources.FILE_DETAIL_1) {
            return handleFileDetail1(data, request.requestParams, installments);
        }
        if (source.code === Sources.FILE_DETAIL_3) {
            return handleFileDetail3(data, installments);
        }
        return data;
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
        (0, bankingInformationEntity_1.incrementCnabDeliveryFileNumber)(cnabStandard_1.CnabStandardValues.CNAB750, request.requestParams["bankingInformationId"]);
        (0, cnabDeliveryFileEntity_1.updateCnabDeliveryStatusAndGeneratedFile)(request.sourceRecordId, cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated, Number(fileId));
    }
    exports.afterSaveOutputFile = afterSaveOutputFile;
    function customizeSearch(source, request, sourceSearch) {
        if (source.code === Sources.FILE_DETAIL_1) {
            var installmentsAndTransactionIds = request.requestParams["installmentsAndTransactionIds"];
            if (sourceSearch) {
                if (installmentsAndTransactionIds && installmentsAndTransactionIds.length > 0) {
                    var installmentFormula = "case when CONCAT(CONCAT({internalid},'|'),COALESCE({installment.installmentnumber}, ".concat(installment_1.DefaultInstallmentNumber, ")) IN (#replace#) then 'yes' else 'no' end").replace("#replace#", "'".concat(installmentsAndTransactionIds.join("','"), "'"));
                    sourceSearch.filters.push(search.createFilter({
                        name: "formulatext",
                        operator: search.Operator.IS,
                        values: "yes",
                        formula: installmentFormula
                    }));
                }
            }
        }
        return sourceSearch;
    }
    exports.customizeSearch = customizeSearch;
    function replaceTrailerPlaceHolders(outputFileContents) {
        var rows = outputFileContents.split("\n");
        var installmentsAmount = 0;
        rows.forEach(function (row) {
            if (isSectionDetail(row)) {
                installmentsAmount = (0, roundingLib_1.sum)(installmentsAmount, getInstallmentAmount(row));
            }
        });
        outputFileContents = outputFileContents.replace(TrailerPlaceHolders.InstallmentsAmount, (0, stringFormatterLib_1.padStart)(installmentsAmount.toString(), "0", InstallmentAmount.LENGTH));
        return outputFileContents;
    }
    function isSectionDetail(row) {
        return row.substring(0, 1) === Sources.FILE_DETAIL_1;
    }
    function getInstallmentAmount(row) {
        return Number(row.substring(InstallmentAmount.INIT_POSITON - 1, InstallmentAmount.END_POSITON));
    }
    function handleFileDetail1(data, requestParams, installments) {
        var cnab750bankingInformation = (0, bankingInformationEntity_1.getCnab750BankingInformationById)(requestParams === null || requestParams === void 0 ? void 0 : requestParams.bankingInformationId);
        var pixTransferMethodsIdMap = (0, pixTransferMethodEntity_1.getPixTransferMethodsIdMap)();
        if (data.length > 0) {
            data.forEach(function (row) {
                var installmentNumber = getInstallmentNumber(row);
                var transactionId = row[transaction_1.TransactionStandardFields.Id];
                var installment = (0, installmentsLib_1.getCnab750InstallmentByNumber)(installments, installmentNumber, transactionId);
                var pixTranferMethod = pixTransferMethodsIdMap[Number(installment.pixTransferMethod)];
                row["billingDocumentIdentification"] = "".concat(transactionId, "-").concat(installmentNumber);
                row["beneficiaryRegistrationType"] = getBeneficiaryRegistrationType(row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)]);
                row["beneficiaryBankAccountType"] = mapBankAccountType(cnab750bankingInformation.bankAccontTypeScriptId);
                row["beneficiaryPixKey"] = getPixKey(installment.pixKey);
                row["billingType"] = mapPixTransferMethod(pixTranferMethod);
                row["occurrenceCode"] = isCodeStaticOrDynamic(pixTranferMethod) ? "01" : "00";
                row["duedate"] = isCodeStaticOrDynamic(pixTranferMethod) ? row[FormulaFieldsEnum.DUE_DATE] : "";
                row["branchNumber"] = row[FormulaFieldsEnum.BRANCH_NUMBER];
                row["accountNumber"] = row[FormulaFieldsEnum.ACCOUNT_NUMBER];
                row["afterduedate"] = isCodeStaticOrDynamic(pixTranferMethod) ? row[FormulaFieldsEnum.GRACE_PERIOD_DAYS] : "0";
                row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)] = isCodeStaticOrDynamic(installment.pixTransferMethod)
                    ? installment.amount
                    : "0";
                row["payerRegistrationType"] = getPayerRegistrationType(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]);
                row["payerName"] = getPayerName(row);
            });
        }
        return data;
    }
    function handleFileDetail3(data, installments) {
        var pixTransferMethodsIdMap = (0, pixTransferMethodEntity_1.getPixTransferMethodsIdMap)();
        if (data.length > 0) {
            data.forEach(function (row) {
                var installmentNumber = getInstallmentNumber(row);
                var transactionId = row[transaction_1.TransactionStandardFields.Id];
                var installment = (0, installmentsLib_1.getCnab750InstallmentByNumber)(installments, installmentNumber, transactionId);
                var pixTranferMethod = pixTransferMethodsIdMap[Number(installment.pixTransferMethod)];
                row["fine"] = (0, roundingLib_1.multiply)((0, roundingLib_1.parsePercentStringToNumber)(installment.fine.toString()), 100);
                row["dailyInterest"] = (0, roundingLib_1.multiply)((0, roundingLib_1.parsePercentStringToNumber)(installment.dailyInterest.toString()), 100);
                row["payerCity"] = (0, cnabUtilsLib_1.removeStateFromCityName)(row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.BillCity)]);
                row["isPixTranferCodeDynamic"] = isPixTranferCodeDynamic(pixTranferMethod);
            });
        }
        return data;
    }
    function getBeneficiaryRegistrationType(federalTaxRegistration) {
        var subsidiaryRegistrationType = "";
        if (federalTaxRegistration.length === CPF_LENGTH_WITH_SYMBOLS) {
            subsidiaryRegistrationType = EntityRegistrationTypeEnum.CPF;
        }
        else if (federalTaxRegistration.length === CNPJ_LENGTH_WITH_SYMBOLS) {
            subsidiaryRegistrationType = EntityRegistrationTypeEnum.CNPJ;
        }
        return subsidiaryRegistrationType;
    }
    function getPayerRegistrationType(isPerson) {
        return isPerson ? EntityRegistrationTypeEnum.CPF : EntityRegistrationTypeEnum.CNPJ;
    }
    function getPayerName(row) {
        var customerName;
        if (row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.Type)]) {
            customerName = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.FirstName)];
        }
        else {
            customerName = row["".concat(customer_1.CustomerTable, ".").concat(customer_1.CustomerFields.CompanyName)];
        }
        return customerName;
    }
    function mapBankAccountType(bankAccountTypeScriptId) {
        var _a;
        var map = (_a = {},
            _a[bankAccountType_1.BankAccountTypeValues.BankAccountTypeSavings] = Cnab750BankAccountType.AccountSavings,
            _a[bankAccountType_1.BankAccountTypeValues.BankAccountTypeChecking] = Cnab750BankAccountType.AccountChecking,
            _a);
        return map[bankAccountTypeScriptId];
    }
    function mapPixTransferMethod(pixTransferMethodScriptId) {
        var _a;
        var map = (_a = {},
            _a[pixTransferMethod_1.PixTransferMethodValues.PixTransferMethodCodeStatic] = CodePixTransferMethod.Static,
            _a[pixTransferMethod_1.PixTransferMethodValues.PixTransferMethodCodeDynamic] = CodePixTransferMethod.Dynamic,
            _a[pixTransferMethod_1.PixTransferMethodValues.PixTransferMethodCodeTransfer] = CodePixTransferMethod.Tranfer,
            _a);
        return map[pixTransferMethodScriptId] || "0";
    }
    function isCodeStaticOrDynamic(pixTransferMethodScriptId) {
        return mapPixTransferMethod(pixTransferMethodScriptId) !== CodePixTransferMethod.Tranfer;
    }
    function isPixTranferCodeDynamic(pixTransferMethodScriptId) {
        return mapPixTransferMethod(pixTransferMethodScriptId) == CodePixTransferMethod.Dynamic;
    }
    function getInstallmentNumber(row) {
        return row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.InstallmentNumber)] || installment_1.DefaultInstallmentNumber;
    }
    function getPixKey(pixPreferenceId) {
        var pixPreference = (0, pixPreferencesEntity_1.getPixPreferencesById)(pixPreferenceId);
        return pixPreference ? pixPreference.pixKey : "";
    }
});
