/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "../../const/translationKeys", "../../translator/translator", "./BannerHandler", "../../types/fieldMappingForCfopDetermination", "../../entity/fieldMappingForCfopDeterminationEntity"], function (require, exports, message, translationKeys_1, translator_1, BannerHandler_1, fieldMappingForCfopDetermination_1, fieldMappingForCfopDeterminationEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = void 0;
    var saveRecord = function (context) {
        var isValidCustomFieldId = validateCustomFieldIdValue(context.currentRecord);
        if (!isValidCustomFieldId) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INVALID_CUSTOM_CFOP_DET_FIELD_ID_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INVALID_CUSTOM_CFOP_DET_FIELD_ID_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
        }
        return isValidCustomFieldId;
    };
    exports.saveRecord = saveRecord;
    var validateCustomFieldIdValue = function (record) {
        var customFieldId = record.getValue(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.CustomFieldId) || "";
        return (0, fieldMappingForCfopDeterminationEntity_1.isCustomFieldIdValid)(customFieldId);
    };
});
