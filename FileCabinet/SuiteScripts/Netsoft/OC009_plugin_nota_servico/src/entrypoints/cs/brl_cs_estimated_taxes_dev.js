/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/format", "N/ui/message", "../../const/translationKeys", "../../entity/estimatedTaxEntity", "../../translator/translator", "./BannerHandler", "../../types/estimatedTax"], function (require, exports, format, message, translationKeys_1, estimatedTaxEntity_1, translator_1, BannerHandler_1, estimatedTax_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateEffectiveDates = exports.validateDuplicateRecord = exports.saveRecord = void 0;
    var saveRecord = function (context) {
        if (!(0, exports.validateDuplicateRecord)(context.currentRecord))
            return false;
        if (!(0, exports.validateEffectiveDates)(context.currentRecord))
            return false;
        return true;
    };
    exports.saveRecord = saveRecord;
    var validateDuplicateRecord = function (currentRecord) {
        var itemCode = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.ItemCode });
        var itemRecord = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.Item });
        var effectiveFrom = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffectiveFrom });
        var effetiveUntil = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffetiveUntil });
        var existingRecord = (0, estimatedTaxEntity_1.getEstimatedTaxByItemCodeAndItemRecord)(itemCode, effectiveFrom, effetiveUntil, itemRecord);
        if (existingRecord && existingRecord.id != currentRecord.id) {
            var titleScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ERR_TITLE;
            var messageScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ERR_MSG;
            if (!itemRecord) {
                titleScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ITEM_CODE_ERR_TITLE;
                messageScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ITEM_CODE_ERR_MSG;
            }
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                title: (0, translator_1.translate)(titleScriptId),
                message: (0, translator_1.translate)(messageScriptId),
                type: message.Type.ERROR,
                duration: 10000
            });
            return false;
        }
        return true;
    };
    exports.validateDuplicateRecord = validateDuplicateRecord;
    var validateEffectiveDates = function (currentRecord) {
        var effectiveFromString = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffectiveFrom });
        var effectiveUntilString = currentRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffetiveUntil });
        if (effectiveFromString && effectiveUntilString) {
            var effectiveFrom = format.parse({ value: effectiveFromString, type: format.Type.DATE });
            var effectiveUntil = format.parse({ value: effectiveUntilString, type: format.Type.DATE });
            if (effectiveFrom.getTime() > effectiveUntil.getTime()) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DATE_VALIDATION_ESTIMATED_TAXES_ERR_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.DATE_VALIDATION_ESTIMATED_TAXES_ERR_MSG),
                    type: message.Type.ERROR,
                    duration: 10000
                });
                return false;
            }
        }
        return true;
    };
    exports.validateEffectiveDates = validateEffectiveDates;
});
