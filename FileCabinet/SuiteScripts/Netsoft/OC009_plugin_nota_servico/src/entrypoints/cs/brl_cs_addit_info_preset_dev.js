/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "N/ui/message", "../../const/translationKeys", "../../lib/validationLib", "../../translator/translator", "./BannerHandler", "../../types/additionalInformationPreset"], function (require, exports, message, translationKeys_1, validationLib_1, translator_1, BannerHandler_1, additionalInformationPreset_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = exports.fieldChanged = void 0;
    function fieldChanged(context) {
        spedCodeFieldChanged(context);
    }
    exports.fieldChanged = fieldChanged;
    var saveRecord = function (context) {
        var isValidSpedExternalId = validateSpecialCharsInSpedCode(context.currentRecord);
        if (!isValidSpedExternalId) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ADDIT_INFO_PRESET_SPED_CODE_INVALID_CHARS_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ADDIT_INFO_PRESET_SPED_CODE_INVALID_CHARS_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
        }
        return isValidSpedExternalId;
    };
    exports.saveRecord = saveRecord;
    var validateSpecialCharsInSpedCode = function (record) {
        var spedExternalId = record.getValue(additionalInformationPreset_1.AdditionalInformationPresetFields.SpedCode) || "";
        return (0, validationLib_1.checkValueIsDigitsOrLettersOnly)(spedExternalId);
    };
    var spedCodeFieldChanged = function (context) {
        if (context.fieldId === additionalInformationPreset_1.AdditionalInformationPresetFields.SpedCode) {
            if (!validateSpecialCharsInSpedCode(context.currentRecord)) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.ADDIT_INFO_PRESET_SPED_CODE_INVALID_CHARS_ALERT_ERROR_MSG));
            }
        }
    };
});
