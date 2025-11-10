/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/record", "N/file", "../dao/returnFileOccurrenceDAO", "../entity/returnOccurrenceStatusEntity", "../entity/paymentFileStatusEntity", "../entity/fineInterestEntity", "../dao/itemDAO", "./financeChargesLib", "./roundingLib", "./formatLib", "../types/paymentFileStatus", "../entity/invoiceEntity", "./cnabEmailLib", "../entity/bankingInformationEntity", "./cnabLogLib", "../translator/translator", "../const/translationKeys", "N/log", "../entity/vendorBillEntity", "../entity/transactionEntity", "../entity/termEntity", "../entity/cnabDeliveryFileEntity", "./installmentsLib", "../entity/bankSlipPluginEntity", "./cnabUtilsLib", "./datetimeLib", "../entity/installmentEntity", "./bankSlipGenerationLib", "../types/cnabDeliveryFile", "../types/fineInterest", "../types/installment", "../types/paymentSublist", "../types/returnFileOccurrence", "../types/returnOccurrenceStatus", "../types/billPayment", "../types/fineInterestPurchase", "../types/transaction", "../types/cnabStandard", "../dao/bankDAO", "../const/constants"], function (require, exports, tslib_1, record, file, returnFileOccurrenceDAO_1, returnOccurrenceStatusEntity_1, paymentFileStatusEntity_1, fineInterestEntity_1, itemDAO_1, financeChargesLib_1, roundingLib_1, formatLib_1, paymentFileStatus_1, invoiceEntity_1, cnabEmailLib_1, bankingInformationEntity_1, cnabLogLib_1, translator_1, translationKeys_1, log, vendorBillEntity_1, transactionEntity_1, termEntity_1, cnabDeliveryFileEntity_1, installmentsLib_1, bankSlipPluginEntity_1, cnabUtilsLib_1, datetimeLib_1, installmentEntity_1, bankSlipGenerationLib_1, cnabDeliveryFile_1, fineInterest_1, installment_1, paymentSublist_1, returnFileOccurrence_1, returnOccurrenceStatus_1, billPayment_1, fineInterestPurchase_1, transaction_1, cnabStandard_1, bankDAO_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleReturnFileBankSlipGeneration = exports.processChangeDueDateRequestWithoutBankSlip = exports.processChangeDueDateRequestWithBankSlip = exports.processChangeDueDateRequest = exports.getBankSlipPluginData = exports.setGLAccountIdToPayment = exports.applyPayment = exports.applyVendorPayment = exports.updateInstallmentPaymentFileStatusToRegistered = exports.updateInstallmentPaymentFileStatus = exports.updateInstallmentFields = exports.setInstallmentValues = exports.getFirstInstallmentStatus = exports.createReturnFileOccurrence = exports.createCustomerPayment = exports.createEmployeePayment = exports.createVendorPayment = void 0;
    /**
     * Creates a vendor payment and apply to the given transaction/installment and Fine and Interest on Purchase transaction when applicable
     * @param {PaymentParams} paymentParams Object with vendor payment data
     */
    var createVendorPayment = function (paymentParams) {
        try {
            var vendorBillInstallmentData = (0, vendorBillEntity_1.getVendorBillInstallmentData)(paymentParams.transactionId, paymentParams.installmentNumber);
            var fineInterestTransactionId = createFineInterest(paymentParams, vendorBillInstallmentData);
            var vendorPaymentId = (0, exports.applyVendorPayment)(paymentParams, fineInterestTransactionId);
            if (vendorPaymentId) {
                (0, exports.updateInstallmentPaymentFileStatus)(paymentParams.transactionId, paymentParams.installmentNumber, cnabDeliveryFile_1.PaymentFileStatusEnum.Paid);
                (0, exports.createReturnFileOccurrence)({
                    cnabReturnFileId: paymentParams.cnabReturnFileId,
                    occurrenceCode: paymentParams.occurrenceCode,
                    occurrenceDetails: paymentParams.occurrenceDetails,
                    installmentNumber: paymentParams.installmentNumber,
                    transactionId: paymentParams.transactionId,
                    rowNumber: paymentParams.rowNumber,
                    status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid
                });
            }
        }
        catch (error) {
            var cnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_CANNOT_APPLY_BILL_PAYMENT_ERROR_MSG, [error.message]));
            (0, cnabLogLib_1.createReturnFileLogRecord)(cnabLogData);
            log.error("Error when creating vendor payment", error);
        }
    };
    exports.createVendorPayment = createVendorPayment;
    /**
     * Creates an employee payment and apply to the given transaction
     * @param {PaymentParams} paymentParams Object with payment data
     */
    var createEmployeePayment = function (paymentParams) {
        try {
            var hasLineToApply = false;
            var employeeId = (0, transactionEntity_1.getEntityIdByTransactionId)(paymentParams.transactionId);
            var employeePaymentRecord = record.create({
                type: record.Type.VENDOR_PAYMENT,
                isDynamic: true
            });
            var employeePaymentData = (0, bankingInformationEntity_1.getEmployeePaymentDataByTransactionId)(paymentParams.transactionId);
            paymentParams.isCentralizedPayment = (0, transactionEntity_1.isCentralizedPaymentTransaction)(paymentParams.transactionId, paymentParams.installmentNumber);
            paymentParams.bankNameAndGLAccount = employeePaymentData;
            if (paymentParams.isCentralizedPayment) {
                var centralizedPaymentGlAccount = (0, transactionEntity_1.getCentralizedPaymentBankNameAndGLAccount)(paymentParams.transactionId, paymentParams.installmentNumber);
                paymentParams.bankNameAndGLAccount.bankInfoName = centralizedPaymentGlAccount.bankInfoName;
                paymentParams.bankNameAndGLAccount.glAccountId = centralizedPaymentGlAccount.glAccountId;
                paymentParams.bankNameAndGLAccount.subsidiaryName = centralizedPaymentGlAccount.subsidiaryName;
            }
            employeePaymentRecord.setValue({ fieldId: billPayment_1.BillPaymentFields.Entity, value: employeeId });
            employeePaymentRecord.setValue({ fieldId: billPayment_1.BillPaymentFields.TransactionDate, value: paymentParams.creditDate });
            employeePaymentRecord.setValue({ fieldId: billPayment_1.BillPaymentFields.ApAccount, value: employeePaymentData.transactionAccount });
            var applyCount = employeePaymentRecord.getLineCount({ sublistId: billPayment_1.ApplySublist });
            for (var line = 0; line < applyCount; line++) {
                employeePaymentRecord.selectLine({ line: line, sublistId: billPayment_1.ApplySublist });
                employeePaymentRecord.setCurrentSublistValue({
                    sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                    fieldId: paymentSublist_1.PaymentSublistFields.Apply,
                    value: false
                });
                var expenseReport = employeePaymentRecord.getCurrentSublistValue({
                    fieldId: billPayment_1.BillPaymentFields.Transaction,
                    sublistId: billPayment_1.ApplySublist
                });
                if (expenseReport == paymentParams.transactionId) {
                    employeePaymentRecord.setCurrentSublistValue({
                        fieldId: paymentSublist_1.PaymentSublistFields.Apply,
                        sublistId: billPayment_1.ApplySublist,
                        value: true
                    });
                    employeePaymentRecord.setCurrentSublistValue({
                        sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                        fieldId: paymentSublist_1.PaymentSublistFields.Amount,
                        value: (0, formatLib_1.parseCurrencyValue)(paymentParams.paymentValue.toString())
                    });
                    hasLineToApply = true;
                }
            }
            var hasValidCentralizedPaymentGlAccount = validateCentralizedPaymentGlAccount(paymentParams);
            if (hasLineToApply && hasValidCentralizedPaymentGlAccount) {
                (0, exports.setGLAccountIdToPayment)(employeePaymentRecord, paymentParams);
                var employeePaymentId = employeePaymentRecord.save();
                if (employeePaymentId) {
                    (0, exports.updateInstallmentPaymentFileStatus)(paymentParams.transactionId, paymentParams.installmentNumber, cnabDeliveryFile_1.PaymentFileStatusEnum.Paid);
                    (0, exports.createReturnFileOccurrence)({
                        cnabReturnFileId: paymentParams.cnabReturnFileId,
                        occurrenceCode: paymentParams.occurrenceCode,
                        occurrenceDetails: paymentParams.occurrenceDetails,
                        installmentNumber: paymentParams.installmentNumber,
                        transactionId: paymentParams.transactionId,
                        rowNumber: paymentParams.rowNumber,
                        status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid
                    });
                }
            }
            else if (!hasValidCentralizedPaymentGlAccount) {
                createBankGLSubaccountNotFoundLogRecord(paymentParams);
            }
            else {
                (0, cnabLogLib_1.createReturnFileLogRecord)((0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_NO_APPROVED_VENDOR_TRANSACTION_MATCHES_ERROR_MSG)));
                log.error("Error when applying employee payment", "No expense report was found with ID ".concat(paymentParams.transactionId));
            }
        }
        catch (error) {
            var cnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_CANNOT_APPLY_BILL_PAYMENT_ERROR_MSG, [error.message]));
            (0, cnabLogLib_1.createReturnFileLogRecord)(cnabLogData);
            log.error("Error when creating employee payment", error);
        }
    };
    exports.createEmployeePayment = createEmployeePayment;
    /**
     * Creates a customer payment and apply to the given transaction/installment and Fine and Interest on Sales transaction when applicable
     * @param {PaymentParams} paymentParams Object with customer payment data
     */
    var createCustomerPayment = function (paymentParams) {
        try {
            var invoiceInstallmentData = (0, invoiceEntity_1.getInvoiceInstallmentData)(paymentParams.transactionId, paymentParams.installmentNumber);
            if (invoiceInstallmentData.installment.paymentFileStatusScriptId !== paymentFileStatus_1.PaymentFileStatusValues.Registered &&
                paymentParams.cnabStandard !== cnabStandard_1.CnabStandardValues.CNAB400) {
                var cnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_INSTALLMENT_NOT_REGISTERED_ERROR_MSG));
                (0, cnabLogLib_1.createReturnFileLogRecord)(cnabLogData);
                log.error("No customer payment was applied", "The installment ".concat(paymentParams.installmentNumber, " from invoice with id ").concat(paymentParams.transactionId, " should be Registered to apply a payment"));
                return;
            }
            var fineInterestTransactionId = createFineInterest(paymentParams, invoiceInstallmentData);
            var customerPaymentId = applyCustomerPayment(paymentParams, fineInterestTransactionId);
            if (customerPaymentId) {
                (0, exports.updateInstallmentPaymentFileStatus)(paymentParams.transactionId, paymentParams.installmentNumber, cnabDeliveryFile_1.PaymentFileStatusEnum.Paid);
                (0, exports.createReturnFileOccurrence)({
                    cnabReturnFileId: paymentParams.cnabReturnFileId,
                    occurrenceCode: paymentParams.occurrenceCode,
                    occurrenceDetails: paymentParams.occurrenceDetails,
                    installmentNumber: paymentParams.installmentNumber,
                    transactionId: paymentParams.transactionId,
                    rowNumber: paymentParams.rowNumber,
                    status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Paid
                });
            }
        }
        catch (error) {
            var cnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_CANNOT_APPLY_PAYMENT_ERROR_MSG, [error.message]));
            (0, cnabLogLib_1.createReturnFileLogRecord)(cnabLogData);
            log.error("Error when creating customer payment", error);
        }
    };
    exports.createCustomerPayment = createCustomerPayment;
    /**
     * Creates a return file occurrence record on CNAB Return File
     * @param {ReturnFileOccurrenceParams} returnFileOccurrenceParams Object with return file occurrence data
     */
    var createReturnFileOccurrence = function (returnFileOccurrenceParams) {
        var status = (0, returnOccurrenceStatusEntity_1.getReturnOccurrenceStatusByScriptId)(returnFileOccurrenceParams.status);
        var fields = [
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.CnabReturnFile, value: returnFileOccurrenceParams.cnabReturnFileId },
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Code, value: returnFileOccurrenceParams.occurrenceCode },
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Installment, value: returnFileOccurrenceParams.installmentNumber },
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Transaction, value: returnFileOccurrenceParams.transactionId },
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Row, value: returnFileOccurrenceParams.rowNumber },
            { id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Status, value: status.id }
        ];
        if (returnFileOccurrenceParams.occurrenceDetails) {
            fields.push({ id: returnFileOccurrence_1.ReturnFileOccurrenceFields.Details, value: returnFileOccurrenceParams.occurrenceDetails });
        }
        (0, returnFileOccurrenceDAO_1.createReturnFileOccurence)(fields);
    };
    exports.createReturnFileOccurrence = createReturnFileOccurrence;
    var getFirstInstallmentStatus = function (transaction) {
        transaction.selectLine({ line: 0, sublistId: installment_1.InstallmentRecordType });
        return transaction.getCurrentSublistValue({
            fieldId: installment_1.InstallmentFields.PaymentFileStatus,
            sublistId: installment_1.InstallmentRecordType
        });
    };
    exports.getFirstInstallmentStatus = getFirstInstallmentStatus;
    var setInstallmentValues = function (transaction, fieldValues) {
        var changedField = false;
        for (var _i = 0, fieldValues_1 = fieldValues; _i < fieldValues_1.length; _i++) {
            var fieldValue = fieldValues_1[_i];
            var previousValue = transaction.getCurrentSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: fieldValue.id
            });
            if (Number(previousValue) === Number(fieldValue.value))
                continue;
            transaction.setCurrentSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: fieldValue.id,
                value: fieldValue.value
            });
            changedField = true;
        }
        return changedField;
    };
    exports.setInstallmentValues = setInstallmentValues;
    var getTransactionFieldIdFromInstallmentFieldId = function (installmentFieldId) {
        var _a;
        var fieldsMap = (_a = {},
            _a[installment_1.InstallmentFields.PaymentFileStatus] = transaction_1.TransactionCnabPaymentFields.PaymentFileStatus,
            _a[installment_1.InstallmentFields.CnabDeliveryFile] = transaction_1.TransactionCnabPaymentFields.DeliveryFile,
            _a[installment_1.InstallmentFields.DueDate] = transaction_1.TransactionStandardFields.DueDate,
            _a[installment_1.InstallmentFields.BankSlipFileId] = transaction_1.TransactionFields.BankSlipFileId,
            _a[installment_1.InstallmentFields.BarcodeNumber] = transaction_1.TransactionFields.BarCode,
            _a);
        return fieldsMap[installmentFieldId];
    };
    var updateInstallmentFields = function (transactionId, installmentNumber, fieldValues) {
        var transactionRecordType = (0, transactionEntity_1.getTransactionRecordType)(transactionId);
        var term = (0, termEntity_1.getTermDataByTransactionId)(transactionId);
        if ((0, installmentEntity_1.transactionHasInstallments)(transactionRecordType, term.installment)) {
            for (var i = 0; i < constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS; i++) {
                try {
                    log.debug("Update transaction ".concat(transactionId, " fields attempt"), i + 1);
                    var transaction = record.load({ type: transactionRecordType, id: transactionId, isDynamic: true });
                    // We need to select and update the first line after updating other installments to keep the original
                    // transaction Due Date when an installment is updated and there is another installment already Paid
                    // Error we are avoiding: You cannot edit due dates on an Invoice with an Installment Term
                    // Issue: https://nlcorp.app.netsuite.com/app/crm/support/issuedb/issue.nl?id=140555022
                    var firstInstallmentStatus = (0, exports.getFirstInstallmentStatus)(transaction);
                    transaction.selectLine({ line: installmentNumber - 1, sublistId: installment_1.InstallmentRecordType });
                    if (!(0, exports.setInstallmentValues)(transaction, fieldValues)) {
                        return false;
                    }
                    transaction.commitLine({ sublistId: installment_1.InstallmentRecordType });
                    if (installmentNumber !== 1) {
                        transaction.selectLine({ line: 0, sublistId: installment_1.InstallmentRecordType });
                        transaction.setCurrentSublistValue({
                            sublistId: installment_1.InstallmentRecordType,
                            fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                            value: firstInstallmentStatus
                        });
                        transaction.commitLine({ sublistId: installment_1.InstallmentRecordType });
                    }
                    transaction.save();
                    break;
                }
                catch (e) {
                    handleUpdateInstallmentFieldsError(i, e);
                }
            }
            return true;
        }
        else {
            var transactionFieldValues = fieldValues.map(function (fieldValue) {
                return tslib_1.__assign(tslib_1.__assign({}, fieldValue), { id: getTransactionFieldIdFromInstallmentFieldId(fieldValue.id) });
            });
            (0, transactionEntity_1.updateCnabPaymentFields)(transactionId, transactionFieldValues);
            return true;
        }
    };
    exports.updateInstallmentFields = updateInstallmentFields;
    function handleUpdateInstallmentFieldsError(attempt, error) {
        if (shouldThrowError(attempt, error.name)) {
            log.error("Error on updateInstallmentFields", JSON.stringify(error));
            throw error;
        }
    }
    function shouldThrowError(i, exceptionName) {
        return i + 1 === constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS || exceptionName !== constants_1.Constants.RCRD_HAS_BEEN_CHANGED_ERROR;
    }
    /**
     * Updates the transaction installment payment file status with the given status
     * @param {number} transactionId Transaction internal ID
     * @param {number} installmentNumber Transaction installmente number
     * @param {PaymentFileStatusEnum} paymentFileStatus Payment file status
     * @returns {boolean} A flag to indicate if the status was updated
     */
    var updateInstallmentPaymentFileStatus = function (transactionId, installmentNumber, paymentFileStatus) {
        var status = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(paymentFileStatus);
        return (0, exports.updateInstallmentFields)(transactionId, installmentNumber, [
            {
                id: installment_1.InstallmentFields.PaymentFileStatus,
                value: status.id
            }
        ]);
    };
    exports.updateInstallmentPaymentFileStatus = updateInstallmentPaymentFileStatus;
    /**
     * Updates the invoice installment bank slip to registerd and send an email
     * @param {number} invoiceId Invoice internal ID
     * @param {number} installmentNumber Invoice installmente number
     */
    var updateInstallmentPaymentFileStatusToRegistered = function (invoiceId, installmentNumber, cnabReturnFileId) {
        if (isTransactionInstallmentPaid(invoiceId, installmentNumber)) {
            return;
        }
        var updated = (0, exports.updateInstallmentPaymentFileStatus)(invoiceId, installmentNumber, cnabDeliveryFile_1.PaymentFileStatusEnum.Registered);
        if (updated) {
            (0, cnabEmailLib_1.sendCnabEmail)(invoiceId, installmentNumber, cnabReturnFileId);
        }
    };
    exports.updateInstallmentPaymentFileStatusToRegistered = updateInstallmentPaymentFileStatusToRegistered;
    var applyVendorPayment = function (paymentParams, fineInterestTransactionId) {
        var vendorPayment = record.transform({
            fromId: paymentParams.transactionId,
            fromType: record.Type.VENDOR_BILL,
            toType: record.Type.VENDOR_PAYMENT
        });
        paymentParams.isCentralizedPayment = (0, transactionEntity_1.isCentralizedPaymentTransaction)(paymentParams.transactionId, paymentParams.installmentNumber);
        paymentParams.bankNameAndGLAccount = paymentParams.isCentralizedPayment
            ? (0, transactionEntity_1.getCentralizedPaymentBankNameAndGLAccount)(paymentParams.transactionId, paymentParams.installmentNumber)
            : getBankNameAndGLAccount(paymentParams);
        log.debug("applyVendorPayment - paymentParams", paymentParams);
        var createdPaymentId = (0, exports.applyPayment)(vendorPayment, paymentParams, fineInterestTransactionId);
        if (createdPaymentId) {
            return createdPaymentId;
        }
        var hasValidCentralizedPaymentGlAccount = validateCentralizedPaymentGlAccount(paymentParams);
        if (!hasValidCentralizedPaymentGlAccount) {
            createBankGLSubaccountNotFoundLogRecord(paymentParams);
        }
        else {
            (0, cnabLogLib_1.createReturnFileLogRecord)((0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_NO_APPROVED_VENDOR_TRANSACTION_MATCHES_ERROR_MSG)));
            log.error("Error when applying bill payment", "No transaction was found with vendor bill ".concat(paymentParams.transactionId, ", and installment ").concat(paymentParams.installmentNumber));
        }
        return null;
    };
    exports.applyVendorPayment = applyVendorPayment;
    var applyCustomerPayment = function (paymentParams, fineInterestTransactionId) {
        var customerPayment = record.transform({
            fromId: paymentParams.transactionId,
            fromType: record.Type.INVOICE,
            toType: record.Type.CUSTOMER_PAYMENT
        });
        paymentParams.bankNameAndGLAccount = (0, bankingInformationEntity_1.getBankNameAndGLAccountIdByInvoice)(paymentParams.transactionId);
        var createdPaymentId = (0, exports.applyPayment)(customerPayment, paymentParams, fineInterestTransactionId);
        if (createdPaymentId) {
            return createdPaymentId;
        }
        var cnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_NO_APPROVED_TRANSACTION_MATCHES_ERROR_MSG, [fineInterestTransactionId === null || fineInterestTransactionId === void 0 ? void 0 : fineInterestTransactionId.toString()]));
        (0, cnabLogLib_1.createReturnFileLogRecord)(cnabLogData);
        log.error("Error when applying customer payment", "No transaction was found with invoice ".concat(paymentParams.transactionId, ", installment ").concat(paymentParams.installmentNumber, " or fine and interest ").concat(fineInterestTransactionId));
        return null;
    };
    var applyPayment = function (paymentRecord, paymentParams, fineInterestTransactionId) {
        paymentRecord.setValue({
            fieldId: transaction_1.TransactionStandardFields.TransactionDate,
            value: paymentParams.creditDate
        });
        var hasLineToApply = processPaymentApplicationLines(paymentRecord, paymentParams, fineInterestTransactionId);
        var hasValidCentralizedPaymentGlAccount = validateCentralizedPaymentGlAccount(paymentParams);
        log.debug("applyPayment - params", {
            hasValidCentralizedPaymentGlAccount: hasValidCentralizedPaymentGlAccount,
            hasLineToApply: hasLineToApply,
            fineInterestTransactionId: fineInterestTransactionId
        });
        if (hasLineToApply && hasValidCentralizedPaymentGlAccount) {
            (0, exports.setGLAccountIdToPayment)(paymentRecord, paymentParams);
            return paymentRecord.save();
        }
        else {
            return null;
        }
    };
    exports.applyPayment = applyPayment;
    var setGLAccountIdToPayment = function (paymentRecord, paymentParams) {
        if (paymentParams === null || paymentParams === void 0 ? void 0 : paymentParams.bankNameAndGLAccount.glAccountId) {
            paymentRecord.setValue({
                fieldId: transaction_1.TransactionStandardFields.Account,
                value: paymentParams.bankNameAndGLAccount.glAccountId
            });
        }
        else if (paymentRecord.type === record.Type.CUSTOMER_PAYMENT) {
            var undepositedFundsCnabLogData = (0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_UNDEPOSITED_FUNDS_INFO_MSG, [paymentParams.bankNameAndGLAccount.bankInfoName]));
            (0, cnabLogLib_1.createReturnFileLogRecord)(undepositedFundsCnabLogData);
        }
    };
    exports.setGLAccountIdToPayment = setGLAccountIdToPayment;
    var processPaymentApplicationLines = function (paymentRecord, paymentParams, fineInterestTransactionId) {
        var hasLineToApply = false;
        var applyLineCount = paymentRecord.getLineCount({ sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST });
        var transactionRecordType = (0, transactionEntity_1.getTransactionRecordType)(paymentParams.transactionId);
        var term = (0, termEntity_1.getTermDataByTransactionId)(paymentParams.transactionId);
        var hasInstallments = (0, installmentEntity_1.transactionHasInstallments)(transactionRecordType, term.installment);
        for (var line = 0; line < applyLineCount; line++) {
            paymentRecord.setSublistValue({
                sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                fieldId: paymentSublist_1.PaymentSublistFields.Apply,
                line: line,
                value: false
            });
            var transactionId = paymentRecord.getSublistValue({
                sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                fieldId: paymentSublist_1.PaymentSublistFields.Transaction,
                line: line
            });
            var installment = paymentRecord.getSublistValue({
                sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                fieldId: paymentSublist_1.PaymentSublistFields.Installment,
                line: line
            });
            log.debug("processPaymentApplicationLines - transactionData", {
                transactionId: transactionId,
                installment: installment
            });
            var isDesiredInstallment = transactionId == paymentParams.transactionId && (installment == paymentParams.installmentNumber || !hasInstallments);
            var isDesiredFineInterest = fineInterestTransactionId && transactionId == fineInterestTransactionId;
            log.debug("processPaymentApplicationLines - transaction found", {
                isDesiredInstallment: isDesiredInstallment,
                isDesiredFineInterest: isDesiredFineInterest
            });
            if (isDesiredInstallment || isDesiredFineInterest) {
                paymentRecord.setSublistValue({
                    sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                    fieldId: paymentSublist_1.PaymentSublistFields.Apply,
                    line: line,
                    value: true
                });
                var paymentValue = isDesiredInstallment ? paymentParams.paymentValue : paymentParams.fineInterestValue;
                paymentRecord.setSublistValue({
                    sublistId: paymentSublist_1.PAYMENT_APPLY_SUBLIST,
                    fieldId: paymentSublist_1.PaymentSublistFields.Amount,
                    line: line,
                    value: (0, formatLib_1.parseCurrencyValue)(paymentValue.toString())
                });
                hasLineToApply = true;
            }
        }
        return hasLineToApply;
    };
    var createFineInterest = function (paymentParams, transactionInstallmentData) {
        if (!paymentParams.fineInterestValue) {
            return null;
        }
        var installment = transactionInstallmentData.installment;
        var isPurchase = !!transactionInstallmentData.vendor;
        var dueDate = convertDateToIso(installment.dueDate);
        var fineAmount = isPurchase ? transactionInstallmentData.installment.fineAmount : (0, financeChargesLib_1.calculateFine)(installment.amount, installment.fine);
        var interestAmount = isPurchase
            ? transactionInstallmentData.installment.interestAmount
            : (0, financeChargesLib_1.calculateDailyinterest)(installment.amount, installment.dailyInterest, dueDate, paymentParams.paymentDate);
        interestAmount = handleFineInterestDifference(fineAmount, interestAmount, paymentParams.fineInterestValue);
        var financeChargeItems = (0, itemDAO_1.queryDefaultFinanceChargeItemsIds)();
        var requestParameters = {
            customerId: transactionInstallmentData.customer,
            vendorId: transactionInstallmentData.vendor,
            subsidiaryId: transactionInstallmentData.subsidiary,
            invoiceId: paymentParams.transactionId,
            vendorBillId: paymentParams.transactionId,
            installmentNumber: paymentParams.installmentNumber,
            paymentDate: convertDateToIso(paymentParams.paymentDate),
            creditDate: paymentParams.creditDate ? paymentParams.creditDate : new Date(),
            fine: fineAmount,
            interest: interestAmount
        };
        var mandatoryFields = {
            account: transactionInstallmentData.account,
            location: transactionInstallmentData.location
        };
        var pendingCreationRequest = {
            fineItemId: financeChargeItems.fine,
            interestItemId: financeChargeItems.interest,
            finePurchaseItemId: financeChargeItems.finePurchase,
            interestPurchaseItemId: financeChargeItems.interestPurchase
        };
        var fineInterestTransactionType = isPurchase ? fineInterestPurchase_1.FineInterestPurchaseCustomTransactionType : fineInterest_1.FineInterestCustomTransactionType;
        return (0, fineInterestEntity_1.createFineInterestTransaction)(fineInterestTransactionType, requestParameters, mandatoryFields, pendingCreationRequest);
    };
    var handleFineInterestDifference = function (fineAmount, interestAmount, fineInterestAmount) {
        var fineInterestTotal = (0, roundingLib_1.sum)(fineAmount, interestAmount);
        var difference = (0, roundingLib_1.minus)(fineInterestAmount, fineInterestTotal);
        if (difference !== 0) {
            return applyInterestDifference(difference, interestAmount);
        }
        return interestAmount;
    };
    function applyInterestDifference(difference, interest) {
        var applyValue = 0.01;
        while (difference !== 0) {
            if (difference > 0) {
                interest = (0, roundingLib_1.sum)(interest, applyValue);
                difference = (0, roundingLib_1.minus)(difference, applyValue);
            }
            if (difference < 0) {
                interest = (0, roundingLib_1.minus)(interest, applyValue);
                difference = (0, roundingLib_1.sum)(difference, applyValue);
            }
        }
        return interest;
    }
    var convertDateToIso = function (date) {
        var day = date.getDate();
        var month = date.getMonth() + 1;
        var year = date.getFullYear();
        return "".concat(year, "-").concat(month, "-").concat(day);
    };
    function getBankNameAndGLAccount(paymentParams) {
        var term = (0, termEntity_1.getTermDataByTransactionId)(paymentParams.transactionId);
        if (term === null || term === void 0 ? void 0 : term.installment) {
            return (0, bankingInformationEntity_1.getBankNameAndGLAccountIdByTransactionAndInstallment)(paymentParams.transactionId, paymentParams.installmentNumber);
        }
        else {
            return (0, bankingInformationEntity_1.getBankNameAndGLAccountIdByTransaction)(paymentParams.transactionId);
        }
    }
    var getBankSlipPluginData = function (bankSlipPluginImplementation, bank, bankingInformation, installment) {
        var bankSlipPluginData = {
            barCode: null,
            manualBarCode: null,
            nossoNumero: null,
            beneficiaryCode: null
        };
        if (bankSlipPluginImplementation) {
            var expirationFactor = (0, cnabUtilsLib_1.getExpirationFactor)(installment.dueDate);
            bankSlipPluginData = {
                barCode: bankSlipPluginImplementation.generateBarcode({
                    bankCode: bank.compeCode,
                    bankingInformation: bankingInformation,
                    expirationFactor: expirationFactor.toString(),
                    total: installment.amount.toString()
                }),
                manualBarCode: bankSlipPluginImplementation.generateNumericIdentification({
                    bankCode: bank.compeCode,
                    bankingInformation: bankingInformation,
                    expirationFactor: expirationFactor.toString(),
                    total: installment.amount.toString()
                }),
                nossoNumero: bankSlipPluginImplementation.generateNossoNumero({
                    bankingInformation: bankingInformation
                }),
                beneficiaryCode: bankSlipPluginImplementation.generateBeneficiaryCode(bankingInformation)
            };
        }
        return bankSlipPluginData;
    };
    exports.getBankSlipPluginData = getBankSlipPluginData;
    function processChangeDueDateRequest(dueDate, returnFileParameters) {
        var transactionId = returnFileParameters.transactionId, installmentNumber = returnFileParameters.installmentNumber;
        if (isTransactionInstallmentPaid(transactionId, installmentNumber)) {
            (0, cnabLogLib_1.createReturnFileLogRecord)({
                cnabFileId: returnFileParameters.cnabReturnFileId,
                row: returnFileParameters.rowNumber,
                installment: returnFileParameters.installmentNumber,
                invoice: returnFileParameters.transactionId,
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_CHANGE_DUE_DATE_INSTALLMENT_ALREADY_PAID_ERROR)
            });
            return;
        }
        var isBankSlipGenerationDisabled = (0, bankDAO_1.queryBankSlipGenerationIsDisabledByTransactionId)(returnFileParameters.transactionId);
        if (!isBankSlipGenerationDisabled) {
            (0, exports.processChangeDueDateRequestWithBankSlip)(dueDate, returnFileParameters);
        }
        else {
            (0, exports.processChangeDueDateRequestWithoutBankSlip)(dueDate, returnFileParameters);
        }
    }
    exports.processChangeDueDateRequest = processChangeDueDateRequest;
    var handleProcessChangeDueDateUserError = function (dueDate, bankSlipParams) {
        var userFormattedDate = (0, datetimeLib_1.transformDatePartToUserPreferences)((0, datetimeLib_1.extractDatetimePartsFromISODatetime)(dueDate.toISOString()));
        (0, cnabLogLib_1.createReturnFileLogRecord)({
            cnabFileId: bankSlipParams.cnabReturnFileId,
            row: bankSlipParams.rowNumber,
            installment: bankSlipParams.installmentNumber,
            invoice: bankSlipParams.transactionId,
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_CHANGE_DUE_DATE_ERROR, [userFormattedDate])
        });
    };
    var processChangeDueDateRequestWithBankSlip = function (dueDate, returnFileParameters) {
        var _a, _b;
        var newDueDate = (0, datetimeLib_1.parseDDMMYYToDate)(dueDate);
        var pendingProcessingId = (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.PendingBankProcessing)) === null || _a === void 0 ? void 0 : _a.id;
        var newBankSlipInfo = (0, exports.handleReturnFileBankSlipGeneration)(returnFileParameters, newDueDate, pendingProcessingId);
        if (!newBankSlipInfo)
            return;
        try {
            var registeredStatusId = (_b = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Registered)) === null || _b === void 0 ? void 0 : _b.id;
            (0, exports.updateInstallmentFields)(returnFileParameters.transactionId, returnFileParameters.installmentNumber, [
                { id: installment_1.InstallmentFields.BankSlipFileId, value: newBankSlipInfo.bankSlipFileId },
                { id: installment_1.InstallmentFields.BarcodeNumber, value: newBankSlipInfo.bankSlipBarCode },
                {
                    id: installment_1.InstallmentFields.PaymentFileStatus,
                    value: registeredStatusId
                },
                { id: installment_1.InstallmentFields.DueDate, value: newDueDate }
            ]);
        }
        catch (e) {
            if (e.name === "USER_ERROR") {
                handleProcessChangeDueDateUserError(newDueDate, returnFileParameters);
                file.delete({ id: newBankSlipInfo.bankSlipFileId });
                return;
            }
            else {
                file.delete({ id: newBankSlipInfo.bankSlipFileId });
                throw e;
            }
        }
        (0, exports.createReturnFileOccurrence)(tslib_1.__assign(tslib_1.__assign({}, returnFileParameters), { status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered }));
    };
    exports.processChangeDueDateRequestWithBankSlip = processChangeDueDateRequestWithBankSlip;
    var processChangeDueDateRequestWithoutBankSlip = function (dueDate, returnFileParameters) {
        var _a;
        var newDueDate = (0, datetimeLib_1.parseDDMMYYToDate)(dueDate);
        try {
            var registeredStatusId = (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.Registered)) === null || _a === void 0 ? void 0 : _a.id;
            (0, exports.updateInstallmentFields)(returnFileParameters.transactionId, returnFileParameters.installmentNumber, [
                {
                    id: installment_1.InstallmentFields.PaymentFileStatus,
                    value: registeredStatusId
                },
                { id: installment_1.InstallmentFields.DueDate, value: newDueDate },
                { id: installment_1.InstallmentFields.BankSlipFileId, value: null },
                { id: installment_1.InstallmentFields.BarcodeNumber, value: null }
            ]);
        }
        catch (e) {
            if (e.name === "USER_ERROR") {
                handleProcessChangeDueDateUserError(newDueDate, returnFileParameters);
                return;
            }
            else {
                throw e;
            }
        }
        (0, exports.createReturnFileOccurrence)(tslib_1.__assign(tslib_1.__assign({}, returnFileParameters), { status: returnOccurrenceStatus_1.ReturnOccurrenceStatusEnum.Registered }));
    };
    exports.processChangeDueDateRequestWithoutBankSlip = processChangeDueDateRequestWithoutBankSlip;
    var handleReturnFileBankSlipGeneration = function (returnFileParameters, newDueDate, expectedStatusId) {
        var _a, _b, _c;
        var cnabFileProcessingData = (0, cnabDeliveryFileEntity_1.getCnabDataByInvoiceId)(returnFileParameters.transactionId);
        var logRecordData = {
            cnabFileId: returnFileParameters.cnabReturnFileId,
            row: returnFileParameters.rowNumber,
            installment: returnFileParameters.installmentNumber,
            invoice: returnFileParameters.transactionId,
            details: null
        };
        if (!((_a = cnabFileProcessingData.bank) === null || _a === void 0 ? void 0 : _a.bankSlipPluginId)) {
            logRecordData.details = (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_BANK_SLIP_PLUGIN_ERROR_MSG, [
                (_b = cnabFileProcessingData.bank) === null || _b === void 0 ? void 0 : _b.name,
                (_c = cnabFileProcessingData.bank) === null || _c === void 0 ? void 0 : _c.name
            ]);
            (0, cnabLogLib_1.createReturnFileLogRecord)(logRecordData);
            return null;
        }
        var installment = (0, installmentsLib_1.getInstallmentByNumber)(cnabFileProcessingData.installments, returnFileParameters.installmentNumber, Number(cnabFileProcessingData.transaction.id));
        cnabFileProcessingData.bankingInformation.currentNossoNumero = installment.nossoNumero;
        if (installment.paymentFileStatus != expectedStatusId) {
            logRecordData.details = (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_PROCESSED_FOR_INSTALLMENT);
            (0, cnabLogLib_1.createReturnFileLogRecord)(logRecordData);
            return null;
        }
        var bankSlipPluginImplementation = new bankSlipPluginEntity_1.BankSlipPluginImplementation(cnabFileProcessingData.bank.bankSlipPluginId);
        var bankSlipPluginData = (0, exports.getBankSlipPluginData)(bankSlipPluginImplementation, cnabFileProcessingData.bank, cnabFileProcessingData.bankingInformation, installment);
        installment.dueDate = (0, datetimeLib_1.formatDateToDDMMYYYY)(newDueDate);
        var dataSource = {
            transaction: cnabFileProcessingData.transaction,
            bankSlipPluginData: bankSlipPluginData,
            installment: installment,
            customer: cnabFileProcessingData.customer,
            subsidiary: cnabFileProcessingData.subsidiary,
            bankingInformation: cnabFileProcessingData.bankingInformation,
            bank: cnabFileProcessingData.bank,
            term: cnabFileProcessingData.term
        };
        if (isBankSlipDataSourceValid(dataSource, returnFileParameters)) {
            var bankSlipTemplateFile = (0, bankSlipGenerationLib_1.loadBankSlipTemplateById)(dataSource.bank.bankSlipTemplateId);
            var templateUtils = (0, bankSlipGenerationLib_1.getTemplateUtils)();
            return {
                bankSlipFileId: (0, bankSlipGenerationLib_1.generateInstallmentBankSlip)(dataSource, bankSlipTemplateFile, templateUtils),
                bankSlipBarCode: bankSlipPluginData.manualBarCode
            };
        }
        return null;
    };
    exports.handleReturnFileBankSlipGeneration = handleReturnFileBankSlipGeneration;
    var isBankSlipDataSourceValid = function (dataSource, returnFileParameters) {
        var _a;
        var TERM_DATA_SOURCE_KEY = "term";
        var propertyWithoutData = null;
        Object.keys(dataSource).forEach(function (key) {
            if (!dataSource[key] && key !== TERM_DATA_SOURCE_KEY) {
                (0, cnabLogLib_1.createReturnFileLogRecord)({
                    cnabFileId: returnFileParameters.cnabReturnFileId,
                    row: returnFileParameters.rowNumber,
                    installment: dataSource.installment.installmentNumber,
                    invoice: dataSource.transaction.id,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_DATASOURCE_PROPERTY_ERROR_MSG, [key])
                });
                log.error("Generate PDF", "Property ".concat(key, " does not have a value in the received data source"));
                propertyWithoutData = key;
            }
        });
        if (propertyWithoutData) {
            return false;
        }
        if (!((_a = dataSource.bank) === null || _a === void 0 ? void 0 : _a.bankSlipTemplateId)) {
            (0, cnabLogLib_1.createReturnFileLogRecord)({
                cnabFileId: returnFileParameters.cnabReturnFileId,
                row: returnFileParameters.rowNumber,
                installment: dataSource.installment.installmentNumber,
                invoice: dataSource.transaction.id,
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_MISSING_BANK_SLIP_TEMPLATE_ERROR_MSG, [dataSource.bank.name, dataSource.bank.name])
            });
            log.error("Generate PDF", "".concat(dataSource.bank.name, " does not have a Bank Slip Template"));
            return false;
        }
        return true;
    };
    var validateCentralizedPaymentGlAccount = function (paymentParams) {
        var _a;
        if (!paymentParams.isCentralizedPayment)
            return true;
        return !!((_a = paymentParams === null || paymentParams === void 0 ? void 0 : paymentParams.bankNameAndGLAccount) === null || _a === void 0 ? void 0 : _a.glAccountId);
    };
    var createBankGLSubaccountNotFoundLogRecord = function (paymentParams) {
        (0, cnabLogLib_1.createReturnFileLogRecord)((0, cnabLogLib_1.getCnabLogDataFromPaymentParams)(paymentParams, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_FOUND, [
            paymentParams.bankNameAndGLAccount.bankInfoName,
            paymentParams.bankNameAndGLAccount.subsidiaryName
        ])));
        log.error("Error when applying employee payment", "The ".concat(paymentParams.bankNameAndGLAccount.bankInfoName, " record does not have a bank GL subaccount set for the ").concat(paymentParams.bankNameAndGLAccount.subsidiaryName, " subsidiary."));
    };
    var isTransactionInstallmentPaid = function (invoiceId, installment) {
        return (0, transactionEntity_1.getPaymentFileStatusByTransactionIdAndInstallment)(invoiceId, installment) === paymentFileStatus_1.PaymentFileStatusValues.Paid;
    };
});
