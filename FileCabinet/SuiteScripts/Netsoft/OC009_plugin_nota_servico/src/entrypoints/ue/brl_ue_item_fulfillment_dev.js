/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../types/transaction", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "../../entity/transferOrderEntity", "../../entity/outboundDeliveryEntity", "../../entity/fileEntity"], function (require, exports, runtime_1, transaction_1, runtime_2, translator_1, translationKeys_1, transferOrderEntity_1, outboundDeliveryEntity_1, fileEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addCreateOutboundDeliveryButton = exports.beforeLoad = void 0;
    var CREATE_OUTBOUND_DELIVERY_BUTTON = "custpage_brl_btn_create_outbound_delivery";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type === context.UserEventType.VIEW) {
            (0, exports.addCreateOutboundDeliveryButton)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var addCreateOutboundDeliveryButton = function (context) {
        var itemFulfillmentId = context.newRecord.getValue(transaction_1.TransactionFields.Id);
        if ((0, transferOrderEntity_1.isOriginTransferOrderIntercompany)(itemFulfillmentId) && !(0, outboundDeliveryEntity_1.hasOutboundDelivery)(itemFulfillmentId)) {
            context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)("brl_cs_item_fulfillment.js");
            context.form.addButton({
                id: CREATE_OUTBOUND_DELIVERY_BUTTON,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_TRANSACTION_CREATE_OUTBOUND_DELIVERY_BTN),
                functionName: "createOutboundDelivery(".concat(itemFulfillmentId, ")")
            });
        }
    };
    exports.addCreateOutboundDeliveryButton = addCreateOutboundDeliveryButton;
});
