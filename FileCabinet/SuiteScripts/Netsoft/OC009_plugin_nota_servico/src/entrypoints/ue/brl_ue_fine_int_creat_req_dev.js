/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "N/runtime", "N/ui/message", "../../const/constants", "../../const/translationKeys", "../../enum/fineAndInterestRequestStatusEnum", "../../runtime/runtime", "../../translator/translator", "../../types/fineInterestCreationRequest"], function (require, exports, redirect, runtime_1, message, constants_1, translationKeys_1, fineAndInterestRequestStatusEnum_1, runtime_2, translator_1, fineInterestCreationRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createBannerMessage = exports.showStatusRelatedBanners = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, exports.showStatusRelatedBanners)(context);
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    var showStatusRelatedBanners = function (context) {
        var statusId = context.newRecord.getValue({ fieldId: fineInterestCreationRequest_1.FineInterestCreationRequestFields.Status });
        var statusScriptId = (0, fineAndInterestRequestStatusEnum_1.getFineAndInterestRequestStatusScriptIdById)(statusId);
        if (statusScriptId === fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Pending || statusScriptId === fineAndInterestRequestStatusEnum_1.FineAndInterestRequestStatusEnum.Processing) {
            (0, exports.createBannerMessage)(context, message.Type.INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINANCE_CHARGES_APPLYING_CHARGES_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.FINANCE_CHARGES_APPLYING_CHARGES_MSG));
        }
    };
    exports.showStatusRelatedBanners = showStatusRelatedBanners;
    var createBannerMessage = function (context, type, title, messageContent) {
        context.form.addPageInitMessage({
            type: type,
            title: title,
            message: messageContent
        });
    };
    exports.createBannerMessage = createBannerMessage;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.FINE_INTEREST_SPA_URL });
    }
});
