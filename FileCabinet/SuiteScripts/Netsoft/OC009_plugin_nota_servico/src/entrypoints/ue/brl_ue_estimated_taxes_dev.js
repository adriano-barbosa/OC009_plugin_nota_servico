/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/format", "../../const/translationKeys", "../../entity/estimatedTaxEntity", "../../translator/translator", "../../types/estimatedTax"], function (require, exports, format, translationKeys_1, estimatedTaxEntity_1, translator_1, estimatedTax_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateDuplicateRecord = exports.validateEffectiveDates = exports.beforeSubmit = void 0;
    var beforeSubmit = function (context) {
        (0, exports.validateDuplicateRecord)(context.newRecord);
        (0, exports.validateEffectiveDates)(context.newRecord);
    };
    exports.beforeSubmit = beforeSubmit;
    var validateEffectiveDates = function (newRecord) {
        var effectiveFromString = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffectiveFrom });
        var effectiveUntilString = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffetiveUntil });
        if (effectiveFromString && effectiveUntilString) {
            var effectiveFrom = format.parse({ value: effectiveFromString, type: format.Type.DATE });
            var effectiveUntil = format.parse({ value: effectiveUntilString, type: format.Type.DATE });
            if (effectiveFrom.getTime() > effectiveUntil.getTime()) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DATE_VALIDATION_ESTIMATED_TAXES_ERR_MSG);
            }
        }
    };
    exports.validateEffectiveDates = validateEffectiveDates;
    var validateDuplicateRecord = function (newRecord) {
        var itemCode = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.ItemCode });
        var itemRecord = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.Item });
        var effectiveFrom = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffectiveFrom });
        var effetiveUntil = newRecord.getValue({ fieldId: estimatedTax_1.EstimatedTaxFields.EffetiveUntil });
        if (itemCode) {
            var existingRecord = (0, estimatedTaxEntity_1.getEstimatedTaxByItemCodeAndItemRecord)(itemCode, effectiveFrom, effetiveUntil, itemRecord);
            if (existingRecord && existingRecord.id != newRecord.id) {
                var messageScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ERR_MSG;
                if (!itemRecord) {
                    messageScriptId = translationKeys_1.TranslationKeys.DUPLICATE_ESTIMATED_TAXES_ITEM_CODE_ERR_MSG;
                }
                throw (0, translator_1.translate)(messageScriptId);
            }
        }
    };
    exports.validateDuplicateRecord = validateDuplicateRecord;
});
