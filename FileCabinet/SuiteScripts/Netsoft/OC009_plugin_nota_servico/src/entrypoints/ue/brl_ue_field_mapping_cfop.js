/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../translator/translator", "../../types/fieldMappingForCfopDetermination", "../../entity/fieldMappingForCfopDeterminationEntity"], function (require, exports, translationKeys_1, translator_1, fieldMappingForCfopDetermination_1, fieldMappingForCfopDeterminationEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = void 0;
    var beforeSubmit = function (context) {
        var isValidCustomFieldId = validateCustomFieldIdValue(context);
        if (!isValidCustomFieldId) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.INVALID_CUSTOM_CFOP_DET_FIELD_ID_ERROR_MSG);
        }
    };
    exports.beforeSubmit = beforeSubmit;
    var validateCustomFieldIdValue = function (context) {
        var customFieldId = context.newRecord.getValue(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.CustomFieldId) || "";
        return (0, fieldMappingForCfopDeterminationEntity_1.isCustomFieldIdValid)(customFieldId);
    };
});
