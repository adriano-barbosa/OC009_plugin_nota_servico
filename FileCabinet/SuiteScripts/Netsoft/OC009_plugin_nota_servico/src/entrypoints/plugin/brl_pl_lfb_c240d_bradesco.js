/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "N/search", "N/log", "../../const/translationKeys", "../../dao/cnabDeliveryFileDAO", "../../entity/bankingInformationEntity", "../../lib/cnabLogLib", "../../lib/stringFormatterLib", "../../lib/roundingLib", "../../translator/translator", "../../entity/cnabDeliveryFileEntity", "../../entity/paymentMethodEntity", "../../entity/cnabTypeOfPaymentEntity", "../../entity/addressEntity", "../../entity/installmentEntity", "../../lib/cnabUtilsLib", "../../lib/cnabPluginLib", "../../entity/entityEntity", "../../entity/transactionEnablementForCnabEntity", "../../types/transaction", "../../entity/subsidiaryEntity", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard", "../../types/employee", "../../types/installment", "../../types/paymentMethod", "../../types/subsidiary", "../../types/vendorPaymentPreferences"], function (require, exports, tslib_1, search, log, translationKeys_1, cnabDeliveryFileDAO_1, bankingInformationEntity_1, cnabLogLib_1, stringFormatterLib_1, roundingLib_1, translator_1, cnabDeliveryFileEntity_1, paymentMethodEntity_1, cnabTypeOfPaymentEntity_1, addressEntity_1, installmentEntity_1, cnabUtilsLib_1, cnabPluginLib_1, entityEntity_1, transactionEnablementForCnabEntity_1, transaction_1, subsidiaryEntity_1, cnabDeliveryFileStatus_1, cnabStandard_1, employee_1, installment_1, paymentMethod_1, subsidiary_1, vendorPaymentPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.initializePaymentPreferenceKeyInMapObject = exports.customizeSearch = exports.afterSaveOutputFile = exports.processSourceFailure = exports.beforeSaveOutputFile = exports.processSourceData = exports.getPendingRequestFailure = exports.afterGetPendingRequest = void 0;
    var Sources;
    (function (Sources) {
        Sources["FILE_HEADER_0"] = "0";
        Sources["HEADER_BATCH_A"] = "1A";
        Sources["FILE_DETAIL_A"] = "A";
        Sources["FILE_DETAIL_B_TRANSFER"] = "BTRF";
        Sources["FILE_DETAIL_B_PIX"] = "BPIX";
        Sources["HEADER_BATCH_J"] = "1J";
        Sources["FILE_DETAIL_J"] = "J";
        Sources["FILE_DETAIL_J52_BANKSLIP"] = "JBSLP";
        Sources["FILE_DETAIL_J52_QRCODE"] = "JQRCD";
        Sources["HEADER_BATCH_O"] = "1O";
        Sources["FILE_DETAIL_O"] = "O";
    })(Sources || (Sources = {}));
    var Cnab240RecordTypes;
    (function (Cnab240RecordTypes) {
        Cnab240RecordTypes["FILE_HEADER"] = "0";
        Cnab240RecordTypes["BATCH_HEADER"] = "1";
        Cnab240RecordTypes["DETAIL"] = "3";
        Cnab240RecordTypes["BATCH_TRAILER"] = "5";
        Cnab240RecordTypes["FILE_TRAILER"] = "9";
    })(Cnab240RecordTypes || (Cnab240RecordTypes = {}));
    var CnabTypeOfPayment;
    (function (CnabTypeOfPayment) {
        CnabTypeOfPayment["PixTransfer"] = "brl_cnab_payment_type_itau_45";
        CnabTypeOfPayment["PixQrCode"] = "brl_cnab_payment_type_itau_47";
    })(CnabTypeOfPayment || (CnabTypeOfPayment = {}));
    var FormulaFieldsEnum;
    (function (FormulaFieldsEnum) {
        FormulaFieldsEnum["DUE_DATE"] = "formulatext";
    })(FormulaFieldsEnum || (FormulaFieldsEnum = {}));
    var RequestParameters;
    (function (RequestParameters) {
        RequestParameters["InstallmentsAndTransactionIds"] = "installmentsAndTransactionIds";
        RequestParameters["BankingInformationId"] = "bankingInformationId";
    })(RequestParameters || (RequestParameters = {}));
    var EntityRegistrationTypeEnum;
    (function (EntityRegistrationTypeEnum) {
        EntityRegistrationTypeEnum["CPF"] = "1";
        EntityRegistrationTypeEnum["CNPJ"] = "2";
    })(EntityRegistrationTypeEnum || (EntityRegistrationTypeEnum = {}));
    var pixKeyTypeMap = {
        BRL_PIX_KEY_TYPE_OPTION_FED_TAX_REG: "03",
        BRL_PIX_KEY_TYPE_OPTION_EMAIL_ADDR: "02",
        BRL_PIX_KEY_TYPE_OPTION_MOB_PHONE_NUM: "01",
        BRL_PIX_KEY_TYPE_OPTION_RANDOM_KEY: "04"
    };
    var CPF_LENGTH_WITH_SYMBOLS = 14;
    var CNPJ_LENGTH_WITH_SYMBOLS = 18;
    function afterGetPendingRequest(request) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile);
        var requestParams = JSON.parse(request.requestParams);
        var installmentsInformationMap = (0, installmentEntity_1.getCnab240InstallmentsInformationMap)((0, cnabUtilsLib_1.installmentsArrayToObject)(requestParams === null || requestParams === void 0 ? void 0 : requestParams.installmentsAndTransactionIds), request.requestId);
        (0, cnabPluginLib_1.handleCnab240PixInstallments)(tslib_1.__assign(tslib_1.__assign({}, request), { requestParams: JSON.parse(request.requestParams) }), installmentsInformationMap, [
            CnabTypeOfPayment.PixTransfer,
            CnabTypeOfPayment.PixQrCode
        ]);
    }
    exports.afterGetPendingRequest = afterGetPendingRequest;
    function getPendingRequestFailure(context) {
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(context.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.getPendingRequestFailure = getPendingRequestFailure;
    function processSourceData(source, request, data) {
        log.debug("CNAB240 Bradesco Delivery File - Section source code", source.code);
        log.debug("CNAB240 Bradesco Delivery File - data", JSON.stringify(data));
        var hasVendor;
        var hasEmployee;
        if (source.code === Sources.FILE_HEADER_0) {
            var installmentsInformationMap = (0, installmentEntity_1.getCnab240InstallmentsInformationMap)((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds), request.requestId);
            var pixInstallments_1 = (0, cnabPluginLib_1.separatePixInstallmentsIds)(request, installmentsInformationMap, [
                CnabTypeOfPayment.PixTransfer,
                CnabTypeOfPayment.PixQrCode
            ]).pixInstallments;
            data.forEach(function (row) {
                row["subsidiaryRegistrationType"] = getSubsidiaryRegistrationType(row["federaltaxregistration"]);
                row["formattedBranchCheckingDigit"] = (0, stringFormatterLib_1.toUpperCase)(row["branchcheckingdigit"]);
                row["formattedAccountCheckingDigit"] = (0, stringFormatterLib_1.toUpperCase)(row["accountcheckingdigit"]);
                row["pixHeaderIdentification"] = getPixHeaderIdentification(pixInstallments_1.length > 0);
                (0, bankingInformationEntity_1.incrementCnabDeliveryFileNumber)(cnabStandard_1.CnabStandardValues.CNAB240, request.requestParams[RequestParameters.BankingInformationId]);
            });
        }
        if (isSourceHeaderAJO(source.code)) {
            var installmentsInformationMap_1 = (0, installmentEntity_1.getCnab240InstallmentsInformationMap)((0, cnabUtilsLib_1.installmentsArrayToObject)(request.requestParams.installmentsAndTransactionIds), request.requestId);
            log.debug("CNAB240 Bradesco Delivery File - installmentsInformationMap", JSON.stringify(installmentsInformationMap_1));
            var cnabDeliveryFile_1 = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(request.sourceRecordId);
            var paymentData_1 = JSON.parse(cnabDeliveryFile_1.paymentData);
            if (data.length > 0) {
                var paymentPreferences_1 = {};
                var payeeAddresses_1 = {};
                var subsidiaryId_1 = null;
                var batchHeaderMap_1 = {};
                var batchCode_1 = 0;
                var batchHeaderColumns_1 = getBatchHeaderColumnNames(source.code);
                data.forEach(function (row) {
                    subsidiaryId_1 = cnabDeliveryFile_1.subsidiary;
                    hasVendor = (0, cnabUtilsLib_1.setHasVendor)(hasVendor, row);
                    hasEmployee = (0, cnabUtilsLib_1.setHasEmployee)(hasEmployee, row);
                    var installmentNumber = getInstallmentNumber(row);
                    var installmentKey = "".concat(row[cnabUtilsLib_1.Cnab240SavedSearchFields.TransactionId], "-").concat(installmentNumber);
                    // Populate transaction installments information - other sublist columns that cannot be inserted into saved search
                    row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfService)] = installmentsInformationMap_1[installmentKey].typeOfServiceId;
                    row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfPayment)] = installmentsInformationMap_1[installmentKey].typeOfPaymentId;
                    row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining)] = installmentsInformationMap_1[installmentKey].amount;
                    row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.VendorPaymentPreferences)] = installmentsInformationMap_1[installmentKey].paymentPreferencesId;
                    // Initialize additional information map objects for fetching the additional information afterwards
                    initializePaymentPreferenceKeyInMapObject(paymentPreferences_1, row);
                    initializeKeyInMapObject(payeeAddresses_1, getPayeeId(row));
                    // Set batch header key and installment key
                    row[batchHeaderColumns_1.batchHeaderKey] =
                        row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfService)] +
                            "|" +
                            row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfPayment)];
                    row["installmentKey"] = installmentKey;
                    var installmentAmount = Number(row[cnabUtilsLib_1.Cnab240SavedSearchFields.InstallmentAmount]);
                    var fineAmount = (0, cnabUtilsLib_1.getFineAmountWhenIsSegmentJ)(isSourceHeaderJ(source.code), installmentsInformationMap_1[installmentKey]);
                    var interestAmount = (0, cnabUtilsLib_1.getInterestAmountWhenIsSegmentJ)(isSourceHeaderJ(source.code), installmentsInformationMap_1[installmentKey]);
                    var paymentAmount = (0, roundingLib_1.sum)(installmentAmount, fineAmount, interestAmount);
                    // Set batch code and summarize payments for each batch
                    // Batch code is used for defining the row order on a segment.
                    // Batch code will be rewritten at beforeSaveOutputFile to consider batches on all segments - A, J and O
                    if (!batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]]) {
                        batchCode_1++;
                        batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]] = {
                            code: batchCode_1,
                            rowQty: 1,
                            paymentTotal: paymentAmount
                        };
                        row[batchHeaderColumns_1.batchHeaderCode] = batchCode_1.toString();
                        row["batchRecordNumber"] = "1";
                    }
                    else {
                        batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].rowQty++;
                        batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].paymentTotal = (0, roundingLib_1.sum)(batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].paymentTotal, paymentAmount);
                        row[batchHeaderColumns_1.batchHeaderCode] = batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].code.toString();
                        row["batchRecordNumber"] = batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].rowQty.toString();
                    }
                });
                log.debug("CNAB240 Bradesco Delivery File - Batch header map", JSON.stringify(batchHeaderMap_1));
                // Fetch additional data
                var subsidiaryBankingInformation_1 = (0, bankingInformationEntity_1.getBankingInformationById)(request.requestParams[RequestParameters.BankingInformationId]);
                var subsidiary_2 = (0, subsidiaryEntity_1.getSubsidiaryById)(subsidiaryId_1);
                var paymentPreferencesMap_1 = (0, entityEntity_1.getCnabPayeePaymentPreferencesMap)(paymentPreferences_1);
                var payeeAddressesMap_1 = (0, addressEntity_1.getPayeeAddressMap)(Object.keys(payeeAddresses_1), hasVendor, hasEmployee);
                var paymentMethodsMap_1 = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
                var pixTransferCnabTypeOfPaymentId_1 = (0, cnabTypeOfPaymentEntity_1.getCnabTypeOfPaymentByExternalId)(CnabTypeOfPayment.PixTransfer);
                // Populate fields with additional data and other field level handling according to file layout
                data.forEach(function (row) {
                    var _a, _b, _c, _d, _e, _f;
                    var paymentPreference = getPayeePaymentPreference(paymentPreferencesMap_1, row);
                    var payeeAddress = getPayeeAddress(payeeAddressesMap_1, row);
                    var fineAmount = Number(installmentsInformationMap_1[row["installmentKey"]].fineAmount || 0);
                    var interestAmount = Number(installmentsInformationMap_1[row["installmentKey"]].interestAmount || 0);
                    var paymentAmount = Number(row[cnabUtilsLib_1.Cnab240SavedSearchFields.InstallmentAmount]);
                    // Update batch totals - this is used for writing the batch trailer row
                    row[batchHeaderColumns_1.batchHeaderRowQty] = getBatchRowQty(source.code, batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].rowQty);
                    row[batchHeaderColumns_1.batchHeaderPaymentTotal] = batchHeaderMap_1[row[batchHeaderColumns_1.batchHeaderKey]].paymentTotal.toFixed(2);
                    row["subsidiaryRegistrationType"] = getSubsidiaryRegistrationType(subsidiary_2.federalTaxRegistration);
                    row["payeeFederalTaxRegistration"] = getPayeeFederalTaxRegistration(row);
                    // Add missing information due to lack of multi-level join on saved search
                    row["subsidiaryBranchNumber"] = subsidiaryBankingInformation_1 === null || subsidiaryBankingInformation_1 === void 0 ? void 0 : subsidiaryBankingInformation_1.branchNumber;
                    row["subsidiaryBranchCheckDigit"] = (0, stringFormatterLib_1.toUpperCase)(subsidiaryBankingInformation_1 === null || subsidiaryBankingInformation_1 === void 0 ? void 0 : subsidiaryBankingInformation_1.branchCheckDigit);
                    row["subsidiaryAccountNumber"] = subsidiaryBankingInformation_1 === null || subsidiaryBankingInformation_1 === void 0 ? void 0 : subsidiaryBankingInformation_1.accountNumber;
                    row["subsidiaryAccountCheckDigit"] = (0, stringFormatterLib_1.toUpperCase)(subsidiaryBankingInformation_1 === null || subsidiaryBankingInformation_1 === void 0 ? void 0 : subsidiaryBankingInformation_1.accountCheckDigit);
                    row["agreementCode"] = subsidiaryBankingInformation_1 === null || subsidiaryBankingInformation_1 === void 0 ? void 0 : subsidiaryBankingInformation_1.agreementNumberCnab240;
                    row["subsidiaryAddress"] = (_a = subsidiary_2.address) === null || _a === void 0 ? void 0 : _a.street;
                    row["subsidiaryAddressNumber"] = (_b = subsidiary_2.address) === null || _b === void 0 ? void 0 : _b.number;
                    row["subsidiaryAddressComplement"] = (_c = subsidiary_2.address) === null || _c === void 0 ? void 0 : _c.complement;
                    row["subsidiaryAddressCity"] = removeStateFromCityName((_d = subsidiary_2.address) === null || _d === void 0 ? void 0 : _d.city);
                    row["subsidiaryAddressZip"] = (_e = subsidiary_2.address) === null || _e === void 0 ? void 0 : _e.zip;
                    row["subsidiaryAddressState"] = (_f = subsidiary_2.address) === null || _f === void 0 ? void 0 : _f.state;
                    row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.FederalTaxRegistration)] = subsidiary_2.federalTaxRegistration;
                    row["".concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName)] = subsidiary_2.legalName;
                    row["payeeAddress"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.street;
                    row["payeeAddressNumber"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.number;
                    row["payeeAddressComplement"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.complement;
                    row["payeeAddressDistrict"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.district;
                    row["payeeAddressCity"] = removeStateFromCityName(payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.city);
                    row["payeeAddressZip"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.zip;
                    row["payeeAddressState"] = payeeAddress === null || payeeAddress === void 0 ? void 0 : payeeAddress.state;
                    row["payeeBankCompeCode"] = paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.bankCompeCode;
                    row["payeeBankIspbCode"] = paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.bankIspbCode;
                    row["payeeBranchNumber"] = paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.branchNumber;
                    row["payeeBranchCheckDigit"] = (0, stringFormatterLib_1.toUpperCase)(paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.branchCheckDigit);
                    row["payeeAccountNumber"] = paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.accountNumber;
                    row["payeeAccountCheckDigit"] = (0, stringFormatterLib_1.toUpperCase)(paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.accountCheckDigit);
                    row["payeeTypeOfPaymentInformation"] = getCodeFromDescription(paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.typeOfPaymentInformation);
                    row["payeePixKeyType"] = getPixKeyTypeValue(paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.typeOfPixKey);
                    row["payeePixKey"] = paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.pixKey;
                    row["payeeName"] = getPayeeName(row);
                    row["payeeRegistrationType"] = getPayeeRegistrationType(row);
                    row["fineInterestAmount"] = (0, roundingLib_1.sum)(fineAmount, interestAmount).toFixed(2);
                    row["amountRemaining"] = (0, roundingLib_1.sum)(paymentAmount, fineAmount, interestAmount).toFixed(2);
                    row["typeOfService"] = installmentsInformationMap_1[row["installmentKey"]].typeOfServiceCode;
                    row["typeOfPayment"] = installmentsInformationMap_1[row["installmentKey"]].typeOfPaymentCode;
                    row["paymentDate"] = (0, cnabUtilsLib_1.getPaymentDate)(row, paymentData_1);
                    // Segment A
                    row["clearingHouse"] = installmentsInformationMap_1[row["installmentKey"]].centralClearingHouseCode;
                    row["tedPurpose"] = installmentsInformationMap_1[row["installmentKey"]].tedPurposeCode;
                    row["docPurpose"] = installmentsInformationMap_1[row["installmentKey"]].docPurposeCode;
                    row["complementaryPurpose"] = getComplementaryPurpose(row["tedPurpose"], row["docPurpose"], paymentPreference === null || paymentPreference === void 0 ? void 0 : paymentPreference.typeOfPaymentInformation);
                    // Segment B
                    row["isPixTransfer"] = isPixTransfer(pixTransferCnabTypeOfPaymentId_1, installmentsInformationMap_1[row["installmentKey"]].typeOfPaymentId);
                    row["isBankTransfer"] = isBankTransfer(installmentsInformationMap_1[row["installmentKey"]].paymentMethodId, paymentMethodsMap_1, pixTransferCnabTypeOfPaymentId_1, installmentsInformationMap_1[row["installmentKey"]].typeOfPaymentId);
                    row["initiationType"] = row["payeePixKeyType"];
                    row["payeePixKeyOrAccountType"] = getSegmentBVendorPixKeyOrAccountType(row["isPixTransfer"], row["payeePixKeyType"], row["payeePixKey"], row["payeeTypeOfPaymentInformation"]);
                    // Segment J
                    row["dueDate"] = row[FormulaFieldsEnum.DUE_DATE];
                    row["paymentQrCode"] = getPixQrCode(installmentsInformationMap_1[row["installmentKey"]].qrCode);
                    row["barCode"] = getBankslipBarcode(installmentsInformationMap_1[row["installmentKey"]].barcodeNumber, row["installmentKey"]);
                    row["isBankSlip"] = isBankSlip(installmentsInformationMap_1[row["installmentKey"]].paymentMethodId, paymentMethodsMap_1);
                    row["isQrCode"] = isPixQrCode(installmentsInformationMap_1[row["installmentKey"]].qrCode);
                    // Segment O
                    row["taxOrUtiliyBillBarCode"] = getTaxOrUtilityBillBarcode(installmentsInformationMap_1[row["installmentKey"]].barcodeNumber, row["installmentKey"]);
                });
            }
        }
        return data;
    }
    exports.processSourceData = processSourceData;
    function beforeSaveOutputFile(fileName, requestFolderId, outputFileContents) {
        var rows = outputFileContents.split("\n");
        var fileContents = "";
        var batchQty = 0;
        var batchRecordNum = 0;
        rows.forEach(function (row) {
            if (!row)
                return;
            var recordType = row.substring(7, 8);
            // Count batches
            if (recordType === Cnab240RecordTypes.BATCH_HEADER) {
                batchQty++;
                batchRecordNum = 0;
            }
            // Replace batch code in batch headers and trailer
            if (recordType === Cnab240RecordTypes.BATCH_HEADER || recordType === Cnab240RecordTypes.BATCH_TRAILER) {
                fileContents = fileContents.concat(row.substring(0, 3), (0, stringFormatterLib_1.padStart)(batchQty.toString(), "0", 4), row.substring(7, 240), "\n");
            }
            // Replace batch code and record number in batch details
            else if (recordType === Cnab240RecordTypes.DETAIL) {
                batchRecordNum++;
                fileContents = fileContents.concat(row.substring(0, 3), (0, stringFormatterLib_1.padStart)(batchQty.toString(), "0", 4), row.substring(7, 8), (0, stringFormatterLib_1.padStart)(batchRecordNum.toString(), "0", 5), row.substring(13, 240), "\n");
            }
            // Replace batch quantity in file trailer
            else if (recordType === Cnab240RecordTypes.FILE_TRAILER) {
                fileContents = fileContents.concat(row.substring(0, 17), (0, stringFormatterLib_1.padStart)(batchQty.toString(), "0", 6), row.substring(23, 240), "\n");
            }
            else {
                fileContents = fileContents.concat(row, "\n");
            }
        });
        return {
            fileName: (0, cnabUtilsLib_1.formatCnabDeliveryFileName)(fileName),
            requestFolderId: requestFolderId,
            outputFileContents: (0, cnabUtilsLib_1.replaceLfLineBreakToCrLf)(fileContents)
        };
    }
    exports.beforeSaveOutputFile = beforeSaveOutputFile;
    function processSourceFailure(_source, request, errorMessage) {
        (0, cnabLogLib_1.createDeliveryFileLogRecord)({
            cnabFileId: Number(request.sourceRecordId),
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_UNEXPECTED_ERROR_MSG, [errorMessage])
        });
        (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(Number(request.sourceRecordId), cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.processSourceFailure = processSourceFailure;
    function afterSaveOutputFile(fileId, request) {
        (0, cnabDeliveryFileEntity_1.updateCnabDeliveryStatusAndGeneratedFile)(request.sourceRecordId, cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated, Number(fileId));
    }
    exports.afterSaveOutputFile = afterSaveOutputFile;
    function customizeSearch(source, request, sourceSearch) {
        if (isSourceHeaderAJO(source.code)) {
            var paymentMethodsMap = (0, paymentMethodEntity_1.getPaymentMethodsIdMap)();
            var installmentsAndTransactionIds = request.requestParams[RequestParameters.InstallmentsAndTransactionIds];
            if (sourceSearch) {
                if (installmentsAndTransactionIds && installmentsAndTransactionIds.length > 0) {
                    var installmentFormula = "case when CONCAT(CONCAT({internalid},'|'),COALESCE({installment.installmentnumber}, ".concat(installment_1.DefaultInstallmentNumber, ")) IN (#replace#) then 'yes' else 'no' end").replace("#replace#", "'".concat(installmentsAndTransactionIds.join("','"), "'"));
                    sourceSearch.filters.push(search.createFilter({ name: "formulatext", operator: search.Operator.IS, values: "yes", formula: installmentFormula }));
                    addBatchHeaderAFilters(source.code, sourceSearch, paymentMethodsMap);
                    addBatchHeaderJFilters(source.code, sourceSearch, paymentMethodsMap);
                    addBatchHeaderOFilters(source.code, sourceSearch, paymentMethodsMap);
                    var customPurchaseTransactions = (0, transactionEnablementForCnabEntity_1.getPurchaseTransactionsEnabledForCnab)();
                    sourceSearch.filters.push(search.createFilter({
                        name: "type",
                        operator: search.Operator.ANYOF,
                        values: tslib_1.__spreadArray([
                            installment_1.SearchTransactionType.VendorBill,
                            installment_1.SearchTransactionType.ExpenseReport,
                            installment_1.SearchTransactionType.VendorPrepayment
                        ], customPurchaseTransactions, true)
                    }));
                }
            }
        }
        return sourceSearch;
    }
    exports.customizeSearch = customizeSearch;
    function addBatchHeaderAFilters(sourceCode, sourceSearch, paymentMethodsMap) {
        if (sourceCode === Sources.HEADER_BATCH_A) {
            var pixQrCodeCnabTypeOfPaymentId = (0, cnabTypeOfPaymentEntity_1.getCnabTypeOfPaymentByExternalId)(CnabTypeOfPayment.PixQrCode);
            sourceSearch.filters.push(search.createFilter({
                name: "formulanumeric",
                operator: search.Operator.EQUALTO,
                values: [paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.BankTransfer]],
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
            }));
            sourceSearch.filters.push(search.createFilter({
                name: "formulanumeric",
                operator: search.Operator.NOTEQUALTO,
                values: [pixQrCodeCnabTypeOfPaymentId],
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.TypeOfPayment, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.TypeOfPayment, ".id})")
            }));
        }
    }
    function addBatchHeaderJFilters(sourceCode, sourceSearch, paymentMethodsMap) {
        if (sourceCode === Sources.HEADER_BATCH_J) {
            var headerJFormula = (0, cnabUtilsLib_1.getHeaderJFormula)(paymentMethodsMap, CnabTypeOfPayment.PixQrCode);
            sourceSearch.filters.push(search.createFilter({ name: "formulatext", operator: search.Operator.IS, values: "yes", formula: headerJFormula }));
        }
    }
    function addBatchHeaderOFilters(sourceCode, sourceSearch, paymentMethodsMap) {
        if (sourceCode === Sources.HEADER_BATCH_O) {
            sourceSearch.filters.push(search.createFilter({
                name: "formulanumeric",
                operator: search.Operator.EQUALTO,
                values: [paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode]],
                formula: "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.PaymentMethod, ".id}, {").concat(transaction_1.TransactionCnabPaymentFields.PaymentMethod, ".id})")
            }));
        }
    }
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
    function getPayeeRegistrationType(row) {
        var vendorId = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId];
        if (vendorId) {
            var isPerson = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorIsPerson];
            return isPerson ? EntityRegistrationTypeEnum.CPF : EntityRegistrationTypeEnum.CNPJ;
        }
        return EntityRegistrationTypeEnum.CPF;
    }
    function getCodeFromDescription(description) {
        return description === null || description === void 0 ? void 0 : description.split(" - ")[0];
    }
    function removeStateFromCityName(city) {
        if (!city)
            return "";
        if (city.indexOf(" -") > -1) {
            return city.substring(0, city.lastIndexOf(" -"));
        }
        return city;
    }
    function getPayeeName(row) {
        var vendorId = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId];
        if (vendorId) {
            var vendorIsPerson = !!row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorIsPerson];
            var vendorCompanyName = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorCompanyName];
            var vendorFirstName = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorFirstName];
            var vendorLastName = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorLastName];
            return vendorIsPerson ? "".concat(vendorFirstName, " ").concat(vendorLastName) : vendorCompanyName;
        }
        var employeeFirstName = row[cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeFirstName];
        var employeeLastName = row[cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeLastName];
        return "".concat(employeeFirstName, " ").concat(employeeLastName);
    }
    function getMappedObjectValue(key, row, map) {
        return row[key] ? map[row[key]] : null;
    }
    function initializeKeyInMapObject(map, key) {
        if (key) {
            map[key] = {};
        }
    }
    function initializePaymentPreferenceKeyInMapObject(map, row) {
        var paymentPreference = row["".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.VendorPaymentPreferences)];
        var employeeId = row[cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeId];
        var keyId = paymentPreference || employeeId;
        var keyType = paymentPreference ? vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType : employee_1.EmployeeTable;
        if (keyId) {
            map["".concat(keyType, "-").concat(keyId)] = {
                id: keyId,
                type: keyType
            };
        }
    }
    exports.initializePaymentPreferenceKeyInMapObject = initializePaymentPreferenceKeyInMapObject;
    function getPayeePaymentPreference(paymentPreferencesMap, row) {
        var payeeField = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId]
            ? "".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.VendorPaymentPreferences)
            : "".concat(cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeId);
        var payeeType = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId] ? vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType : employee_1.EmployeeTable;
        var paymentPreference = paymentPreferencesMap["".concat(payeeType, "-").concat(row[payeeField])];
        if (paymentPreference == null) {
            log.error("CNAB240 Bradesco Delivery File - Payment preferences not found", "Payment preference not found for installment ".concat(row["installmentKey"]));
        }
        return paymentPreference;
    }
    function getPayeeAddress(payeeAddressesMap, row) {
        var payeeField = row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId] ? cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId : cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeId;
        var payeeAddress = getMappedObjectValue(payeeField, row, payeeAddressesMap);
        if (payeeAddress == null) {
            log.error("CNAB240 Bradesco Delivery File - Address not found", "Address not found for payee ".concat(row[payeeField], " in installment ").concat(row["installmentKey"]));
        }
        return payeeAddress;
    }
    function getComplementaryPurpose(tedPurpose, docPurpose, typeOfPaymentInformation) {
        if (docPurpose)
            return "";
        if (!docPurpose && !tedPurpose)
            return "";
        var typeOfPaymentInformationCode = getCodeFromDescription(typeOfPaymentInformation);
        var complementaryPurposeTedMap = {
            "01": "CC",
            "03": "PP"
        };
        return complementaryPurposeTedMap[typeOfPaymentInformationCode] || "";
    }
    function getPixKeyTypeValue(key) {
        return key ? pixKeyTypeMap[key] : "";
    }
    function isPixTransfer(pixTransferTypeOfPaymentId, installmentTypeOfPaymentId) {
        return (pixTransferTypeOfPaymentId === null || pixTransferTypeOfPaymentId === void 0 ? void 0 : pixTransferTypeOfPaymentId.toString()) === (installmentTypeOfPaymentId === null || installmentTypeOfPaymentId === void 0 ? void 0 : installmentTypeOfPaymentId.toString());
    }
    function getSegmentBVendorPixKeyOrAccountType(isPaymentPixTransfer, vendorPixKeyType, vendorPixKey, vendorPaymentPreferenceType) {
        if (isPaymentPixTransfer) {
            switch (vendorPixKeyType) {
                case "01":
                case "02":
                case "04":
                    return vendorPixKey;
                case "":
                    return vendorPaymentPreferenceType;
            }
        }
        return "";
    }
    function isBankTransfer(paymentMethodId, paymentMethodsMap, pixTransferTypeOfPaymentId, installmentTypeOfPaymentId) {
        var _a;
        return (paymentMethodId === ((_a = paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.BankTransfer]) === null || _a === void 0 ? void 0 : _a.toString()) &&
            !isPixTransfer(pixTransferTypeOfPaymentId, installmentTypeOfPaymentId));
    }
    function isBankSlip(paymentMethodId, paymentMethodsMap) {
        var _a;
        return paymentMethodId === ((_a = paymentMethodsMap[paymentMethod_1.PaymentMethodEnum.BankSlip]) === null || _a === void 0 ? void 0 : _a.toString());
    }
    function isPixQrCode(qrCode) {
        return !!qrCode;
    }
    function getBankslipBarcode(barcode, installmentKey) {
        if (barcode && (barcode.length === 44 || barcode.length === 48))
            return barcode;
        var convertedBarcode = (0, cnabUtilsLib_1.convertBankslipNumericIdentificationToBarcode)(barcode);
        if (convertedBarcode == null) {
            log.error("CNAB240 Bradesco Delivery File - Bar code conversion", "Bar code or numeric identification for installment ".concat(installmentKey, " is not 44 or 47 chars long."));
        }
        return convertedBarcode || "";
    }
    function getTaxOrUtilityBillBarcode(barcode, installmentKey) {
        if (barcode && barcode.length === 44)
            return barcode;
        var convertedBarcode = (0, cnabUtilsLib_1.convertTaxOrUtilityBillNumericIdentificationToBarcode)(barcode);
        if (convertedBarcode == null) {
            log.error("CNAB240 Bradesco Delivery File - Utility bill or tax bar code conversion", "Bar code or numeric identification for installment ".concat(installmentKey, " is not 44 or 48 chars long."));
        }
        return convertedBarcode || "";
    }
    function getBatchHeaderColumnNames(sourceCode) {
        sourceCode = sourceCode === null || sourceCode === void 0 ? void 0 : sourceCode.replace("1", "");
        return {
            batchHeaderKey: "batchHeader".concat(sourceCode, "Key"),
            batchHeaderCode: "batchHeader".concat(sourceCode, "Code"),
            batchHeaderRowQty: "batchHeader".concat(sourceCode, "RowQty"),
            batchHeaderPaymentTotal: "batchHeader".concat(sourceCode, "PaymentTotal")
        };
    }
    function getBatchRowQty(sourceCode, batchRowQuantity) {
        if (batchRowQuantity === void 0) { batchRowQuantity = 0; }
        // Each installment for batch O has 1 row + 1 for batch header + 1 for batch trailer
        if (sourceCode === Sources.HEADER_BATCH_O) {
            return (0, roundingLib_1.sum)(batchRowQuantity, 2).toString();
        }
        // Each installment for batch A and J has 2 rows + 1 for batch header + 1 for batch trailer
        return (0, roundingLib_1.sum)((0, roundingLib_1.multiply)(batchRowQuantity, 2), 2).toString();
    }
    function getPixQrCode(qrCode) {
        return qrCode === null || qrCode === void 0 ? void 0 : qrCode.replace("https://", "");
    }
    function getPixHeaderIdentification(isPixFile) {
        return isPixFile ? "PIX" : "";
    }
    function isSourceHeaderAJO(sourceCode) {
        return sourceCode === Sources.HEADER_BATCH_A || sourceCode === Sources.HEADER_BATCH_J || sourceCode === Sources.HEADER_BATCH_O;
    }
    function isSourceHeaderJ(sourceCode) {
        return sourceCode === Sources.HEADER_BATCH_J;
    }
    function getPayeeFederalTaxRegistration(row) {
        return row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorFederalTaxRegistration] || row[cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeFederalTaxRegistration];
    }
    function getPayeeId(row) {
        return row[cnabUtilsLib_1.Cnab240SavedSearchFields.VendorId] || row[cnabUtilsLib_1.Cnab240SavedSearchFields.EmployeeId];
    }
    function getInstallmentNumber(row) {
        return row[cnabUtilsLib_1.Cnab240SavedSearchFields.InstallmentNumber] || installment_1.DefaultInstallmentNumber;
    }
});
