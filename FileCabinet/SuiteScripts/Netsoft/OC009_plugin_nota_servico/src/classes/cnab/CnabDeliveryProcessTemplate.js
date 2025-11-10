/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "../lib/external/tslib", "N/log", "../../dao/cnabDeliveryFileDAO", "../../const/translationKeys", "../../lib/cnabLogLib", "../../translator/translator", "../../entity/installmentEntity", "../../types/transaction", "../../entity/transactionEntity", "../../entity/paymentFileStatusEntity", "../../lib/lfbApiLib", "../../lib/datetimeLib", "../../entrypoints/spa/constants", "../../const/constants", "../../entity/folderEntity", "../../types/paymentFileStatus", "../../entity/cnabDeliveryFileEntity", "../../lib/cnabPluginLib", "../../lib/roundingLib", "../../lib/formatLib", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../../types/installment"], function (require, exports, tslib_1, log, cnabDeliveryFileDAO_1, translationKeys_1, cnabLogLib_1, translator_1, installmentEntity_1, transaction_1, transactionEntity_1, paymentFileStatusEntity_1, lfbApiLib_1, datetimeLib_1, constants_1, constants_2, folderEntity_1, paymentFileStatus_1, cnabDeliveryFileEntity_1, cnabPluginLib_1, roundingLib_1, formatLib_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, installment_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabDeliveryProcessTemplate = void 0;
    var CnabDeliveryProcessTemplate = /** @class */ (function () {
        function CnabDeliveryProcessTemplate() {
        }
        CnabDeliveryProcessTemplate.prototype.allocateBankSlipNossoNumero = function (_cnabFileDataSource, _preparedInstallment) {
            return;
        };
        CnabDeliveryProcessTemplate.prototype.updateBankingInformationNossoNumero = function (_cnabDeliveryFile) {
            return;
        };
        CnabDeliveryProcessTemplate.prototype.setAdditionalInstallmentFields = function (_additionalInstallmentFields) {
            return;
        };
        CnabDeliveryProcessTemplate.prototype.generateBankSlip = function (_cnabDeliveryFile, _transactionId, _preparedInstallment) {
            return;
        };
        CnabDeliveryProcessTemplate.prototype.bankSlipPluginGenerationError = function (_generationPurpose, _preparedInstallment, _disabledBankSlipGeneration) {
            return false;
        };
        CnabDeliveryProcessTemplate.prototype.setFineInterestAmount = function (cnabDeliveryFile, transactionId, preparedInstallments) {
            var paymentData = JSON.parse(cnabDeliveryFile.paymentData);
            preparedInstallments.forEach(function (preparedInstallment) {
                var installmentKey = "".concat(transactionId, "-").concat(preparedInstallment.installmentNumber);
                preparedInstallment.fineAmount = (0, cnabPluginLib_1.getCurrencyValueFromPaymentData)(paymentData, installmentKey, "fine");
                preparedInstallment.interestAmount = (0, cnabPluginLib_1.getCurrencyValueFromPaymentData)(paymentData, installmentKey, "interest");
            });
        };
        CnabDeliveryProcessTemplate.prototype.getGenerationFailedStatus = function (_generationPurpose) {
            return cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed;
        };
        CnabDeliveryProcessTemplate.prototype.handleAlreadyProcessedInstallments = function (cnabDeliveryFile) {
            var installmentsStatus = (0, installmentEntity_1.getCnabDeliveryFileInstallmentsStatus)(cnabDeliveryFile.installmentAndTransactionIds, (0, formatLib_1.parseDateValue)(String(cnabDeliveryFile.startDate)), (0, formatLib_1.parseDateValue)(String(cnabDeliveryFile.endDate)));
            var alreadyProcessedObject = this.handleProcessedInstallments(cnabDeliveryFile, installmentsStatus);
            cnabDeliveryFile.installmentAndTransactionIds = alreadyProcessedObject.installmentAndTransactionIds;
            cnabDeliveryFile.alreadyProcessedCount = alreadyProcessedObject.alreadyProcessedCount;
        };
        CnabDeliveryProcessTemplate.prototype.updateInitialCnabDeliveryFileStatus = function (cnabDeliveryFile) {
            (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(cnabDeliveryFile.id, cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingCNABFile);
        };
        CnabDeliveryProcessTemplate.prototype.getPaymentFileStatus = function (_generationPurpose) {
            return (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Generated).id;
        };
        CnabDeliveryProcessTemplate.prototype.updateInstallmentFields = function (cnabDeliveryFile, transactionId, preparedInstallments) {
            var term = (0, transactionEntity_1.getTermByTransactionId)(transactionId);
            if (term === null || term === void 0 ? void 0 : term.installment) {
                this.updateTransactionInstallmentFields(cnabDeliveryFile, transactionId, preparedInstallments, term);
            }
            else {
                this.updateCnabPaymentFields(cnabDeliveryFile, transactionId, preparedInstallments);
            }
        };
        CnabDeliveryProcessTemplate.prototype.purposeGeneratesBankSlip = function (_generationPurpose) {
            return false;
        };
        CnabDeliveryProcessTemplate.prototype.prepareCnabDeliveryFile = function (cnabDeliveryFile, batchSize) {
            this.updateInitialCnabDeliveryFileStatus(cnabDeliveryFile);
            this.handleAlreadyProcessedInstallments(cnabDeliveryFile);
            return this.prepareInstallments(cnabDeliveryFile, batchSize);
        };
        CnabDeliveryProcessTemplate.prototype.processInstallment = function (cnabDeliveryFile, transactionId, preparedInstallments) {
            this.setFineInterestAmount(cnabDeliveryFile, transactionId, preparedInstallments);
            this.generateBankSlip(cnabDeliveryFile, transactionId, preparedInstallments);
            this.updateInstallmentFields(cnabDeliveryFile, transactionId, preparedInstallments);
        };
        CnabDeliveryProcessTemplate.prototype.completeCnabDeliveryFileProcess = function (cnabDeliveryFile) {
            this.createFileProcessingRequest({
                cnabDeliveryFile: cnabDeliveryFile,
                cnabDeliveryFileId: String(cnabDeliveryFile.id),
                reqInstallmentsAndTransactionIds: cnabDeliveryFile.installmentAndTransactionIds,
                isPartial: false,
                processedInstallmentsQty: this.countProcessedInstallments(cnabDeliveryFile.installmentAndTransactionIds)
            });
        };
        CnabDeliveryProcessTemplate.prototype.updateTransactionInstallmentFields = function (cnabDeliveryFile, transactionId, preparedInstallments, term) {
            var _this = this;
            var installmentFields = [];
            preparedInstallments.forEach(function (preparedInstallment) {
                if (!_this.bankSlipPluginGenerationError(cnabDeliveryFile.generationPurpose, preparedInstallment, cnabDeliveryFile.bankingInformation.bank.banksSlipGenerationDisabled)) {
                    var line = preparedInstallment.installmentNumber - 1;
                    installmentFields.push({ id: installment_1.InstallmentFields.CnabDeliveryFile, value: cnabDeliveryFile.id, line: line }, { id: installment_1.InstallmentFields.PaymentFileStatus, value: _this.getPaymentFileStatus(cnabDeliveryFile.generationPurpose), line: line }, { id: installment_1.InstallmentFields.FineAmount, value: preparedInstallment.fineAmount, line: line }, { id: installment_1.InstallmentFields.InterestAmount, value: preparedInstallment.interestAmount, line: line });
                    if (term.fine) {
                        installmentFields.push({ id: installment_1.InstallmentFields.Fine, value: term.fine, line: line });
                    }
                    if (term.dailyinterest) {
                        installmentFields.push({ id: installment_1.InstallmentFields.DailyInterest, value: term.dailyinterest, line: line });
                    }
                    _this.setAdditionalInstallmentFields({
                        hasInstallments: true,
                        cnabDeliveryFile: cnabDeliveryFile,
                        installmentFields: installmentFields,
                        preparedInstallment: preparedInstallment
                    });
                }
            });
            (0, transactionEntity_1.updateTransactionInstallmentFields)(transactionId, installmentFields);
        };
        CnabDeliveryProcessTemplate.prototype.updateCnabPaymentFields = function (cnabDeliveryFile, transactionId, preparedInstallments) {
            var _this = this;
            preparedInstallments.forEach(function (preparedInstallment) {
                if (!_this.bankSlipPluginGenerationError(cnabDeliveryFile.generationPurpose, preparedInstallment, cnabDeliveryFile.bankingInformation.bank.banksSlipGenerationDisabled)) {
                    var cnabPaymentFields = [
                        { id: transaction_1.TransactionCnabPaymentFields.DeliveryFile, value: cnabDeliveryFile.id },
                        { id: transaction_1.TransactionCnabPaymentFields.PaymentFileStatus, value: _this.getPaymentFileStatus(cnabDeliveryFile.generationPurpose) },
                        { id: transaction_1.TransactionCnabPaymentFields.FineAmount, value: preparedInstallment.fineAmount },
                        { id: transaction_1.TransactionCnabPaymentFields.InterestAmount, value: preparedInstallment.interestAmount }
                    ];
                    _this.setAdditionalInstallmentFields({
                        hasInstallments: false,
                        cnabDeliveryFile: cnabDeliveryFile,
                        installmentFields: cnabPaymentFields,
                        preparedInstallment: preparedInstallment
                    });
                    (0, transactionEntity_1.updateCnabPaymentFields)(transactionId, cnabPaymentFields);
                }
            });
        };
        CnabDeliveryProcessTemplate.prototype.prepareInstallments = function (cnabDeliveryFile, batchSize) {
            var _a;
            var preparedInstallments = [];
            var batchIndex = 0;
            var installmentsTotal = 0;
            var previousTransaction = null;
            for (var transactionId in cnabDeliveryFile.installmentAndTransactionIds) {
                for (var _i = 0, _b = cnabDeliveryFile.installmentAndTransactionIds[transactionId]; _i < _b.length; _i++) {
                    var installmentNumber = _b[_i];
                    if ((previousTransaction && previousTransaction !== transactionId) || installmentsTotal === batchSize) {
                        batchIndex++;
                        installmentsTotal = 0;
                    }
                    var preparedInstallment = { installmentNumber: installmentNumber };
                    this.allocateBankSlipNossoNumero(cnabDeliveryFile, preparedInstallment);
                    if ((_a = preparedInstallments[batchIndex]) === null || _a === void 0 ? void 0 : _a.installments) {
                        preparedInstallments[batchIndex].installments.push(preparedInstallment);
                    }
                    else {
                        preparedInstallments.push(tslib_1.__assign(tslib_1.__assign({}, preparedInstallments[batchIndex]), { transactionId: Number(transactionId), cnabDeliveryFileId: cnabDeliveryFile.id, installments: [preparedInstallment] }));
                    }
                    if (installmentsTotal === batchSize) {
                        batchIndex++;
                        installmentsTotal = 0;
                    }
                    previousTransaction = transactionId;
                    installmentsTotal++;
                }
            }
            this.handleCnabDeliveryFileStatusUpdate(cnabDeliveryFile, preparedInstallments);
            return preparedInstallments;
        };
        CnabDeliveryProcessTemplate.prototype.handleCnabDeliveryFileStatusUpdate = function (cnabDeliveryFile, preparedInstallments) {
            if (preparedInstallments.length === 0) {
                if (cnabDeliveryFile.alreadyProcessedCount === 0) {
                    (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(cnabDeliveryFile.id, this.getGenerationFailedStatus(cnabDeliveryFile.generationPurpose));
                    (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                        cnabFileId: cnabDeliveryFile.id,
                        details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_NO_BANK_SLIPS_GENERATED_ERROR_MSG)
                    });
                }
                else {
                    (0, cnabDeliveryFileDAO_1.updateCnabDeliveryFileWithStatus)(cnabDeliveryFile.id, cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
                }
            }
            else {
                this.updateBankingInformationNossoNumero(cnabDeliveryFile);
            }
        };
        CnabDeliveryProcessTemplate.prototype.formatInstallmentsAndTransactionIdsAsRequestParameter = function (installmentsAndTransactionIds) {
            var installments = [];
            if (installmentsAndTransactionIds) {
                Object.keys(installmentsAndTransactionIds).forEach(function (transactionId) {
                    installmentsAndTransactionIds[transactionId].forEach(function (installmentNumber) {
                        installments.push("".concat(transactionId, "|").concat(installmentNumber));
                    });
                });
            }
            return installments;
        };
        CnabDeliveryProcessTemplate.prototype.countProcessedInstallments = function (installmentsAndTransactionIds) {
            var processedInstallmentsQty = 0;
            Object.keys(installmentsAndTransactionIds).forEach(function (transactionId) {
                processedInstallmentsQty += installmentsAndTransactionIds[transactionId].length;
            });
            return processedInstallmentsQty;
        };
        CnabDeliveryProcessTemplate.prototype.createFileProcessingRequest = function (fileProcessingRequest) {
            var cnabDeliveryFile = fileProcessingRequest.cnabDeliveryFile, cnabDeliveryFileId = fileProcessingRequest.cnabDeliveryFileId, reqInstallmentsAndTransactionIds = fileProcessingRequest.reqInstallmentsAndTransactionIds, isPartial = fileProcessingRequest.isPartial, processedInstallmentsQty = fileProcessingRequest.processedInstallmentsQty, _a = fileProcessingRequest.generatedBankSlipQty, generatedBankSlipQty = _a === void 0 ? 0 : _a;
            var result = (0, lfbApiLib_1.createLFBFileProcessingRequest)({
                requestType: lfbApiLib_1.LfbRequestType.Build,
                fileLayoutId: String(cnabDeliveryFile.fileLayout),
                subsidiaryId: String(cnabDeliveryFile.subsidiary),
                startDate: (0, datetimeLib_1.formatDateStringToISOString)(String(cnabDeliveryFile.startDate)),
                endDate: (0, datetimeLib_1.formatDateStringToISOString)(String(cnabDeliveryFile.endDate)),
                requestParameters: {
                    installmentsAndTransactionIds: this.formatInstallmentsAndTransactionIdsAsRequestParameter(reqInstallmentsAndTransactionIds),
                    bankingInformationId: cnabDeliveryFile.bankingInformation.id,
                    isPartial: isPartial,
                    processedQty: processedInstallmentsQty,
                    generatedBankSlipQty: generatedBankSlipQty
                },
                processInExpressQueue: true,
                processedFileFolderId: cnabDeliveryFile.bankingInformation.bank.deliveryFileFolderId || folderEntity_1.USER_DOCUMENTS_FOLDER_ID,
                sourceRecordType: constants_1.CnabDeliveryFileRecordType,
                sourceRecordId: cnabDeliveryFileId,
                appId: constants_2.Constants.SUITEAPP_ID
            });
            log.debug("LFB API result for CNAB Delivery File ".concat(cnabDeliveryFile.id), result);
        };
        // TO DO: Refactor how to handle with already processed installments - INIT
        CnabDeliveryProcessTemplate.prototype.handleProcessedInstallments = function (cnabDeliveryFile, installmentsStatusAndAmount) {
            var _a;
            var paymentData = cnabDeliveryFile.paymentData ? JSON.parse(cnabDeliveryFile.paymentData) || {} : {};
            var newInstallmentsAndTransactions = {};
            var alreadyProcessedCount = 0;
            var newAmount = cnabDeliveryFile.totalAmount;
            for (var transactionId in cnabDeliveryFile.installmentAndTransactionIds) {
                for (var _i = 0, _b = cnabDeliveryFile.installmentAndTransactionIds[transactionId]; _i < _b.length; _i++) {
                    var installmentNumber = _b[_i];
                    _a = this.treatProcessedInstallment({
                        installmentsStatusAndAmount: installmentsStatusAndAmount,
                        newInstallmentsAndTransactions: newInstallmentsAndTransactions,
                        paymentData: paymentData,
                        transactionId: transactionId,
                        installmentNumber: installmentNumber,
                        cnabFileId: cnabDeliveryFile.id,
                        currentAmount: newAmount,
                        alreadyProcessedCount: alreadyProcessedCount
                    }), newInstallmentsAndTransactions = _a[0], newAmount = _a[1], alreadyProcessedCount = _a[2];
                }
            }
            if (alreadyProcessedCount > 0) {
                (0, cnabDeliveryFileEntity_1.updateCnabDeliveryFields)(cnabDeliveryFile.id, newAmount, (0, cnabDeliveryFileDAO_1.stringifyInstallmentAndTransactionIds)(newInstallmentsAndTransactions));
            }
            return {
                installmentAndTransactionIds: newInstallmentsAndTransactions,
                alreadyProcessedCount: alreadyProcessedCount
            };
        };
        CnabDeliveryProcessTemplate.prototype.treatProcessedInstallment = function (installmentData) {
            var installmentKey = "".concat(installmentData.transactionId, "-").concat(installmentData.installmentNumber);
            var newAmount = installmentData.currentAmount;
            if (this.isInstallmentAlreadyProcessed(installmentData, installmentKey)) {
                var fineAmount = (0, cnabPluginLib_1.getCurrencyValueFromPaymentData)(installmentData.paymentData, installmentKey, "fine");
                var interestAmount = (0, cnabPluginLib_1.getCurrencyValueFromPaymentData)(installmentData.paymentData, installmentKey, "interest");
                newAmount = (0, roundingLib_1.minus)(installmentData.currentAmount, (0, roundingLib_1.sum)(installmentData.installmentsStatusAndAmount[installmentKey].amountRemaining, fineAmount, interestAmount));
                (0, cnabLogLib_1.createDeliveryFileLogRecord)({
                    cnabFileId: Number(installmentData.cnabFileId),
                    invoice: Number(installmentData.transactionId),
                    installment: installmentData.installmentNumber,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_INSTALLMENT_ALREADY_PROCESSED_MSG)
                });
                installmentData.alreadyProcessedCount++;
            }
            else {
                if (!installmentData.newInstallmentsAndTransactions[installmentData.transactionId]) {
                    installmentData.newInstallmentsAndTransactions[installmentData.transactionId] = [];
                }
                installmentData.newInstallmentsAndTransactions[installmentData.transactionId].push(installmentData.installmentNumber);
            }
            return [installmentData.newInstallmentsAndTransactions, newAmount, installmentData.alreadyProcessedCount];
        };
        CnabDeliveryProcessTemplate.prototype.isInstallmentAlreadyProcessed = function (installmentTreatmentData, installmentKey) {
            var installmentStatusAndAmount = installmentTreatmentData === null || installmentTreatmentData === void 0 ? void 0 : installmentTreatmentData.installmentsStatusAndAmount[installmentKey];
            var installmentPaymentData = installmentTreatmentData === null || installmentTreatmentData === void 0 ? void 0 : installmentTreatmentData.paymentData[installmentKey];
            return !!installmentStatusAndAmount && installmentStatusAndAmount.status === paymentFileStatus_1.PaymentFileStatusValues.Generated && !(installmentPaymentData === null || installmentPaymentData === void 0 ? void 0 : installmentPaymentData.isPix);
        };
        return CnabDeliveryProcessTemplate;
    }());
    exports.CnabDeliveryProcessTemplate = CnabDeliveryProcessTemplate;
});
