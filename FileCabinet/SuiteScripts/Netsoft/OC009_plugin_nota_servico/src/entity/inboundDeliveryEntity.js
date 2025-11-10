/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../enum/certifiedEDocumentStatusEnum", "../dao/inboundDeliveryDAO", "../dao/dao", "../dao/itemReceiptDAO", "../lib/accessKeyLib", "../lib/dateTimeClientLib", "./cancellationJournalEntity", "../types/cancellationJournal", "../types/transaction", "../lib/transactionLib"], function (require, exports, certifiedEDocumentStatusEnum_1, inboundDeliveryDAO_1, dao_1, itemReceiptDAO_1, accessKeyLib_1, dateTimeClientLib_1, cancellationJournalEntity_1, cancellationJournal_1, transaction_1, transactionLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createInboundDeliveryItems = exports.transformFromItemReceipt = exports.getInboundDeliveryCreationFields = exports.hasInboundDelivery = exports.transformInboundDelivery = exports.isInboundDeliveryEditable = void 0;
    var isInboundDeliveryEditable = function (statusId) {
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isInboundDeliveryEditable = isInboundDeliveryEditable;
    var transformInboundDelivery = function (context) {
        if (context.targetRecordType == cancellationJournal_1.CancellationJournalTransactionType) {
            return (0, cancellationJournalEntity_1.transformFromInboundDelivery)(context.sourceTransactionId, context.transactionType);
        }
        return null;
    };
    exports.transformInboundDelivery = transformInboundDelivery;
    /**
     * Verifies if an item receipt has an associated Inbound Delivery
     *
     * @param {string} itemReceiptId The Item Receipt ID
     * @return {Boolean} true if item receipt has associated Inbound Delivery, false otherwise
     */
    var hasInboundDelivery = function (itemReceiptId) {
        var inboundDeliveryIds = (0, inboundDeliveryDAO_1.queryInboundDeliveryByItemReceiptId)(itemReceiptId);
        return !!inboundDeliveryIds && inboundDeliveryIds.length > 0;
    };
    exports.hasInboundDelivery = hasInboundDelivery;
    var getInboundDeliveryCreationFields = function (itemReceiptId, inboundDeliveryData) {
        var certifiedStatusId = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified);
        return [
            { id: transaction_1.TransactionFields.Entity, value: inboundDeliveryData.vendorId },
            { id: transaction_1.TransactionFields.Subsidiary, value: inboundDeliveryData.subsidiaryId },
            { id: transaction_1.TransactionFields.CreatedFrom, value: itemReceiptId },
            { id: transaction_1.TransactionStandardFields.HandlingCost, value: inboundDeliveryData.handlingCost },
            { id: transaction_1.TransactionStandardFields.ShippingCost, value: inboundDeliveryData.shippingCost },
            { id: transaction_1.TransactionStandardFields.ShippingMethod, value: inboundDeliveryData.shippingMethod },
            { id: transaction_1.TransactionFields.CertifiedDocumentSeries, value: inboundDeliveryData.certifiedDocumentSeries },
            { id: transaction_1.TransactionFields.CertifiedDocumentNumber, value: inboundDeliveryData.certifiedDocumentNumber },
            { id: transaction_1.TransactionFields.CertificationDate, value: (0, dateTimeClientLib_1.parseDateTime)(inboundDeliveryData.certificationDate) },
            { id: transaction_1.TransactionFields.CertificationProtocol, value: inboundDeliveryData.certificationProtocol },
            { id: transaction_1.TransactionFields.AccessKey, value: inboundDeliveryData.accessKey },
            { id: transaction_1.TransactionFields.EDocumentModel, value: (0, accessKeyLib_1.parseAccessKey)(inboundDeliveryData.accessKey).model },
            { id: transaction_1.TransactionFields.EDocumentStatus, value: certifiedStatusId },
            { id: transaction_1.TransactionFields.AdditionalInformationPreset, value: inboundDeliveryData.additionalInfoPreset },
            { id: transaction_1.TransactionFields.AdditionalInformation, value: inboundDeliveryData.additionalInfoText },
            { id: transaction_1.TransactionFields.EDocumentReturnMessage, value: inboundDeliveryData.eDocReturnMessage },
            { id: transaction_1.TransactionFields.DisableInventoryAdjustment, value: true },
            { id: transaction_1.TransactionFields.PostIncomingEDocument, value: true }
        ];
    };
    exports.getInboundDeliveryCreationFields = getInboundDeliveryCreationFields;
    var transformFromItemReceipt = function (itemReceiptId, itemFulfillmentId) {
        if (itemReceiptId == null || itemFulfillmentId == null)
            return null;
        var inboundDeliveryCreationData = (0, itemReceiptDAO_1.queryInboundDeliveryCreationDataFromItemReceipt)(itemReceiptId, itemFulfillmentId);
        var inboundDeliveryFields = (0, exports.getInboundDeliveryCreationFields)(itemReceiptId, inboundDeliveryCreationData);
        var inboundDeliveryWrapper = (0, inboundDeliveryDAO_1.createInboundDeliveryRecord)(inboundDeliveryFields);
        (0, exports.createInboundDeliveryItems)(inboundDeliveryWrapper.getRecordObj(), inboundDeliveryCreationData.items);
        return inboundDeliveryWrapper.save();
    };
    exports.transformFromItemReceipt = transformFromItemReceipt;
    var createInboundDeliveryItems = function (inboundDeliveryRecord, itemsData) {
        if (itemsData === void 0) { itemsData = []; }
        itemsData.forEach(function (item) {
            inboundDeliveryRecord.selectNewLine({ sublistId: transaction_1.TransactionSublists.Item });
            inboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Item,
                value: item.itemId
            });
            inboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Quantity,
                value: item.quantity
            });
            inboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionStandardFields.Location,
                value: item.locationId
            });
            inboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.UnitOfMeasure,
                value: item.units
            });
            inboundDeliveryRecord.setCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.Rate,
                value: item.rate
            });
            (0, transactionLib_1.handleInventoryDetail)(inboundDeliveryRecord, item, true);
            inboundDeliveryRecord.commitLine({ sublistId: transaction_1.TransactionSublists.Item });
        });
    };
    exports.createInboundDeliveryItems = createInboundDeliveryItems;
});
