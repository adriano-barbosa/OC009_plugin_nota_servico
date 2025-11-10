/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
//prettier-ignore
function getSelectedLinesData(transactionRecord) {
    var selectedLines = getAppliedLines(transactionRecord);
    var selectedLinesData = [];
    var transactionIds = Object.keys(selectedLines);
    var transactionSearch = nlapiSearchRecordBrl(Records.Transaction, null, [
        new nlobjSearchFilter(TransactionFields.InternalId, null, Operators.AnyOf, transactionIds),
        new nlobjSearchFilter(TransactionFields.RecordType, null, Operators.IsNot, TransactionTypes.ExpenseReport)
    ], [
        new nlobjSearchColumn(TransactionFields.InternalId),
        new nlobjSearchColumn(InstallmentFields.Amount, Records.Installment),
        new nlobjSearchColumn(InstallmentFields.Number, Records.Installment),
        new nlobjSearchColumn(InstallmentFields.WithheldCsrfAmount, Records.Installment),
        new nlobjSearchColumn(InstallmentFields.WithheldIrrfPjAmount, Records.Installment),
        new nlobjSearchColumn(TransactionFields.Nexus),
        new nlobjSearchColumn(TransactionFields.WithheldCsrfAmount),
        new nlobjSearchColumn(TransactionFields.WithheldIrrfPjAmount),
        new nlobjSearchColumn(TransactionFields.Total),
        new nlobjSearchColumn(TaxDetailsFields.TaxCode, Records.TaxDetail)
    ]);
    var csrfTaxMap = getCsrfTaxTypesMapByTaxCodeId();
    var irrfPjTaxMap = getIrrfPjTaxTypesMapByTaxCodeId();
    var resultsByTransaction = {};
    for (var _i = 0, transactionSearch_1 = transactionSearch; _i < transactionSearch_1.length; _i++) {
        var item = transactionSearch_1[_i];
        var transactionId = item.getValue(TransactionFields.InternalId);
        var installmentNumber = item.getValue(InstallmentFields.Number, Records.Installment);
        var lineTaxCode = item.getValue(TaxDetailsFields.TaxCode, Records.TaxDetail);
        if (!resultsByTransaction[transactionId]) {
            resultsByTransaction[transactionId] = {
                itemLines: [],
                csrfTaxType: null,
                irrfPjTaxType: null
            };
        }
        if (!listContainsInstallmentNumber(resultsByTransaction[transactionId].itemLines, installmentNumber)) {
            resultsByTransaction[transactionId].itemLines.push(item);
        }
        resultsByTransaction[transactionId].csrfTaxType = csrfTaxMap[lineTaxCode] || resultsByTransaction[transactionId].csrfTaxType;
        resultsByTransaction[transactionId].irrfPjTaxType = irrfPjTaxMap[lineTaxCode] || resultsByTransaction[transactionId].irrfPjTaxType;
    }
    for (var transactionId in resultsByTransaction) {
        var items = resultsByTransaction[transactionId].itemLines;
        var selectedInstallment = selectedLines[transactionId];
        var taxTypes = {
            csrfTaxType: resultsByTransaction[transactionId].csrfTaxType,
            irrfPjTaxType: resultsByTransaction[transactionId].irrfPjTaxType
        };
        for (var _a = 0, items_1 = items; _a < items_1.length; _a++) {
            var item = items_1[_a];
            var installmentNumber = item.getValue(InstallmentFields.Number, Records.Installment);
            // Handle transaction without a term or term without installment option
            if (!installmentNumber) {
                selectedLinesData.push({
                    amount: Number(item.getValue(TransactionFields.Total)),
                    csrfAmount: Number(item.getValue(TransactionFields.WithheldCsrfAmount)),
                    csrfTaxType: taxTypes.csrfTaxType,
                    irrfPjAmount: Number(item.getValue(TransactionFields.WithheldIrrfPjAmount)),
                    irrfPjTaxType: taxTypes.irrfPjTaxType,
                    nexusId: Number(item.getValue(TransactionFields.Nexus))
                });
            }
            else if (selectedInstallment.installmentNumbers.indexOf(installmentNumber) > -1) {
                selectedLinesData.push({
                    amount: Number(item.getValue(InstallmentFields.Amount, Records.Installment)),
                    csrfAmount: Number(item.getValue(InstallmentFields.WithheldCsrfAmount, Records.Installment)),
                    csrfTaxType: taxTypes.csrfTaxType,
                    irrfPjAmount: Number(item.getValue(InstallmentFields.WithheldIrrfPjAmount, Records.Installment)),
                    irrfPjTaxType: taxTypes.irrfPjTaxType,
                    nexusId: Number(item.getValue(TransactionFields.Nexus))
                });
            }
        }
    }
    return selectedLinesData;
}
function listContainsInstallmentNumber(itemsList, installmentNumber) {
    return itemsList.some(function (existingItem) {
        var existingInstallmentNumber = existingItem.getValue(InstallmentFields.Number, Records.Installment);
        return existingInstallmentNumber == installmentNumber;
    });
}
function getAppliedLines(transactionRecord) {
    var appliedInstallments = {};
    var applyCount = transactionRecord.getLineItemCount(TransactionSublists.Apply);
    for (var i = 1; i <= applyCount; i++) {
        var apply = parseBooleanFromString(transactionRecord.getLineItemValue(TransactionSublists.Apply, ApplySublistFields.Apply, i));
        var installmentNumber = transactionRecord.getLineItemValue(TransactionSublists.Apply, ApplySublistFields.InstallmentNumber, i);
        var transactionId = transactionRecord.getLineItemValue(TransactionSublists.Apply, ApplySublistFields.TransactionId, i);
        if (apply) {
            if (appliedInstallments[transactionId]) {
                appliedInstallments[transactionId].installmentNumbers.push(installmentNumber);
            }
            else {
                appliedInstallments[transactionId] = {
                    transactionType: transactionRecord.getLineItemValue(TransactionSublists.Apply, ApplySublistFields.TransactionType, i),
                    installmentNumbers: [installmentNumber]
                };
            }
        }
    }
    return appliedInstallments;
}
