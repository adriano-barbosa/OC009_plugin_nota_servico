/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "N/ui/message", "N/url", "N/https", "../../translator/translator", "../../const/translationKeys", "N/log", "../../types/inboundDelivery", "../../entity/inboundDeliveryEntity", "./BannerHandler", "../../error/customError"], function (require, exports, message, message_1, url, https, translator_1, translationKeys_1, log, inboundDelivery_1, inboundDeliveryEntity_1, BannerHandler_1, customError_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createInboundDelivery = exports.pageInit = void 0;
    var isProcessingInboundDelivery = false;
    function pageInit(_context) {
        return;
    }
    exports.pageInit = pageInit;
    var createInboundDelivery = function (itemReceiptId, itemFulfillmentId) {
        return new Promise(function (resolve, reject) {
            if (isProcessingInboundDelivery)
                return;
            if ((0, inboundDeliveryEntity_1.hasInboundDelivery)(itemReceiptId)) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_EXISTING_INBOUND_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_EXISTING_INBOUND_MSG),
                    type: message_1.Type.ERROR
                });
                isProcessingInboundDelivery = true;
                resolve();
                return;
            }
            isProcessingInboundDelivery = true;
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.INFORMATION,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_CREATING_INBOUND_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_CREATING_INBOUND_MSG)
            });
            var suiteletUrl = url.resolveScript({
                scriptId: "customscript_brl_ss_item_receipt_trans",
                deploymentId: "customdeploy_brl_ss_item_receipt_trans",
                returnExternalUrl: false
            });
            https.post
                .promise({
                body: JSON.stringify({
                    sourceTransactionId: itemReceiptId,
                    targetRecordType: inboundDelivery_1.InboundDeliveryCreditCustomTransactionType,
                    secondaryTransactionId: itemFulfillmentId
                }),
                url: suiteletUrl
            })
                .then(function (response) {
                BannerHandler_1.BannerHandler.getInstance().hideBanner();
                window.location.href = response.body;
                isProcessingInboundDelivery = false;
                resolve();
            })
                .catch(function onRejected(reason) {
                isProcessingInboundDelivery = false;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.ERROR,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_INBOUND_CREATION_FAILED_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_RECEIPT_INBOUND_CREATION_FAILED_MSG),
                    duration: 10000
                });
                log.error("Error occurred on Item Receipt transform", reason);
                reject(new customError_1.CustomError(reason.name, reason.message));
            });
        });
    };
    exports.createInboundDelivery = createInboundDelivery;
});
