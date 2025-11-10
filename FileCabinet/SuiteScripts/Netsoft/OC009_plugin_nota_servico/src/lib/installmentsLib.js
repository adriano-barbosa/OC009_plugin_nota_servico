/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../entity/taxTypeEntity", "../entity/termEntity", "./roundingLib", "./sleAPILib", "./arrayLib", "../entity/taxCodeEntity", "../translator/translator", "../const/translationKeys", "./sleAdditionalTaxDetailsLib", "../runtime/runtime", "../types/installment", "../types/transaction"], function (require, exports, taxTypeEntity_1, termEntity_1, roundingLib_1, sleAPILib_1, arrayLib_1, taxCodeEntity_1, translator_1, translationKeys_1, sleAdditionalTaxDetailsLib_1, runtime_1, installment_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAmountRemainingFormulaWithTotalField = exports.getAmountRemainingFormula = exports.getCnab750InstallmentByNumber = exports.getInstallmentByNumber = exports.applyDifference = exports.overrideInstallments = void 0;
    var csrfIrrjPjTaxCodeMap = {};
    /**
     * Creates new installments applying withholding taxes according to the Tax Type parameter (SPLIT TAX AMOUNTS BETWEEN INSTALLMENTS)
     * and stores CSRF and IRRF PJ values on specific fields if SLE BR Type Of Date parameter is 'Payment'
     * @param {(ClientCurrentRecord|Record)} record The transaction record object
     * @param {boolean} calculateCsrfIrrfPj A flag to indicate if the CSRF and IRRF must be calculated
     * @param {boolean} [forceSplitTaxAmount=false] An optional flag to indicate if installments calculation should force to split tax between amounts, default value is false
     * @returns {InstallmentsOverriddenData[]} A list with the overridden installments and message when applicable
     */
    function overrideInstallments(record, calculateCsrfIrrfPj, forceSplitTaxAmount) {
        if (forceSplitTaxAmount === void 0) { forceSplitTaxAmount = false; }
        var installmentAmountSum = 0;
        var installmentCsrfSum = 0;
        var installmentIrrfPjSum = 0;
        var installmentsOverriddenData = {
            installments: []
        };
        var termId = record.getValue({ fieldId: transaction_1.TransactionFields.Terms });
        var term = (0, termEntity_1.getTermData)(termId);
        if (term === null || term === void 0 ? void 0 : term.installment) {
            var transactionTotalAfterTaxes = record.getValue({ fieldId: transaction_1.TransactionFields.TotalAfterTaxes });
            var transactionTotal = record.getValue({ fieldId: transaction_1.TransactionFields.Total });
            var taxDetails = getTaxDetails(record);
            var withHoldingTaxValues = getWithHoldingTaxValues(taxDetails, calculateCsrfIrrfPj, record, forceSplitTaxAmount);
            var csrfTotal = (0, roundingLib_1.sum)(withHoldingTaxValues.csrfToApplyBetweenInstallment, withHoldingTaxValues.csrfToApplyOnFirstInstallment);
            var irrfPjTotal = (0, roundingLib_1.sum)(withHoldingTaxValues.irrfPjToApplyBetweenInstallment, withHoldingTaxValues.irrfPjToApplyOnFirstInstallment);
            var valueBetweenInstallment = (0, roundingLib_1.divide)(withHoldingTaxValues.valueToApplyBetweenInstallments, term.recurrenceCount);
            var csrfValueBetweenInstallment = (0, roundingLib_1.divide)(withHoldingTaxValues.csrfToApplyBetweenInstallment, term.recurrenceCount);
            var irrfPjvalueBetweenInstallment = (0, roundingLib_1.divide)(withHoldingTaxValues.irrfPjToApplyBetweenInstallment, term.recurrenceCount);
            for (var i = 0; i < term.recurrenceCount; i++) {
                var csrfAmount = 0;
                var irrfPjAmount = 0;
                var amount = (0, roundingLib_1.multiply)(transactionTotalAfterTaxes, term.installments[i].percentage);
                amount = (0, roundingLib_1.roundOff)((0, roundingLib_1.minus)(amount, valueBetweenInstallment), 2);
                csrfAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.sum)(csrfAmount, csrfValueBetweenInstallment), 2);
                irrfPjAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.sum)(irrfPjAmount, irrfPjvalueBetweenInstallment), 2);
                if (i === 0) {
                    amount = (0, roundingLib_1.roundOff)((0, roundingLib_1.minus)(amount, withHoldingTaxValues.valueToApplyOnFirstInstallment), 2);
                    csrfAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.sum)(csrfAmount, withHoldingTaxValues.csrfToApplyOnFirstInstallment), 2);
                    irrfPjAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.sum)(irrfPjAmount, withHoldingTaxValues.irrfPjToApplyOnFirstInstallment), 2);
                }
                installmentsOverriddenData.installments.push({ amount: amount, csrfAmount: csrfAmount, irrfPjAmount: irrfPjAmount });
                installmentAmountSum = (0, roundingLib_1.sum)(installmentAmountSum, amount);
                installmentCsrfSum = (0, roundingLib_1.sum)(installmentCsrfSum, csrfAmount);
                installmentIrrfPjSum = (0, roundingLib_1.sum)(installmentIrrfPjSum, irrfPjAmount);
            }
            if (shouldForceSplitTaxAmount(installmentsOverriddenData.installments)) {
                return overrideInstallments(record, calculateCsrfIrrfPj, true);
            }
            applyDifference(installmentsOverriddenData.installments, (0, roundingLib_1.minus)(transactionTotal, installmentAmountSum), "amount");
            applyDifference(installmentsOverriddenData.installments, (0, roundingLib_1.minus)(csrfTotal, installmentCsrfSum), "csrfAmount");
            applyDifference(installmentsOverriddenData.installments, (0, roundingLib_1.minus)(irrfPjTotal, installmentIrrfPjSum), "irrfPjAmount");
        }
        if (forceSplitTaxAmount) {
            installmentsOverriddenData.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPLIT_WITHHELD_TAX_BETWEEN_INSTALLMENTS_WARN_MSG);
        }
        return installmentsOverriddenData;
    }
    exports.overrideInstallments = overrideInstallments;
    function shouldForceSplitTaxAmount(installments) {
        return installments.some(function (installment) { return installment.amount <= 0; });
    }
    function applyDifference(installments, difference, field) {
        var lastIndex = installments.length - 1;
        if (installments[lastIndex] && difference !== 0) {
            installments[lastIndex][field] = (0, roundingLib_1.sum)(installments[lastIndex][field], difference);
        }
    }
    exports.applyDifference = applyDifference;
    function getTaxDetails(record) {
        var taxDetailData = {};
        var taxDetailsCount = record.getLineCount({ sublistId: transaction_1.TaxDetailsSublistId });
        for (var i = 0; i < taxDetailsCount; i++) {
            var taxType = record.getSublistValue({ fieldId: transaction_1.TaxDetailsFields.TaxType, sublistId: transaction_1.TaxDetailsSublistId, line: i });
            var taxAmount = record.getSublistValue({ fieldId: transaction_1.TaxDetailsFields.TaxAmount, sublistId: transaction_1.TaxDetailsSublistId, line: i });
            var taxCode = record.getSublistValue({ fieldId: transaction_1.TaxDetailsFields.TaxCode, sublistId: transaction_1.TaxDetailsSublistId, line: i });
            var taxDetailReference = record.getSublistValue({ fieldId: transaction_1.TaxDetailsFields.Reference, sublistId: transaction_1.TaxDetailsSublistId, line: i });
            taxDetailData["".concat(taxDetailReference, "-").concat(taxType)] = {
                taxType: taxType,
                taxCode: taxCode,
                taxAmount: taxAmount,
                splitTaxAmount: false,
                isWithHolding: false,
                taxDetailReference: taxDetailReference
            };
        }
        if (Object.keys(taxDetailData).length > 0) {
            var taxDetailDataValues = (0, arrayLib_1.getObjectValues)(taxDetailData);
            var taxTypeParameters = (0, taxTypeEntity_1.getTaxTypeParameters)(taxDetailDataValues.map(function (value) { return value.taxType.toString(); }));
            for (var taxTypeParameter in taxTypeParameters) {
                for (var _i = 0, _a = Object.keys(taxDetailData); _i < _a.length; _i++) {
                    var key = _a[_i];
                    if (taxDetailData[key].taxType.toString() === taxTypeParameter) {
                        taxDetailData[key].splitTaxAmount = taxTypeParameters[taxTypeParameter].splitTaxAmount;
                        taxDetailData[key].isWithHolding = taxTypeParameters[taxTypeParameter].isWithHolding;
                    }
                }
            }
        }
        return taxDetailData;
    }
    function getWithHoldingTaxValues(taxDetailsData, calculateCsrfIrrfPj, record, forceSplitTaxAmount) {
        if (forceSplitTaxAmount === void 0) { forceSplitTaxAmount = false; }
        var transactionId = record.getValue({ fieldId: transaction_1.TransactionFields.Id });
        var additionalTaxDetails = getAdditionalTaxDetails(transactionId, calculateCsrfIrrfPj);
        if (calculateCsrfIrrfPj) {
            csrfIrrjPjTaxCodeMap = (0, taxCodeEntity_1.getCsrfIrrjPjTaxCodeMap)();
        }
        var taxDetailsValues = {
            valueToApplyOnFirstInstallment: 0,
            csrfToApplyOnFirstInstallment: 0,
            irrfPjToApplyOnFirstInstallment: 0,
            valueToApplyBetweenInstallments: 0,
            csrfToApplyBetweenInstallment: 0,
            irrfPjToApplyBetweenInstallment: 0
        };
        for (var taxDetail in taxDetailsData) {
            if (taxDetailsData[taxDetail].isWithHolding) {
                if (taxDetailsData[taxDetail].splitTaxAmount || forceSplitTaxAmount) {
                    taxDetailsValues.valueToApplyBetweenInstallments = (0, roundingLib_1.sum)(taxDetailsValues.valueToApplyBetweenInstallments, taxDetailsData[taxDetail].taxAmount);
                    applyCsrfIrrfPjValues(calculateCsrfIrrfPj, record, additionalTaxDetails, taxDetailsData[taxDetail], taxDetailsValues, "csrfToApplyBetweenInstallment", "irrfPjToApplyBetweenInstallment");
                }
                else {
                    taxDetailsValues.valueToApplyOnFirstInstallment = (0, roundingLib_1.sum)(taxDetailsValues.valueToApplyOnFirstInstallment, taxDetailsData[taxDetail].taxAmount);
                    applyCsrfIrrfPjValues(calculateCsrfIrrfPj, record, additionalTaxDetails, taxDetailsData[taxDetail], taxDetailsValues, "csrfToApplyOnFirstInstallment", "irrfPjToApplyOnFirstInstallment");
                }
            }
        }
        return taxDetailsValues;
    }
    function getAdditionalTaxDetails(transactionId, calculateCsrfIrrfPj) {
        var additionalTaxDetails = [];
        if (calculateCsrfIrrfPj) {
            var additionalInformation = (0, sleAPILib_1.getSLEApiAdditionalTaxDetails)(transactionId);
            if (additionalInformation.success) {
                additionalTaxDetails = additionalInformation.additionalTaxDetails.lines;
            }
        }
        return additionalTaxDetails;
    }
    function applyCsrfIrrfPjValues(calculateCsrfIrrfPj, record, additionalTaxDetails, taxDetail, taxDetailsValues, csrfField, irrfPjField) {
        if (calculateCsrfIrrfPj) {
            var isPayment = (0, sleAdditionalTaxDetailsLib_1.isTypeOfDatePayment)(csrfIrrjPjTaxCodeMap[taxDetail.taxCode], taxDetail.taxDetailReference, additionalTaxDetails, record);
            if ((0, taxCodeEntity_1.isCsrfRetidoBrTaxCode)(csrfIrrjPjTaxCodeMap[taxDetail.taxCode]) && isPayment) {
                taxDetailsValues[csrfField] = (0, roundingLib_1.sum)(taxDetailsValues[csrfField], taxDetail.taxAmount);
            }
            if ((0, taxCodeEntity_1.isIrrfPjRetidoBrTaxCode)(csrfIrrjPjTaxCodeMap[taxDetail.taxCode]) && isPayment) {
                taxDetailsValues[irrfPjField] = (0, roundingLib_1.sum)(taxDetailsValues[irrfPjField], taxDetail.taxAmount);
            }
        }
    }
    function getInstallmentByNumber(installments, installmentNumber, transactionId) {
        return installments.filter(function (installment) { return installment.installmentNumber == installmentNumber && installment.invoiceId == transactionId; })[0];
    }
    exports.getInstallmentByNumber = getInstallmentByNumber;
    function getCnab750InstallmentByNumber(installments, installmentNumber, transactionId) {
        return installments.filter(function (installment) { return installment.installmentNumber == installmentNumber && installment.invoiceId == transactionId; })[0];
    }
    exports.getCnab750InstallmentByNumber = getCnab750InstallmentByNumber;
    function getAmountRemainingFormula() {
        return runtime_1.Runtime.isMultiCurrency()
            ? "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.ForeignCurrencyAmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.ForeignCurrencyAmountRemaining, "})")
            : "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.AmountRemaining, "})");
    }
    exports.getAmountRemainingFormula = getAmountRemainingFormula;
    function getAmountRemainingFormulaWithTotalField() {
        return runtime_1.Runtime.isMultiCurrency()
            ? "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.ForeignCurrencyAmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.ForeignCurrencyAmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.ForeignCreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})")
            : "COALESCE({".concat(installment_1.InstallmentRecordType, ".").concat(installment_1.InstallmentFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.AmountRemaining, "}, {").concat(transaction_1.TransactionStandardFields.CreditAmount, "}, {").concat(transaction_1.TransactionStandardFields.Total, "})");
    }
    exports.getAmountRemainingFormulaWithTotalField = getAmountRemainingFormulaWithTotalField;
});
