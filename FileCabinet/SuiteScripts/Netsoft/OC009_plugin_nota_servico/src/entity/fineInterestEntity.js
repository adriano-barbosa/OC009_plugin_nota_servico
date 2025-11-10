/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/dao", "../dao/fineInterestDAO", "../lib/dateTimeClientLib", "../error/customError", "./itemEntity", "../translator/translator", "../const/translationKeys", "../types/fineInterest", "../types/fineInterestPurchase", "../types/transaction", "./subsidiaryEntity"], function (require, exports, dao_1, fineInterestDAO_1, dateTimeClientLib_1, customError_1, itemEntity_1, translator_1, translationKeys_1, fineInterest_1, fineInterestPurchase_1, transaction_1, subsidiaryEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateItemAccounts = exports.getFineInterestMandatoryFields = exports.createFineInterestTransaction = exports.setFineInterestItems = exports.ERR_INVALID_ACCOUNT = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ERR_INVALID_ACCOUNT = "INVALID_ACCOUNT";
    var setFineInterestItems = function (transactionType, fineInterestWrapper, pendingCreationRequest, requestParameters) {
        var fineItemId = isTransactionSale(transactionType) ? pendingCreationRequest.fineItemId : pendingCreationRequest.finePurchaseItemId;
        var interestItemId = isTransactionSale(transactionType) ? pendingCreationRequest.interestItemId : pendingCreationRequest.interestPurchaseItemId;
        var accounts = (0, itemEntity_1.getFinanceChargeItemAccounts)(fineItemId, interestItemId);
        var itemLine = 0;
        if (requestParameters.fine > 0) {
            (0, exports.validateItemAccounts)(transactionType, fineItemId, accounts);
            fineInterestWrapper.recordObj.insertLine({ sublistId: transaction_1.TransactionSublists.Item, line: itemLine, ignoreRecalc: true });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Item,
                line: itemLine,
                value: fineItemId
            });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Amount,
                line: itemLine,
                value: requestParameters.fine
            });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Rate,
                line: itemLine,
                value: requestParameters.fine
            });
            itemLine++;
        }
        if (requestParameters.interest > 0) {
            (0, exports.validateItemAccounts)(transactionType, interestItemId, accounts);
            fineInterestWrapper.recordObj.insertLine({ sublistId: transaction_1.TransactionSublists.Item, line: itemLine, ignoreRecalc: true });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Item,
                line: itemLine,
                value: interestItemId
            });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Amount,
                line: itemLine,
                value: requestParameters.interest
            });
            fineInterestWrapper.recordObj.setSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: fineInterest_1.FineInterestItemSublistFields.Rate,
                line: itemLine,
                value: requestParameters.interest
            });
        }
    };
    exports.setFineInterestItems = setFineInterestItems;
    var createFineInterestTransaction = function (transactionType, requestParameters, mandatoryFields, pendingCreationRequest) {
        var fineInterestWrapper = new dao_1.RecordWrapper(transactionType);
        var year = (0, dateTimeClientLib_1.getYearFromDate)(requestParameters.paymentDate);
        var month = (0, dateTimeClientLib_1.getMonthFromDate)(requestParameters.paymentDate);
        var day = (0, dateTimeClientLib_1.getDayFromDate)(requestParameters.paymentDate);
        var transactionDate = requestParameters.creditDate ? requestParameters.creditDate : new Date();
        var isSubsidiaryTaxExempt = (0, subsidiaryEntity_1.isSubsidiaryTaxRegistrationExempt)(requestParameters.subsidiaryId, transactionDate);
        var paymentDate = new Date(year, month - 1, day);
        var fields = [
            { id: fineInterest_1.FineInterestFields.Subsidiary, value: requestParameters.subsidiaryId },
            { id: fineInterest_1.FineInterestFields.Installment, value: String(requestParameters.installmentNumber) },
            { id: fineInterest_1.FineInterestFields.Account, value: mandatoryFields.account },
            { id: fineInterest_1.FineInterestFields.Location, value: mandatoryFields.location },
            { id: fineInterest_1.FineInterestFields.Date, value: transactionDate },
            { id: fineInterest_1.FineInterestFields.DueDate, value: paymentDate },
            { id: fineInterest_1.FineInterestFields.Terms, value: "" }
        ];
        if (!isSubsidiaryTaxExempt) {
            fields.push({ id: fineInterest_1.FineInterestFields.TaxDetailsOverride, value: true });
        }
        if (transactionType === fineInterest_1.FineInterestCustomTransactionType) {
            fields.push({ id: fineInterest_1.FineInterestFields.Entity, value: requestParameters.customerId }, { id: fineInterest_1.FineInterestFields.CreatedFrom, value: requestParameters.invoiceId });
        }
        else {
            fields.push({ id: fineInterest_1.FineInterestFields.Entity, value: requestParameters.vendorId }, { id: fineInterest_1.FineInterestFields.CreatedFrom, value: requestParameters.vendorBillId });
        }
        if (pendingCreationRequest.internalId) {
            fields.push({ id: fineInterest_1.FineInterestFields.CreationRequest, value: pendingCreationRequest.internalId });
        }
        fineInterestWrapper.create(fields, false, false);
        (0, exports.setFineInterestItems)(transactionType, fineInterestWrapper, pendingCreationRequest, requestParameters);
        return fineInterestWrapper.recordObj.save();
    };
    exports.createFineInterestTransaction = createFineInterestTransaction;
    var getFineInterestMandatoryFields = function (transactionType, transactionId) {
        return (0, fineInterestDAO_1.queryFineInterestMandatoryFields)(transactionType, transactionId);
    };
    exports.getFineInterestMandatoryFields = getFineInterestMandatoryFields;
    var validateItemAccounts = function (transactionType, itemId, accounts) {
        if (isTransactionSale(transactionType) && !accounts[itemId].incomeAccount) {
            throw new customError_1.CustomError(exports.ERR_INVALID_ACCOUNT, (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINANCE_CHARGES_VALIDATE_ITEM_INCOME_ACCOUNT_ERROR_MESSAGE, [(0, itemEntity_1.getItemByInternalId)(itemId).displayName]));
        }
        if (isTransactionPurchase(transactionType) && !accounts[itemId].expenseAccount) {
            throw new customError_1.CustomError(exports.ERR_INVALID_ACCOUNT, (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINANCE_CHARGES_VALIDATE_ITEM_EXPENSE_ACCOUNT_ERROR_MESSAGE, [(0, itemEntity_1.getItemByInternalId)(itemId).displayName]));
        }
    };
    exports.validateItemAccounts = validateItemAccounts;
    var isTransactionSale = function (transactionType) {
        return transactionType === fineInterest_1.FineInterestCustomTransactionType;
    };
    var isTransactionPurchase = function (transactionType) {
        return transactionType === fineInterestPurchase_1.FineInterestPurchaseCustomTransactionType;
    };
});
