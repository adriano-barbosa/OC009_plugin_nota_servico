/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../types/transaction", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "../../entity/transferOrderEntity", "../../entity/fileEntity", "../../entity/inboundDeliveryEntity", "../../entity/outboundDeliveryEntity"], function (require, exports, runtime_1, transaction_1, runtime_2, translator_1, translationKeys_1, transferOrderEntity_1, fileEntity_1, inboundDeliveryEntity_1, outboundDeliveryEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.shouldAddButton = exports.addCreateInboundDeliveryButton = exports.beforeLoad = void 0;
    var CREATE_INBOUND_DELIVERY_BUTTON = "custpage_brl_btn_create_inbound_delivery";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type === context.UserEventType.VIEW) {
            (0, exports.addCreateInboundDeliveryButton)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var addCreateInboundDeliveryButton = function (context) {
        var itemReceiptId = context.newRecord.getValue(transaction_1.TransactionFields.Id);
        var itemFulfillmentId = context.newRecord.getValue(transaction_1.TransactionStandardFields.ItemFulfillment);
        if ((0, exports.shouldAddButton)(itemReceiptId, itemFulfillmentId)) {
            context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)("brl_cs_item_receipt.js");
            context.form.addButton({
                id: CREATE_INBOUND_DELIVERY_BUTTON,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_TRANSACTION_CREATE_INBOUND_DELIVERY_BTN),
                functionName: "createInboundDelivery(".concat(itemReceiptId, ", ").concat(itemFulfillmentId, ")")
            });
        }
    };
    exports.addCreateInboundDeliveryButton = addCreateInboundDeliveryButton;
    var shouldAddButton = function (itemReceiptId, itemFulfillmentId) {
        return (0, transferOrderEntity_1.isOriginTransferOrderIntercompany)(itemReceiptId) && (0, outboundDeliveryEntity_1.hasCertifiedOutboundDelivery)(itemFulfillmentId) && !(0, inboundDeliveryEntity_1.hasInboundDelivery)(itemReceiptId);
    };
    exports.shouldAddButton = shouldAddButton;
});
