/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../dao/cnabDeliveryFileDAO", "../../types/cnabDeliveryFile", "../../types/cnabGenerationPurpose", "./CnabDeliveryProcessTemplate", "../../types/cnabDeliveryFileStatus", "../../const/translationKeys", "../../lib/cnabLogLib", "../../translator/translator", "../../entity/cnabDeliveryFileEntity", "../../lib/cnabBankSlipLib", "../../entity/bankingInformationEntity", "../../types/transaction", "../../entity/paymentFileStatusEntity", "../../entity/installmentEntity", "../../entity/bankSlipPluginEntity", "../../lib/bankSlipGenerationLib", "../../dao/fileDAO", "../../types/installment", "../../lib/logUtilsLib"], function (require, exports, tslib_1, log, cnabDeliveryFileDAO_1, cnabDeliveryFile_1, cnabGenerationPurpose_1, CnabDeliveryProcessTemplate_1, cnabDeliveryFileStatus_1, translationKeys_1, cnabLogLib_1, translator_1, cnabDeliveryFileEntity_1, cnabBankSlipLib_1, bankingInformationEntity_1, transaction_1, paymentFileStatusEntity_1, installmentEntity_1, bankSlipPluginEntity_1, bankSlipGenerationLib_1, fileDAO_1, installment_1, logUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabDeliveryProcess400 = void 0;
    var CnabDeliveryProcess400 = /** @class */ (function (_super) {
        tslib_1.__extends(CnabDeliveryProcess400, _super);
        function CnabDeliveryProcess400() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.currentNossoNumero = 0;
            return _this;
        }
        CnabDeliveryProcess400.prototype.getGenerationFailedStatus = function (generationPurpose) {
            return this.purposeGeneratesBankSlip(generationPurpose)
                ? cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailed
                : cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed;
        };
        CnabDeliveryProcess400.prototype.getPaymentFileStatus = function (generationPurpose) {
            if (this.purposeGeneratesBankSlip(generationPurpose)) {
                return (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Generated).id;
            }
            return (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.PendingBankProcessing).id;
        };
        CnabDeliveryProcess400.prototype.setAdditionalInstallmentFields = function (additionalInstallmentFields) {
            var hasInstallments = additionalInstallmentFields.hasInstallments, installmentFields = additionalInstallmentFields.installmentFields, cnabDeliveryFile = additionalInstallmentFields.cnabDeliveryFile, preparedInstallment = additionalInstallmentFields.preparedInstallment;
            if (!this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose))
                return;
            var _a = preparedInstallment.bankSlipData, nossoNumero = _a.nossoNumero, nossoNumeroCheckDigit = _a.nossoNumeroCheckDigit, bankSlipFileId = _a.bankSlipFileId, barcodeNumber = _a.barcodeNumber;
            if (hasInstallments) {
                var line = preparedInstallment.installmentNumber - 1;
                installmentFields.push({ id: installment_1.InstallmentFields.NossoNumero, value: nossoNumero, line: line }, { id: installment_1.InstallmentFields.NossoNumeroDv, value: nossoNumeroCheckDigit, line: line }, { id: installment_1.InstallmentFields.BarcodeNumber, value: barcodeNumber, line: line }, { id: installment_1.InstallmentFields.BankSlipFileId, value: bankSlipFileId, line: line });
            }
            else {
                installmentFields.push({ id: transaction_1.TransactionFields.NossoNumero, value: nossoNumero }, { id: transaction_1.TransactionFields.NossoNumeroCheckDigit, value: nossoNumeroCheckDigit }, { id: transaction_1.TransactionFields.BarCode, value: barcodeNumber }, { id: transaction_1.TransactionFields.BankSlipFileId, value: bankSlipFileId });
            }
        };
        CnabDeliveryProcess400.prototype.updateInitialCnabDeliveryFileStatus = function (cnabDeliveryFile) {
            var status = this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose)
                ? cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingBankSlips
                : cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingCNABFile;
            (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(cnabDeliveryFile.id, status);
        };
        CnabDeliveryProcess400.prototype.allocateBankSlipNossoNumero = function (cnabDeliveryFile, preparedInstallment) {
            if (this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose)) {
                if (this.currentNossoNumero === 0) {
                    this.currentNossoNumero = Number(cnabDeliveryFile.bankingInformation.currentNossoNumero);
                }
                else {
                    this.currentNossoNumero++;
                }
                preparedInstallment.bankSlipData = { nossoNumero: String(this.currentNossoNumero) };
            }
        };
        CnabDeliveryProcess400.prototype.updateBankingInformationNossoNumero = function (cnabDeliveryFile) {
            if (this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose)) {
                (0, bankingInformationEntity_1.incrementBankingInformationNossoNumero)(cnabDeliveryFile.bankingInformation.id, this.currentNossoNumero);
            }
        };
        CnabDeliveryProcess400.prototype.generateBankSlip = function (cnabDeliveryFile, transactionId, preparedInstallments) {
            var _this = this;
            var _a, _b, _c, _d;
            if (!this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose))
                return;
            // Fetch installments data to generate bank slip
            var cnabDeliveryFileProcessingData = (0, cnabDeliveryFileEntity_1.getCnabDataByInvoiceId)(Number(transactionId));
            if (cnabDeliveryFileProcessingData.bank.bankSlipGenerationDisabled) {
                return;
            }
            if (cnabDeliveryFileProcessingData.bank.logo) {
                cnabDeliveryFileProcessingData.bank.logoUrl = (0, fileDAO_1.getFileUrlFromId)(cnabDeliveryFileProcessingData.bank.logo).replace(/&/g, "&amp;");
            }
            if (!((_a = cnabDeliveryFileProcessingData.bank) === null || _a === void 0 ? void 0 : _a.bankSlipPluginId)) {
                log.error("generateBankSlip", "".concat(cnabDeliveryFileProcessingData.bank.name, " does not have a Bank Slip Plug-in"));
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: cnabDeliveryFile.id,
                    invoice: transactionId,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_BANK_SLIP_PLUGIN_ERROR_MSG, [
                        (_b = cnabDeliveryFileProcessingData.bank) === null || _b === void 0 ? void 0 : _b.name,
                        (_c = cnabDeliveryFileProcessingData.bank) === null || _c === void 0 ? void 0 : _c.name
                    ])
                });
                return;
            }
            if (!((_d = cnabDeliveryFileProcessingData.bank) === null || _d === void 0 ? void 0 : _d.bankSlipTemplateId)) {
                log.error("generateBankSlip", "".concat(cnabDeliveryFileProcessingData.bank.name, " does not have a Bank Slip Template"));
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: cnabDeliveryFile.id,
                    invoice: transactionId,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_BANK_SLIP_TEMPLATE_ERROR_MSG, [
                        cnabDeliveryFileProcessingData.bank.name,
                        cnabDeliveryFileProcessingData.bank.name
                    ])
                });
                return;
            }
            var bankSlipPluginImplementation = new bankSlipPluginEntity_1.BankSlipPluginImplementation(cnabDeliveryFileProcessingData.bank.bankSlipPluginId);
            var bankSlipTemplateFile = (0, bankSlipGenerationLib_1.loadBankSlipTemplateById)(cnabDeliveryFileProcessingData.bank.bankSlipTemplateId);
            var templateUtils = (0, bankSlipGenerationLib_1.getTemplateUtils)();
            preparedInstallments.forEach(function (preparedInstallment) {
                // Use the "nosso numero" created on allocateBankSlipNossoNumero
                cnabDeliveryFileProcessingData.bankingInformation.currentNossoNumero = preparedInstallment.bankSlipData.nossoNumero;
                var installment = _this.filterInstallmentsByNumber(cnabDeliveryFileProcessingData.installments, preparedInstallment.installmentNumber);
                var bankSlipPluginData = (0, cnabBankSlipLib_1.getBankSlipPluginData)(bankSlipPluginImplementation, cnabDeliveryFileProcessingData.bank, cnabDeliveryFileProcessingData.bankingInformation, installment);
                var dataSource = {
                    transaction: cnabDeliveryFileProcessingData.transaction,
                    bankSlipPluginData: bankSlipPluginData,
                    installment: installment,
                    customer: cnabDeliveryFileProcessingData.customer,
                    subsidiary: cnabDeliveryFileProcessingData.subsidiary,
                    term: cnabDeliveryFileProcessingData.term,
                    bankingInformation: cnabDeliveryFileProcessingData.bankingInformation,
                    bank: cnabDeliveryFileProcessingData.bank
                };
                (0, logUtilsLib_1.logLargeText)(JSON.stringify(dataSource), logUtilsLib_1.LogType.Debug, "reduce stage: dataSource");
                if (_this.isBankSlipDataSourceValid(dataSource, cnabDeliveryFile.id)) {
                    var bankSlipFileId = (0, bankSlipGenerationLib_1.generateInstallmentBankSlip)(dataSource, bankSlipTemplateFile, templateUtils);
                    if (bankSlipFileId) {
                        preparedInstallment.bankSlipData.bankSlipFileId = bankSlipFileId;
                        preparedInstallment.bankSlipData.barcodeNumber = dataSource.bankSlipPluginData.manualBarCode;
                        preparedInstallment.bankSlipData.nossoNumeroCheckDigit = dataSource.bankSlipPluginData.nossoNumero.nossoNumeroDV;
                    }
                    else {
                        log.error("Invalid data source for installment", preparedInstallment.installmentNumber);
                        (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                            cnabFileId: cnabDeliveryFile.id,
                            invoice: transactionId,
                            installment: preparedInstallment.installmentNumber,
                            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_INVALID_BANK_SLIP_DATA_SOURCE_ERROR_MSG)
                        });
                    }
                }
            });
        };
        CnabDeliveryProcess400.prototype.purposeGeneratesBankSlip = function (generationPurpose) {
            return generationPurpose === cnabGenerationPurpose_1.CnabGenerationPurposeValues.GenerateBankSlip;
        };
        CnabDeliveryProcess400.prototype.bankSlipPluginGenerationError = function (generationPurpose, preparedInstallment, disabledBankSlipGeneration) {
            if (disabledBankSlipGeneration) {
                return false;
            }
            return this.purposeGeneratesBankSlip(generationPurpose) && !preparedInstallment.bankSlipData.bankSlipFileId;
        };
        CnabDeliveryProcess400.prototype.setFineInterestAmount = function (_cnabDeliveryFile, _transactionId, _preparedInstallment) {
            return;
        };
        CnabDeliveryProcess400.prototype.completeCnabDeliveryFileProcess = function (cnabDeliveryFile) {
            if (this.purposeGeneratesBankSlip(cnabDeliveryFile.generationPurpose) && !cnabDeliveryFile.bankingInformation.bank.banksSlipGenerationDisabled) {
                this.completeCnabDeliveryFileWithBankSlips(cnabDeliveryFile);
            }
            else {
                _super.prototype.completeCnabDeliveryFileProcess.call(this, cnabDeliveryFile);
            }
        };
        CnabDeliveryProcess400.prototype.isBankSlipDataSourceValid = function (dataSource, cnabDeliveryFileId) {
            var TERM_DATA_SOURCE_KEY = "term";
            var propertyWithoutData = null;
            Object.keys(dataSource).forEach(function (key) {
                var _a, _b;
                if (!dataSource[key] && key !== TERM_DATA_SOURCE_KEY) {
                    (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                        cnabFileId: cnabDeliveryFileId,
                        invoice: (_a = dataSource.transaction) === null || _a === void 0 ? void 0 : _a.id,
                        installment: (_b = dataSource.installment) === null || _b === void 0 ? void 0 : _b.installmentNumber,
                        details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_DATASOURCE_PROPERTY_ERROR_MSG, [key])
                    });
                    log.error("Generate PDF", "Property ".concat(key, " does not have a value in the received data source"));
                    propertyWithoutData = key;
                }
            });
            if (propertyWithoutData) {
                return false;
            }
            return true;
        };
        CnabDeliveryProcess400.prototype.filterInstallmentsByNumber = function (installments, installmentNumber) {
            return installments.filter(function (installment) { return installment.installmentNumber == installmentNumber; })[0];
        };
        CnabDeliveryProcess400.prototype.updateCnabDeliveryFileStatus = function (cnabDeliveryFileId, processedInstallments, generatedBankSlipsQuantity) {
            var cnabDeliveryFileStatus;
            if (generatedBankSlipsQuantity === processedInstallments) {
                cnabDeliveryFileStatus = cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerated;
            }
            else if (generatedBankSlipsQuantity === 0) {
                cnabDeliveryFileStatus = cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailed;
            }
            else {
                cnabDeliveryFileStatus = cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailedPartially;
            }
            (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(cnabDeliveryFileId, cnabDeliveryFileStatus);
            return cnabDeliveryFileStatus;
        };
        CnabDeliveryProcess400.prototype.completeCnabDeliveryFileWithBankSlips = function (cnabDeliveryFile) {
            var installmentsWithGeneratedBankSlips = this.getInstallmentsWithGeneratedBankSlips(cnabDeliveryFile.installmentAndTransactionIds);
            var generatedBankSlipQty = installmentsWithGeneratedBankSlips.length;
            var processedInstallmentsQty = _super.prototype.countProcessedInstallments.call(this, cnabDeliveryFile.installmentAndTransactionIds);
            var cnabFileStatus = this.updateCnabDeliveryFileStatus(cnabDeliveryFile.id, processedInstallmentsQty, generatedBankSlipQty);
            var isPartial = false;
            if (cnabFileStatus == cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailedPartially) {
                cnabDeliveryFile.installmentAndTransactionIds = this.formatInstallmentsWithGeneratedBankSlips(installmentsWithGeneratedBankSlips);
                isPartial = true;
            }
            if (cnabFileStatus !== cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailed) {
                _super.prototype.createFileProcessingRequest.call(this, {
                    cnabDeliveryFile: cnabDeliveryFile,
                    cnabDeliveryFileId: String(cnabDeliveryFile.id),
                    reqInstallmentsAndTransactionIds: cnabDeliveryFile.installmentAndTransactionIds,
                    isPartial: isPartial,
                    processedInstallmentsQty: processedInstallmentsQty,
                    generatedBankSlipQty: generatedBankSlipQty
                });
            }
        };
        CnabDeliveryProcess400.prototype.getInstallmentsWithGeneratedBankSlips = function (installmentsAndTransactionIds) {
            var installments = (0, installmentEntity_1.getInstallmentsByTransactionIdsAndInstallmentNumbers)(installmentsAndTransactionIds);
            return installments.filter(function (installment) {
                var _a;
                var paymentFileStatusById = (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusById)(installment.paymentFileStatus)) === null || _a === void 0 ? void 0 : _a.scriptId;
                return paymentFileStatusById === cnabDeliveryFile_1.PaymentFileStatusEnum.Generated || paymentFileStatusById === cnabDeliveryFile_1.PaymentFileStatusEnum.PendingBankProcessing;
            });
        };
        CnabDeliveryProcess400.prototype.formatInstallmentsWithGeneratedBankSlips = function (installmentsWithGeneratedBankSlips) {
            var filteredInstallmentsAndTransactionIds = {};
            installmentsWithGeneratedBankSlips.forEach(function (installment) {
                var transactionId = installment.invoiceId.toString();
                if (!filteredInstallmentsAndTransactionIds[transactionId]) {
                    filteredInstallmentsAndTransactionIds[transactionId] = [];
                }
                filteredInstallmentsAndTransactionIds[transactionId].push(installment.installmentNumber);
            });
            return filteredInstallmentsAndTransactionIds;
        };
        return CnabDeliveryProcess400;
    }(CnabDeliveryProcessTemplate_1.CnabDeliveryProcessTemplate));
    exports.CnabDeliveryProcess400 = CnabDeliveryProcess400;
});
