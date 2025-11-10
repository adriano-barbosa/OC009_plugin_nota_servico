/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "N/ui/message", "N/url", "N/https", "../../translator/translator", "../../const/translationKeys", "../../entity/outboundDeliveryEntity", "N/log", "./BannerHandler", "../../error/customError", "../../types/outboundDelivery"], function (require, exports, message, message_1, url, https, translator_1, translationKeys_1, outboundDeliveryEntity_1, log, BannerHandler_1, customError_1, outboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createOutboundDelivery = exports.pageInit = void 0;
    var isProcessingOutboundDelivery = false;
    function pageInit(_context) {
        return;
    }
    exports.pageInit = pageInit;
    var createOutboundDelivery = function (itemFulfillmentId) {
        return new Promise(function (resolve, reject) {
            if (isProcessingOutboundDelivery)
                return;
            if ((0, outboundDeliveryEntity_1.hasOutboundDelivery)(itemFulfillmentId)) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_EXISTING_OUTBOUND_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_EXISTING_OUTBOUND_MSG),
                    type: message_1.Type.ERROR
                });
                isProcessingOutboundDelivery = true;
                resolve();
                return;
            }
            isProcessingOutboundDelivery = true;
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.INFORMATION,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_CREATING_OUTBOUND_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_CREATING_OUTBOUND_MSG)
            });
            var suiteletUrl = url.resolveScript({
                scriptId: "customscript_brl_ss_item_fulfill_trans",
                deploymentId: "customdeploy_brl_ss_item_fulfill_trans",
                returnExternalUrl: false
            });
            https.post
                .promise({
                body: JSON.stringify({
                    sourceTransactionId: itemFulfillmentId,
                    targetRecordType: outboundDelivery_1.OutboundDeliveryCustomTransactionType
                }),
                url: suiteletUrl
            })
                .then(function (response) {
                BannerHandler_1.BannerHandler.getInstance().hideBanner();
                window.location.href = response.body;
                isProcessingOutboundDelivery = false;
                resolve();
            })
                .catch(function onRejected(reason) {
                isProcessingOutboundDelivery = false;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.ERROR,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_OUTBOUND_CREATION_FAILED_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_ITEM_FULFILLMENT_OUTBOUND_CREATION_FAILED_MSG),
                    duration: 10000
                });
                log.error("Error occurred on Item Fulfillment transform", reason);
                reject(new customError_1.CustomError(reason.name, reason.message));
            });
        });
    };
    exports.createOutboundDelivery = createOutboundDelivery;
});
