/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/record", "../enum/transactionCustomTypesEnum", "../entity/cfopEntity", "./installmentsLib", "../dao/subsidiaryDAO", "../enum/certifiedEDocumentStatusEnum", "../const/translationKeys", "../translator/translator", "../entity/termEntity", "../entity/eDocumentCategoryEntity", "../entity/inventoryNumberEntity", "../types/cancellationJournal", "../types/correctionLetter", "../types/eDocumentCancellation", "../types/eDocumentCategory", "../types/goodsReturn", "../types/importBill", "../types/installment", "../types/inventoryNumber", "../types/item", "../types/numberVoidingProcess", "../types/outboundDelivery", "../types/paymentMethod", "../types/vendorBill", "../types/vendorCredit", "../types/transaction", "../types/inboundDelivery", "../types/inventoryAdjustment", "../runtime/runtime", "../entity/itemEntity", "../types/inventoryDetail", "./roundingLib", "../entity/cfopDeterminationRuleEntity"], function (require, exports, log, record, transactionCustomTypesEnum_1, cfopEntity_1, installmentsLib_1, subsidiaryDAO_1, certifiedEDocumentStatusEnum_1, translationKeys_1, translator_1, termEntity_1, eDocumentCategoryEntity_1, inventoryNumberEntity_1, cancellationJournal_1, correctionLetter_1, eDocumentCancellation_1, eDocumentCategory_1, goodsReturn_1, importBill_1, installment_1, inventoryNumber_1, item_1, numberVoidingProcess_1, outboundDelivery_1, paymentMethod_1, vendorBill_1, vendorCredit_1, transaction_1, inboundDelivery_1, inventoryAdjustment_1, runtime_1, itemEntity_1, inventoryDetail_1, roundingLib_1, cfopDeterminationRuleEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getUniqueBatchNumbersFromOutbound = exports.getBatchNumberOrigin = exports.getItemsSublistId = exports.mergeQueryItemsDataAndLoadItemsData = exports.getTransactionInventoryItemsDataMappedByLine = exports.handleInventoryDetail = exports.getInventoryDetailDataFromItem = exports.getLineItemDataFromRecord = exports.getTransactionInventoryItemsData = exports.hasSublistSubrecord = exports.getItemLargestInventoryNumberIdMapping = exports.getOriginCodeIdFromInventoryDetail = exports.isIncomingTransaction = exports.isSatCashReceipt = exports.getBillableCustpageFieldIdMapping = exports.applyBillablesCfopForResaleWithInstallmentsIfExist = exports.isThereInstallment = exports.getTransactionTypeDescription = exports.canHaveCorrectionLetter = exports.setEDocumentCategoryBySubsidiary = exports.hasPaymentFileStatus = exports.getFieldLabelsFromFieldsWithoutValue = exports.calculateInstallmentsAndOverride = exports.setItemsCfop = exports.setDefaultItemCfops = exports.getDefaultItemCfop = exports.getTransactionDirection = exports.getTransactionEntityType = void 0;
    /**
     * Get the transaction type (sale/purchase) given a recordType
     * @param {string} recordType transaction recordType from the context input
     * @returns TransactionTypeEnum
     */
    var getTransactionEntityType = function (recordType) {
        var saleRecordTypes = [
            transaction_1.TransactionTypes.CashRefund,
            transaction_1.TransactionTypes.CashSale,
            transaction_1.TransactionTypes.CreditMemo,
            transaction_1.TransactionTypes.Estimate,
            transaction_1.TransactionTypes.Invoice,
            transaction_1.TransactionTypes.Opportunity,
            transaction_1.TransactionTypes.ReturnAuthorization,
            transaction_1.TransactionTypes.SalesOrder,
            numberVoidingProcess_1.NumberVoidingProcessRecordType
        ];
        var purchaseRecordTypes = [
            transaction_1.TransactionTypes.PurchaseOrder,
            transaction_1.TransactionTypes.VendorBill,
            transaction_1.TransactionTypes.VendorCredit,
            transaction_1.TransactionTypes.VendorReturnAuthorization,
            transaction_1.TransactionTypes.BrlInboundDelivery,
            transaction_1.TransactionTypes.BrlInboundDeliveryCredit,
            transaction_1.TransactionTypes.BrlImportBill
        ];
        if (isCustomSale(recordType) || saleRecordTypes.indexOf(recordType) >= 0) {
            return transaction_1.TransactionEntityType.Customer;
        }
        else if (isCustomPurchase(recordType) || purchaseRecordTypes.indexOf(recordType) >= 0) {
            return transaction_1.TransactionEntityType.Vendor;
        }
        else {
            var errorMessage = "It was not possible to determine the transaction entity type of '".concat(recordType, "'");
            log.error("Error in getTransactionEntityType function ", errorMessage);
            throw new Error(errorMessage);
        }
    };
    exports.getTransactionEntityType = getTransactionEntityType;
    var getTransactionDirection = function (recordType) {
        var outgoingRecordTypes = [
            transaction_1.TransactionTypes.CashRefund,
            transaction_1.TransactionTypes.CashSale,
            transaction_1.TransactionTypes.CreditMemo,
            transaction_1.TransactionTypes.Estimate,
            transaction_1.TransactionTypes.Invoice,
            transaction_1.TransactionTypes.Opportunity,
            transaction_1.TransactionTypes.ReturnAuthorization,
            transaction_1.TransactionTypes.SalesOrder,
            numberVoidingProcess_1.NumberVoidingProcessRecordType
        ];
        var incomingRecordTypes = [
            transaction_1.TransactionTypes.PurchaseOrder,
            transaction_1.TransactionTypes.VendorBill,
            transaction_1.TransactionTypes.VendorCredit,
            transaction_1.TransactionTypes.VendorReturnAuthorization,
            transaction_1.TransactionTypes.BrlInboundDelivery,
            transaction_1.TransactionTypes.BrlInboundDeliveryCredit,
            transaction_1.TransactionTypes.BrlImportBill,
            transaction_1.TransactionTypes.BrlGoodsReturn
        ];
        if (outgoingRecordTypes.indexOf(recordType) >= 0) {
            return transaction_1.TransactionDirection.Outgoing;
        }
        else if (incomingRecordTypes.indexOf(recordType) >= 0) {
            return transaction_1.TransactionDirection.Incoming;
        }
        else if (isCustomSale(recordType)) {
            return transaction_1.TransactionDirection.Outgoing;
        }
        else if (isCustomPurchase(recordType)) {
            return transaction_1.TransactionDirection.Incoming;
        }
        else {
            var errorMessage = "It was not possible to determine the transaction type of '".concat(recordType, "'");
            log.error("Error in getTransactionType function ", errorMessage);
            throw new Error(errorMessage);
        }
    };
    exports.getTransactionDirection = getTransactionDirection;
    function isCustomSale(transactionRecordType) {
        return transactionRecordType.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.SALE) === 0;
    }
    function isCustomPurchase(transactionRecordType) {
        return transactionRecordType.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE) === 0;
    }
    var getDefaultItemCfop = function (entityAddress) {
        if (entityAddress) {
            return (0, cfopEntity_1.getDefaultCfopByAddress)(entityAddress);
        }
        return null;
    };
    exports.getDefaultItemCfop = getDefaultItemCfop;
    var setDefaultItemCfops = function (currentRecord) {
        var transactionType = currentRecord.type;
        var entityId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var subsidiaryId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        var transactionNatureId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.TransactionNature });
        if (entityId && subsidiaryId && currentRecord.getLineCount(transaction_1.TransactionSublists.Item) > 0 && transactionNatureId) {
            var cfopSuggestionTransactionData = (0, cfopDeterminationRuleEntity_1.getCfopSuggestionTransactionData)(subsidiaryId, entityId, transactionNatureId, transactionType);
            var cfop = (0, exports.getDefaultItemCfop)(cfopSuggestionTransactionData.transactionAddress);
            if (cfop) {
                (0, exports.setItemsCfop)(currentRecord, cfop);
            }
        }
    };
    exports.setDefaultItemCfops = setDefaultItemCfops;
    var setItemsCfop = function (currentRecord, cfop) {
        var lineCount = currentRecord.getLineCount(transaction_1.TransactionSublists.Item);
        for (var i = 0; i < lineCount; i++) {
            var itemType = currentRecord.getSublistValue(transaction_1.TransactionSublists.Item, transaction_1.TransactionItemFields.ItemType, i);
            if (itemType != item_1.ItemTypes.EndGroup && !currentRecord.getSublistValue(transaction_1.TransactionSublists.Item, transaction_1.TransactionItemFields.CFOP, i)) {
                currentRecord.setSublistValue({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemFields.CFOP,
                    line: i,
                    value: cfop
                });
            }
        }
    };
    exports.setItemsCfop = setItemsCfop;
    /**
     * Calculates and override standard installments when the override installments is not checked on transaction
     * @param {Record} currentRecord The current transaction records
     * @param {boolean} calculateCsrfIrrfPj A flag to indicate if the CSRF and IRRF must be calculated
     */
    var calculateInstallmentsAndOverride = function (currentRecord, calculateCsrfIrrfPj, context) {
        if (context === void 0) { context = null; }
        if (shouldOverrideInstallments(currentRecord)) {
            var installmentsOverriddenData = (0, installmentsLib_1.overrideInstallments)(currentRecord, calculateCsrfIrrfPj);
            var installments = installmentsOverriddenData.installments;
            var subsidaryTransaction = currentRecord.getValue({ fieldId: transaction_1.TransactionStandardFields.Subsidiary });
            if (installments && installments.length > 0) {
                var currentRecordLoaded = record.load({ type: currentRecord.type, id: currentRecord.id, isDynamic: true });
                // We need to select and update the first line to keep the original transaction Due Date when an installment is updated and there is another installment already Paid
                // Error we are avoiding: You cannot edit due dates on a Invoice with an Installment Term
                // Issue: https://nlcorp.app.netsuite.com/app/crm/support/issuedb/issue.nl?id=140555022
                currentRecordLoaded.selectLine({ line: 0, sublistId: installment_1.InstallmentsSublistId });
                var firstInstallmentStatus = currentRecordLoaded.getCurrentSublistValue({
                    fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                    sublistId: installment_1.InstallmentsSublistId
                });
                currentRecordLoaded.setValue({
                    fieldId: transaction_1.TransactionFields.OverrideInstallments,
                    value: true,
                    ignoreFieldChange: true
                });
                currentRecordLoaded.setValue({
                    fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl,
                    value: true,
                    ignoreFieldChange: true
                });
                currentRecordLoaded.setValue({
                    fieldId: transaction_1.TransactionFields.WithheldCsrfAmount,
                    value: 0,
                    ignoreFieldChange: true
                });
                currentRecordLoaded.setValue({
                    fieldId: transaction_1.TransactionFields.WithheldIrrfPjAmount,
                    value: 0,
                    ignoreFieldChange: true
                });
                for (var i = 0; i < installments.length; i++) {
                    currentRecordLoaded.selectLine({ line: i, sublistId: installment_1.InstallmentsSublistId });
                    currentRecordLoaded.setCurrentSublistValue({
                        sublistId: installment_1.InstallmentsSublistId,
                        fieldId: installment_1.InstallmentFields.Amount,
                        value: installments[i].amount
                    });
                    currentRecordLoaded.setCurrentSublistValue({
                        sublistId: installment_1.InstallmentsSublistId,
                        fieldId: installment_1.InstallmentFields.WithheldCsrfAmount,
                        value: installments[i].csrfAmount
                    });
                    currentRecordLoaded.setCurrentSublistValue({
                        sublistId: installment_1.InstallmentsSublistId,
                        fieldId: installment_1.InstallmentFields.WithheldIrrfPjAmount,
                        value: installments[i].irrfPjAmount
                    });
                    currentRecordLoaded.setCurrentSublistValue({
                        sublistId: transaction_1.TransactionSublists.Installments,
                        fieldId: installment_1.InstallmentFields.Subsidiary,
                        value: subsidaryTransaction,
                        ignoreFieldChange: true
                    });
                    setVendorWhenRecordTypeIsVendorBill(currentRecord, currentRecordLoaded);
                    currentRecordLoaded.commitLine({ sublistId: installment_1.InstallmentsSublistId });
                }
                currentRecordLoaded.selectLine({ line: 0, sublistId: installment_1.InstallmentsSublistId });
                currentRecordLoaded.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentsSublistId,
                    fieldId: installment_1.InstallmentFields.PaymentFileStatus,
                    value: firstInstallmentStatus
                });
                currentRecordLoaded.commitLine({ sublistId: installment_1.InstallmentsSublistId });
                if (context && context.type === context.UserEventType.EDIT) {
                    (0, exports.applyBillablesCfopForResaleWithInstallmentsIfExist)(transaction_1.TransactionSublists.BillableItem, currentRecordLoaded, context.newRecord);
                    (0, exports.applyBillablesCfopForResaleWithInstallmentsIfExist)(transaction_1.TransactionSublists.BillableExpense, currentRecordLoaded, context.newRecord);
                    (0, exports.applyBillablesCfopForResaleWithInstallmentsIfExist)(transaction_1.TransactionSublists.BillableTime, currentRecordLoaded, context.newRecord);
                }
                currentRecordLoaded.save();
                if (installmentsOverriddenData.message) {
                    log.debug("calculateInstallmentsAndOverride", "Transaction: ".concat(currentRecord.type, "-").concat(currentRecord.id, " - ").concat(installmentsOverriddenData.message));
                }
            }
        }
    };
    exports.calculateInstallmentsAndOverride = calculateInstallmentsAndOverride;
    function shouldOverrideInstallments(currentRecord) {
        var isInstallmentsOverriddenByUser = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallments });
        var isInstallmentsOverriddenByBrl = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.OverrideInstallmentsBrl });
        return !isInstallmentsOverriddenByUser || isInstallmentsOverriddenByBrl;
    }
    function setVendorWhenRecordTypeIsVendorBill(currentRecord, currentRecordLoaded) {
        if (currentRecord.type === vendorBill_1.VendorBillRecordType) {
            var vendorTransaction = currentRecord.getValue({ fieldId: transaction_1.TransactionStandardFields.Entity });
            currentRecordLoaded.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Installments,
                fieldId: installment_1.InstallmentFields.Vendor,
                value: vendorTransaction,
                ignoreFieldChange: true
            });
        }
    }
    function getFieldLabelsFromFieldsWithoutValue(currentRecord, fieldsIds) {
        var fieldsWithoutValue = [];
        fieldsIds.forEach(function (fieldId) {
            var fieldValue = currentRecord.getValue(fieldId) != null ? String(currentRecord.getValue(fieldId)) : null;
            if (!fieldValue || fieldValue.trim().length === 0) {
                fieldsWithoutValue.push(currentRecord.getField({ fieldId: fieldId }).label);
            }
        });
        return fieldsWithoutValue;
    }
    exports.getFieldLabelsFromFieldsWithoutValue = getFieldLabelsFromFieldsWithoutValue;
    function hasPaymentFileStatus(transactionType, paymentMethodExternalId) {
        return ((transactionType === transaction_1.TransactionTypes.Invoice &&
            (paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.BankSlip ||
                paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.Pix ||
                paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.BankTransfer)) ||
            (transactionType === transaction_1.TransactionTypes.VendorBill &&
                (paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.BankSlip ||
                    paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.BankTransfer ||
                    paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.Pix ||
                    paymentMethodExternalId === paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode)));
    }
    exports.hasPaymentFileStatus = hasPaymentFileStatus;
    var setEDocumentCategoryBySubsidiary = function (currentRecord, fieldId) {
        if (fieldId === void 0) { fieldId = transaction_1.TransactionCustpageFields.EDocumentCategory; }
        var subsidiaryId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        if (subsidiaryId) {
            var categoryId = (0, subsidiaryDAO_1.queryDefaultEDocumentCategoryBySubsidiaryId)(subsidiaryId);
            currentRecord.setValue({ fieldId: fieldId, value: categoryId });
        }
    };
    exports.setEDocumentCategoryBySubsidiary = setEDocumentCategoryBySubsidiary;
    var canHaveCorrectionLetter = function (eDocStatusScriptId, transactionType) {
        var correctionLetterTransactions = [
            importBill_1.ImportBillTransactionType,
            transaction_1.InvoiceRecordType,
            inboundDelivery_1.InboundDeliveryCustomTransactionType,
            inboundDelivery_1.InboundDeliveryCreditCustomTransactionType,
            outboundDelivery_1.OutboundDeliveryCustomTransactionType,
            transaction_1.CashSaleRecordType
        ];
        return correctionLetterTransactions.indexOf(transactionType) > -1 && eDocStatusScriptId === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified;
    };
    exports.canHaveCorrectionLetter = canHaveCorrectionLetter;
    var getTransactionTypeDescription = function (transactionType) {
        var _a;
        if (!transactionType)
            return null;
        var transactionTypeMap = (_a = {},
            _a[transaction_1.InvoiceRecordType] = translationKeys_1.TranslationKeys.TRANSACTION_TYPE_INVOICE,
            _a[eDocumentCancellation_1.EDocumentCancellationCustomTransactionType] = translationKeys_1.TranslationKeys.TRANSACTION_TYPE_EDOC_CANCELLATION,
            _a[correctionLetter_1.CorrectionLetterCustomTransactionType] = translationKeys_1.TranslationKeys.TRANSACTION_TYPE_CORRECTION_LETTER,
            _a[goodsReturn_1.GoodsReturnCustomTransactionType] = translationKeys_1.TranslationKeys.TRANSACTION_TYPE_GOODS_RETURN,
            _a[outboundDelivery_1.OutboundDeliveryCustomTransactionType] = translationKeys_1.TranslationKeys.OUTBOUND_DELIVERY_NAME,
            _a[inboundDelivery_1.InboundDeliveryCustomTransactionType] = translationKeys_1.TranslationKeys.INBOUND_DELIVERY_NAME,
            _a[inboundDelivery_1.InboundDeliveryCreditCustomTransactionType] = translationKeys_1.TranslationKeys.INBOUND_DELIVERY_CREDIT_NAME,
            _a[cancellationJournal_1.CancellationJournalTransactionType] = translationKeys_1.TranslationKeys.DELIVERY_CANCELLATION_JOURNAL_NAME,
            _a[importBill_1.ImportBillTransactionType] = translationKeys_1.TranslationKeys.IMPORT_BILL_NAME,
            _a[vendorCredit_1.VendorCreditRecordType] = translationKeys_1.TranslationKeys.VENDOR_CREDIT_NAME,
            _a[transaction_1.CashSaleRecordType] = translationKeys_1.TranslationKeys.CASH_SALE_NAME,
            _a);
        var translationKey = transactionTypeMap[transactionType];
        if (translationKey) {
            return (0, translator_1.translate)(translationKey);
        }
        return "";
    };
    exports.getTransactionTypeDescription = getTransactionTypeDescription;
    var isThereInstallment = function (termId) {
        if (!termId) {
            return false;
        }
        var termData = (0, termEntity_1.getTermData)(termId);
        return termData.installment;
    };
    exports.isThereInstallment = isThereInstallment;
    var applyBillablesCfopForResaleWithInstallmentsIfExist = function (sublistId, loadRecord, newRecord) {
        var _a;
        var lineCount = (_a = newRecord.getLineCount({ sublistId: sublistId })) !== null && _a !== void 0 ? _a : 0;
        for (var line = 0; line < lineCount; line++) {
            var applyValue = newRecord.getSublistValue({
                sublistId: sublistId,
                fieldId: transaction_1.TransactionBillablesFields.Apply,
                line: line
            });
            if (applyValue) {
                var cfopResaleValue = newRecord.getSublistValue({
                    fieldId: (0, exports.getBillableCustpageFieldIdMapping)(sublistId),
                    sublistId: sublistId,
                    line: line
                });
                var docBillable = newRecord.getSublistValue({
                    fieldId: transaction_1.TransactionBillablesFields.Doc,
                    sublistId: sublistId,
                    line: line
                });
                var lineBillable = newRecord.getSublistValue({
                    fieldId: transaction_1.TransactionBillablesFields.Line,
                    sublistId: sublistId,
                    line: line
                });
                loadRecord.selectLine({ sublistId: sublistId, line: line });
                loadRecord.setCurrentSublistValue({
                    fieldId: transaction_1.TransactionItemFields.CFOP,
                    sublistId: sublistId,
                    value: cfopResaleValue
                });
                loadRecord.setCurrentSublistValue({
                    fieldId: transaction_1.TransactionBillablesFields.UniqueKey,
                    sublistId: sublistId,
                    value: "".concat(docBillable, "-").concat(lineBillable)
                });
                loadRecord.commitLine({ sublistId: sublistId });
            }
        }
    };
    exports.applyBillablesCfopForResaleWithInstallmentsIfExist = applyBillablesCfopForResaleWithInstallmentsIfExist;
    var getBillableCustpageFieldIdMapping = function (sublistId) {
        var _a;
        var sublistIdMapping = (_a = {},
            _a[transaction_1.TransactionSublists.BillableItem] = transaction_1.TransactionCustpageFields.CFOPCodeResaleBillableItem,
            _a[transaction_1.TransactionSublists.BillableExpense] = transaction_1.TransactionCustpageFields.CFOPCodeResaleBillableExpense,
            _a[transaction_1.TransactionSublists.BillableTime] = transaction_1.TransactionCustpageFields.CFOPCodeResaleBillableTime,
            _a);
        return sublistIdMapping[sublistId];
    };
    exports.getBillableCustpageFieldIdMapping = getBillableCustpageFieldIdMapping;
    var isSatCashReceipt = function (currentRecord) {
        var eDocumentCategorId = (currentRecord.getValue({ fieldId: transaction_1.TransactionCustpageFields.EDocumentCategory }) ||
            currentRecord.getValue({ fieldId: transaction_1.TransactionFields.EDocumentCategory }));
        var eDocumentCategoryExternalId = (0, eDocumentCategoryEntity_1.getEDocumentCategoryExternalIdById)(eDocumentCategorId);
        return eDocumentCategoryExternalId === eDocumentCategory_1.EDocumentCategoryExternalId.SatCashReceipt;
    };
    exports.isSatCashReceipt = isSatCashReceipt;
    var isIncomingTransaction = function (recordType) {
        return (0, exports.getTransactionEntityType)(recordType) === transaction_1.TransactionEntityType.Vendor;
    };
    exports.isIncomingTransaction = isIncomingTransaction;
    var getOriginCodeIdFromInventoryDetail = function (subrecord) {
        var _a;
        var count = subrecord.getLineCount({ sublistId: transaction_1.InventoryDetailsSublistId });
        if (count <= 0) {
            return null;
        }
        var inventoryNumberId = null;
        var largestQuantity = -1;
        for (var line = 0; line < count; line++) {
            var quantity = ((_a = subrecord.getSublistValue({
                sublistId: transaction_1.InventoryDetailsSublistId,
                fieldId: inventoryNumber_1.InventoryNumberFields.Quantity,
                line: line
            })) !== null && _a !== void 0 ? _a : 0);
            if (quantity > largestQuantity) {
                inventoryNumberId = subrecord.getSublistValue({
                    sublistId: transaction_1.InventoryDetailsSublistId,
                    fieldId: inventoryNumber_1.InventoryNumberFields.SerialLotNumber,
                    line: line
                });
                largestQuantity = quantity;
            }
        }
        var originCodeId = (0, inventoryNumberEntity_1.getOriginCodeByInventoryNumberId)(inventoryNumberId);
        return originCodeId !== null && originCodeId !== void 0 ? originCodeId : null;
    };
    exports.getOriginCodeIdFromInventoryDetail = getOriginCodeIdFromInventoryDetail;
    var getItemLargestInventoryNumberIdMapping = function (context, itemsElement) {
        var _a;
        var itemLargestInventoryNumberIdMap = {};
        var itemCount = context.newRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Item });
        var isNumberedInventoryManagementEnabled = runtime_1.Runtime.isNumberedInventoryManagementEnabled();
        for (var itemLine = 0; itemLine < itemCount; itemLine++) {
            var itemId = context.newRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemSublistFields.Item,
                line: itemLine
            });
            var lineNumber = context.newRecord.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemSublistFields.Line,
                line: itemLine
            });
            if (isNumberedInventoryManagementEnabled &&
                (0, itemEntity_1.hasInventoryDetail)(itemsElement[itemId]) &&
                (0, exports.hasSublistSubrecord)(context.newRecord, transaction_1.TransactionSublists.Item, transaction_1.TransactionItemFields.InventoryDetail, itemLine)) {
                var inventoryDetailSubrecord = context.newRecord.getSublistSubrecord({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemFields.InventoryDetail,
                    line: itemLine
                });
                var inventoryNumberId = null;
                var largestQuantity = -1;
                var inventoryDetailSubrecordCount = inventoryDetailSubrecord.getLineCount({ sublistId: transaction_1.InventoryDetailsSublistId });
                for (var inventoryDetailLine = 0; inventoryDetailLine < inventoryDetailSubrecordCount; inventoryDetailLine++) {
                    var quantity = ((_a = inventoryDetailSubrecord.getSublistValue({
                        sublistId: transaction_1.InventoryDetailsSublistId,
                        fieldId: inventoryNumber_1.InventoryNumberFields.Quantity,
                        line: inventoryDetailLine
                    })) !== null && _a !== void 0 ? _a : 0);
                    if (quantity > largestQuantity) {
                        inventoryNumberId = inventoryDetailSubrecord.getSublistValue({
                            sublistId: transaction_1.InventoryDetailsSublistId,
                            fieldId: inventoryNumber_1.InventoryNumberFields.SerialLotNumber,
                            line: inventoryDetailLine
                        });
                        itemLargestInventoryNumberIdMap["".concat(itemId, "_").concat(lineNumber)] = inventoryNumberId;
                        largestQuantity = quantity;
                    }
                }
            }
        }
        return itemLargestInventoryNumberIdMap;
    };
    exports.getItemLargestInventoryNumberIdMapping = getItemLargestInventoryNumberIdMapping;
    var hasSublistSubrecord = function (record, sublistId, fieldId, line) {
        try {
            return record.hasSublistSubrecord({
                sublistId: sublistId,
                fieldId: fieldId,
                line: line
            });
        }
        catch (_a) {
            return false;
        }
    };
    exports.hasSublistSubrecord = hasSublistSubrecord;
    var getTransactionInventoryItemsData = function (transaction) {
        var lineCount = transaction.getLineCount(transaction_1.TransactionSublists.Item);
        var itemsData = [];
        var inventoryNumbers = {};
        if (transaction.type === transaction_1.TransactionTypes.BrlOutboundDelivery) {
            inventoryNumbers = (0, inventoryNumberEntity_1.getInventoryNumbersByIds)((0, exports.getUniqueBatchNumbersFromOutbound)(transaction));
        }
        for (var line = 0; line < lineCount; line++) {
            var itemType = transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.ItemType
            });
            if (!(0, itemEntity_1.isInventoryItem)(itemType) && !(0, itemEntity_1.isAssemblyItem)(itemType))
                continue;
            itemsData.push((0, exports.getLineItemDataFromRecord)(transaction, line, inventoryNumbers));
        }
        return itemsData;
    };
    exports.getTransactionInventoryItemsData = getTransactionInventoryItemsData;
    var getLineItemDataFromRecord = function (transaction, line, inventoryNumbers) {
        return {
            transactionLine: line,
            transactionLineId: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemSublistFields.Line
            }),
            itemId: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.Item
            }),
            locationId: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.Location
            }),
            quantity: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.Quantity
            }),
            rate: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.Rate
            }),
            units: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.UnitOfMeasure
            }),
            inventoryDetailText: transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.SerialNumbers
            }),
            inventoryDetail: runtime_1.Runtime.isNumberedInventoryManagementEnabled() ? (0, exports.getInventoryDetailDataFromItem)(transaction, line, inventoryNumbers) : []
        };
    };
    exports.getLineItemDataFromRecord = getLineItemDataFromRecord;
    var getInventoryDetailDataFromItem = function (transaction, line, inventoryNumbers) {
        var inventoryDetails = [];
        var inventoryDetail = transaction.getSublistSubrecord({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: inventoryDetail_1.InventoryDetailRecordType,
            line: line
        });
        if (inventoryDetail) {
            var invDetailCount = inventoryDetail.getLineCount({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail });
            var batchNumberOrigin = (0, exports.getBatchNumberOrigin)(transaction.type);
            for (var j = 0; j < invDetailCount; j++) {
                var batchNumber = inventoryDetail.getSublistValue({
                    sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                    fieldId: batchNumberOrigin,
                    line: j
                });
                if (transaction_1.TransactionTypes.BrlOutboundDelivery === transaction.type) {
                    batchNumber = inventoryNumbers[batchNumber];
                }
                inventoryDetails.push({
                    batchNumber: batchNumber,
                    batchQuantity: inventoryDetail.getSublistValue({
                        sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                        fieldId: inventoryDetail_1.InventoryDetailFields.Quantity,
                        line: j
                    }),
                    status: inventoryDetail.getSublistValue({
                        sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                        fieldId: inventoryDetail_1.InventoryDetailFields.InventoryStatus,
                        line: j
                    }),
                    binNumber: inventoryDetail.getSublistValue({
                        sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                        fieldId: inventoryDetail_1.InventoryDetailFields.BinNumberId,
                        line: j
                    })
                });
            }
        }
        return inventoryDetails;
    };
    exports.getInventoryDetailDataFromItem = getInventoryDetailDataFromItem;
    var handleInventoryDetail = function (transaction, item, isIncrease) {
        var _a, _b;
        var itemSublistId = (0, exports.getItemsSublistId)(transaction.type);
        var batchNumberFieldId = (0, exports.getBatchNumberOrigin)(transaction.type);
        if (((_a = item === null || item === void 0 ? void 0 : item.inventoryDetail) === null || _a === void 0 ? void 0 : _a.length) > 0) {
            var inventoryDetailSublist = transaction.getCurrentSublistSubrecord({
                sublistId: itemSublistId,
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.InventoryDetail
            });
            var inventoryDetailLineCount = inventoryDetailSublist.getLineCount({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail });
            if (inventoryDetailLineCount > 0) {
                inventoryDetailSublist.removeLine({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail, line: 0 });
            }
            for (var _i = 0, _c = item.inventoryDetail; _i < _c.length; _i++) {
                var inventoryDetailLine = _c[_i];
                inventoryDetailSublist.selectNewLine({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail });
                if (inventoryDetailLine.batchNumber) {
                    inventoryDetailSublist.setCurrentSublistValue({
                        sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                        fieldId: batchNumberFieldId,
                        value: inventoryDetailLine.batchNumber
                    });
                }
                if (inventoryDetailLine.binNumber) {
                    inventoryDetailSublist.setCurrentSublistValue({
                        sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                        fieldId: inventoryDetail_1.InventoryDetailFields.BinNumberId,
                        value: inventoryDetailLine.binNumber
                    });
                }
                inventoryDetailSublist.setCurrentSublistValue({
                    sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                    fieldId: inventoryDetail_1.InventoryDetailFields.InventoryStatus,
                    value: inventoryDetailLine.status
                });
                inventoryDetailSublist.setCurrentSublistValue({
                    sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                    fieldId: inventoryDetail_1.InventoryDetailFields.Quantity,
                    value: (0, roundingLib_1.multiply)(inventoryDetailLine.batchQuantity, isIncrease ? 1 : -1)
                });
                inventoryDetailSublist.commitLine({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail });
            }
        }
        else if (((_b = item === null || item === void 0 ? void 0 : item.inventoryDetailText) === null || _b === void 0 ? void 0 : _b.length) > 0) {
            transaction.setCurrentSublistValue({
                fieldId: inventoryAdjustment_1.InventoryAdjustmentInventoryFields.SerialNumbers,
                sublistId: itemSublistId,
                value: item.inventoryDetailText.join("\n")
            });
        }
    };
    exports.handleInventoryDetail = handleInventoryDetail;
    var getTransactionInventoryItemsDataMappedByLine = function (transactionId, transactionType) {
        var transaction = record.load({ type: transactionType, id: transactionId });
        var transactionInventoryItemsData = (0, exports.getTransactionInventoryItemsData)(transaction);
        return transactionInventoryItemsData.reduce(function (acc, item) {
            acc[item.transactionLineId] = item;
            return acc;
        }, {});
    };
    exports.getTransactionInventoryItemsDataMappedByLine = getTransactionInventoryItemsDataMappedByLine;
    var mergeQueryItemsDataAndLoadItemsData = function (queryData, itemReceiptOrFulfillmentItemsData, transferOrderItemData) {
        return {
            transactionLineId: itemReceiptOrFulfillmentItemsData.transactionLineId,
            units: itemReceiptOrFulfillmentItemsData.units,
            itemId: queryData[transaction_1.TransactionItemFields.Item],
            locationId: queryData[transaction_1.TransactionLineStandardFields.Location],
            quantity: itemReceiptOrFulfillmentItemsData.quantity,
            rate: transferOrderItemData.rate,
            inventoryDetail: itemReceiptOrFulfillmentItemsData.inventoryDetail
        };
    };
    exports.mergeQueryItemsDataAndLoadItemsData = mergeQueryItemsDataAndLoadItemsData;
    var getItemsSublistId = function (transactionType) {
        return transaction_1.TransactionTypes.InventoryAdjustment === transactionType ? inventoryAdjustment_1.InventoryAdjustmentSublists.Inventory : transaction_1.TransactionSublists.Item;
    };
    exports.getItemsSublistId = getItemsSublistId;
    var getBatchNumberOrigin = function (transactionType) {
        return [transaction_1.TransactionTypes.BrlInboundDeliveryCredit, transaction_1.TransactionTypes.ItemReceipt, transaction_1.TransactionTypes.InventoryAdjustment].includes(transactionType)
            ? inventoryDetail_1.InventoryDetailFields.ReceiptInventoryNumber
            : inventoryDetail_1.InventoryDetailFields.SerialLotNumber;
    };
    exports.getBatchNumberOrigin = getBatchNumberOrigin;
    var getUniqueBatchNumbersFromOutbound = function (transaction) {
        var batchNumberSet = new Set();
        var lineCount = transaction.getLineCount(transaction_1.TransactionSublists.Item);
        var isNumberedInventoryManagementEnabled = runtime_1.Runtime.isNumberedInventoryManagementEnabled();
        for (var line = 0; line < lineCount; line++) {
            var itemType = transaction.getSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                line: line,
                fieldId: transaction_1.TransactionItemFields.ItemType
            });
            if (!(0, itemEntity_1.isInventoryItem)(itemType) && !(0, itemEntity_1.isAssemblyItem)(itemType))
                continue;
            if (isNumberedInventoryManagementEnabled) {
                var inventoryDetail = transaction.getSublistSubrecord({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: inventoryDetail_1.InventoryDetailRecordType,
                    line: line
                });
                if (inventoryDetail) {
                    var invDetailCount = inventoryDetail.getLineCount({ sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail });
                    for (var j = 0; j < invDetailCount; j++) {
                        batchNumberSet.add(inventoryDetail.getSublistValue({
                            sublistId: inventoryAdjustment_1.InventorySublists.InventoryDetail,
                            fieldId: inventoryDetail_1.InventoryDetailFields.SerialLotNumber,
                            line: j
                        }));
                    }
                }
            }
        }
        return Array.from(batchNumberSet);
    };
    exports.getUniqueBatchNumbersFromOutbound = getUniqueBatchNumbersFromOutbound;
});
