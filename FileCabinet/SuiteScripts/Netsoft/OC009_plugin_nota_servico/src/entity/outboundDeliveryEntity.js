/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum", "./cancellationJournalEntity", "../dao/outboundDeliveryDAO", "../types/cancellationJournal", "../types/transaction", "../lib/transactionLib", "./itemFulfillmentEntity"], function (require, exports, certifiedEDocumentStatusEnum_1, cancellationJournalEntity_1, outboundDeliveryDAO_1, cancellationJournal_1, transaction_1, transactionLib_1, itemFulfillmentEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setTermFieldAsEmpty = exports.hasCertifiedOutboundDelivery = exports.hasOutboundDelivery = exports.createOutboundDeliveryItems = exports.transformFromItemFulfillment = exports.getOutboundDeliveryCreationFields = exports.transformOutboundDelivery = exports.isOutboundDeliveryEditable = void 0;
    var isOutboundDeliveryEditable = function (statusId) {
        var statusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isOutboundDeliveryEditable = isOutboundDeliveryEditable;
    /**
     * Transforms an outbound Delivery into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The transaction transformation context
     */
    var transformOutboundDelivery = function (context) {
        if (context.targetRecordType == cancellationJournal_1.CancellationJournalTransactionType) {
            return (0, cancellationJournalEntity_1.transformFromOutboundDelivery)(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformOutboundDelivery = transformOutboundDelivery;
    var getOutboundDeliveryCreationFields = function (itemFulfillmentId, outboundDeliveryData) {
        return [
            { id: transaction_1.TransactionFields.CreatedFrom, value: itemFulfillmentId },
            { id: transaction_1.TransactionFields.Entity, value: outboundDeliveryData.customerId },
            { id: transaction_1.TransactionFields.Subsidiary, value: outboundDeliveryData.subsidiaryId },
            { id: transaction_1.TransactionStandardFields.Location, value: outboundDeliveryData.location },
            { id: transaction_1.TransactionStandardFields.HandlingCost, value: outboundDeliveryData.handlingCost },
            { id: transaction_1.TransactionStandardFields.ShippingCost, value: outboundDeliveryData.shippingCost },
            { id: transaction_1.TransactionStandardFields.ShippingMethod, value: outboundDeliveryData.shippingMethod },
            { id: transaction_1.TransactionFields.DisableInventoryAdjustment, value: true }
        ];
    };
    exports.getOutboundDeliveryCreationFields = getOutboundDeliveryCreationFields;
    var transformFromItemFulfillment = function (sourceTransactionId) {
        if (sourceTransactionId == null)
            return null;
        var outboundDeliveryCreationData = (0, itemFulfillmentEntity_1.getItemFulfillmentById)(sourceTransactionId);
        var outboundDeliveryFields = (0, exports.getOutboundDeliveryCreationFields)(sourceTransactionId, outboundDeliveryCreationData);
        var outboundDeliveryWrapper = (0, outboundDeliveryDAO_1.createOutboundDeliveryRecord)(outboundDeliveryFields);
        (0, exports.createOutboundDeliveryItems)(outboundDeliveryWrapper.getRecordObj(), outboundDeliveryCreationData.items);
        return outboundDeliveryWrapper.save();
    };
    exports.transformFromItemFulfillment = transformFromItemFulfillment;
    var createOutboundDeliveryItems = function (outboundDeliveryRecord, itemsData) {
        if (itemsData === void 0) { itemsData = []; }
        itemsData.forEach(function (item) {
            outboundDeliveryRecord.selectNewLine({ sublistId: transaction_1.TransactionSublists.Item });
            outboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Item,
                value: item.itemId
            });
            outboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Quantity,
                value: item.quantity
            });
            outboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.UnitOfMeasure,
                value: item.units
            });
            outboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Rate,
                value: item.rate
            });
            (0, transactionLib_1.handleInventoryDetail)(outboundDeliveryRecord, item, true);
            outboundDeliveryRecord.commitLine({ sublistId: transaction_1.TransactionSublists.Item });
        });
    };
    exports.createOutboundDeliveryItems = createOutboundDeliveryItems;
    /**
     * Verifies if an item fulfillment has an associated Outbound Delivery
     *
     * @param {string} itemFulfillmentId The invoice ID
     * @return {Boolean} true if item fulfillment has associated Outbound Delivery, false otherwise
     */
    var hasOutboundDelivery = function (itemFulfillmentId) {
        var outboundDeliveryIds = (0, outboundDeliveryDAO_1.queryOutboundDeliveryByItemFulfillmentId)(itemFulfillmentId);
        return !!outboundDeliveryIds && outboundDeliveryIds.length > 0;
    };
    exports.hasOutboundDelivery = hasOutboundDelivery;
    /**
     * Verifies if an item fulfillment has an associated Certified Outbound Delivery
     *
     * @param {string} itemFulfillmentId The invoice ID
     * @return {Boolean} true if item fulfillment has associated Certified Outbound Delivery, false otherwise
     */
    var hasCertifiedOutboundDelivery = function (itemFulfillmentId) {
        var outboundDeliveryIds = (0, outboundDeliveryDAO_1.queryCertifiedOutboundDeliveryByItemFulfillmentId)(itemFulfillmentId);
        return !!outboundDeliveryIds && outboundDeliveryIds.length > 0;
    };
    exports.hasCertifiedOutboundDelivery = hasCertifiedOutboundDelivery;
    var setTermFieldAsEmpty = function (id) {
        (0, outboundDeliveryDAO_1.updateOutboundDeliveryTermField)(id, "");
    };
    exports.setTermFieldAsEmpty = setTermFieldAsEmpty;
});
