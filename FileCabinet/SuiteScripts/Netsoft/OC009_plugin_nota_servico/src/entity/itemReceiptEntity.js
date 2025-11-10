/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./inboundDeliveryEntity", "../types/inboundDelivery"], function (require, exports, inboundDeliveryEntity_1, inboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transformItemReceipt = void 0;
    /**
     * Transforms an item fulfillment into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The transaction transformation context
     */
    var transformItemReceipt = function (context) {
        if (context.targetRecordType == inboundDelivery_1.InboundDeliveryCreditCustomTransactionType) {
            return (0, inboundDeliveryEntity_1.transformFromItemReceipt)(context.sourceTransactionId, context.secondaryTransactionId);
        }
        return null;
    };
    exports.transformItemReceipt = transformItemReceipt;
});
