/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../translator/translator", "../../const/translationKeys", "../../lib/validationLib", "../../types/additionalInformationPreset"], function (require, exports, translator_1, translationKeys_1, validationLib_1, additionalInformationPreset_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateSpedCode = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            (0, exports.validateSpedCode)(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var validateSpedCode = function (record) {
        var spedCode = record.getValue(additionalInformationPreset_1.AdditionalInformationPresetFields.SpedCode) || "";
        if ((spedCode === null || spedCode === void 0 ? void 0 : spedCode.length) > 6) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.ADDIT_INFO_PRESET_SPED_CODE_MAX_LENGTH_ERROR_MSG);
        }
        if (!(0, validationLib_1.checkValueIsDigitsOrLettersOnly)(spedCode)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.ADDIT_INFO_PRESET_SPED_CODE_INVALID_CHARS_ERROR_MSG);
        }
    };
    exports.validateSpedCode = validateSpedCode;
});
