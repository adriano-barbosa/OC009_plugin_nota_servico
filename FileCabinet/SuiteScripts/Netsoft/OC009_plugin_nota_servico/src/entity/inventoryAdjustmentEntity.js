/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/inventoryAdjustmentDAO", "../types/inboundDelivery", "../types/cancellationJournal"], function (require, exports, inventoryAdjustmentDAO_1, inboundDelivery_1, cancellationJournal_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isInventoryIncrease = exports.isAdjustmentDisabledForCancellation = exports.removeInventoryAdjustment = exports.handleInventoryAdjustment = void 0;
    var handleInventoryAdjustment = function (creationData) {
        if ((creationData === null || creationData === void 0 ? void 0 : creationData.items) == null || creationData.items.length < 1)
            return;
        var originalTransactionData = (0, inventoryAdjustmentDAO_1.queryInventoryAdjustmentCreationData)(creationData.originTransactionId);
        if (!originalTransactionData || (0, exports.isAdjustmentDisabledForCancellation)(creationData, originalTransactionData))
            return;
        creationData.inventoryAdjustmentAccount = originalTransactionData.inventoryAdjustmentAccount || originalTransactionData.firstExpenseAccount;
        creationData.isIncrease = (0, exports.isInventoryIncrease)(creationData.transactionType, originalTransactionData.cancelledDeliveryTransactionType);
        if (originalTransactionData.inventoryAdjustmentId) {
            (0, inventoryAdjustmentDAO_1.deleteInventoryAdjustment)(originalTransactionData.inventoryAdjustmentId);
        }
        (0, inventoryAdjustmentDAO_1.createInventoryAdjustment)(creationData);
    };
    exports.handleInventoryAdjustment = handleInventoryAdjustment;
    var removeInventoryAdjustment = function (transactionId) {
        var inventoryAdjustmentId = (0, inventoryAdjustmentDAO_1.queryInventoryAdjustmentIdByOriginTransaction)(transactionId);
        if (!inventoryAdjustmentId)
            return;
        (0, inventoryAdjustmentDAO_1.deleteInventoryAdjustment)(inventoryAdjustmentId);
    };
    exports.removeInventoryAdjustment = removeInventoryAdjustment;
    var isAdjustmentDisabledForCancellation = function (creationData, originalTransactionData) {
        return creationData.transactionType === cancellationJournal_1.CancellationJournalTransactionType && originalTransactionData.isAdjustmentDisabled;
    };
    exports.isAdjustmentDisabledForCancellation = isAdjustmentDisabledForCancellation;
    var isInventoryIncrease = function (recordType, originalTransactionType) {
        return (recordType === inboundDelivery_1.InboundDeliveryCustomTransactionType ||
            recordType === inboundDelivery_1.InboundDeliveryCreditCustomTransactionType ||
            (recordType === cancellationJournal_1.CancellationJournalTransactionType &&
                originalTransactionType !== inboundDelivery_1.InboundDeliveryCustomTransactionType &&
                originalTransactionType !== inboundDelivery_1.InboundDeliveryCreditCustomTransactionType));
    };
    exports.isInventoryIncrease = isInventoryIncrease;
});
