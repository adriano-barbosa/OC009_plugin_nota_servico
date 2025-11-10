/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/outboundDelivery", "./outboundDeliveryEntity", "../dao/itemFulfillmentDAO"], function (require, exports, outboundDelivery_1, outboundDeliveryEntity_1, itemFulfillmentDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getItemFulfillmentById = exports.transformItemFulfillment = void 0;
    /**
     * Transforms an item fulfillment into a custom transaction according to the context
     *
     * @param {TransactionTransformContext} context The transaction transformation context
     */
    var transformItemFulfillment = function (context) {
        if (context.targetRecordType == outboundDelivery_1.OutboundDeliveryCustomTransactionType) {
            return (0, outboundDeliveryEntity_1.transformFromItemFulfillment)(context.sourceTransactionId);
        }
        return null;
    };
    exports.transformItemFulfillment = transformItemFulfillment;
    var getItemFulfillmentById = function (itemFulfillmentId) {
        return (0, itemFulfillmentDAO_1.queryItemFulfillmentById)(itemFulfillmentId);
    };
    exports.getItemFulfillmentById = getItemFulfillmentById;
});
