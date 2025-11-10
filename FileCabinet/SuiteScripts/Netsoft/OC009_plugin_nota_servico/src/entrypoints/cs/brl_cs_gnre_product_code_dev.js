/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "../../entity/gnreProductCodeEntity", "../../translator/translator", "../../const/translationKeys", "../../types/gnreProductCode", "./BannerHandler"], function (require, exports, message, gnreProductCodeEntity_1, translator_1, translationKeys_1, gnreProductCode_1, BannerHandler_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateDuplicatedProductCode = exports.saveRecord = void 0;
    function saveRecord(context) {
        var productCode = context.currentRecord.getValue({ fieldId: gnreProductCode_1.GnreProductCodeRecordFields.Code });
        var internalId = context.currentRecord.getValue({ fieldId: gnreProductCode_1.GnreProductCodeRecordFields.Id });
        return validateDuplicatedProductCode(productCode, internalId);
    }
    exports.saveRecord = saveRecord;
    function validateDuplicatedProductCode(code, internalId) {
        if ((0, gnreProductCodeEntity_1.doesGnreProductCodeExistWithCode)(code, internalId)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.ERROR,
                duration: 10000,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_GNRE_PRODUCT_CODE_EXISTS_ERROR_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_GNRE_PRODUCT_CODE_EXISTS_ERROR_MSG)
            });
            return false;
        }
        return true;
    }
    exports.validateDuplicatedProductCode = validateDuplicatedProductCode;
});
