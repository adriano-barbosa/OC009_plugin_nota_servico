/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/ui/message", "../translator/translator", "./stringFormatterLib", "./suframaRegistrationFormattingLib", "./suframaRegistrationValidationLib", "../entrypoints/cs/BannerHandler"], function (require, exports, message, translator_1, stringFormatterLib_1, suframaRegistrationFormattingLib_1, suframaRegistrationValidationLib_1, BannerHandler_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAndSetSuframaRegistration = void 0;
    /**
     * Validates and sets the formatted value for the SUFRAMA Registration field
     *
     * @param {Object} EntityClientLibParams
     * @param {string} currentRecord The current record to be manipulated
     * @param {string} suframaRegFieldId The field's ID
     * @param {string} titleScriptId The ID of the translation string for the banner title
     * @param {string} messageScriptId The ID of the translation string for the banner message
     */
    var validateAndSetSuframaRegistration = function (_a) {
        var currentRecord = _a.currentRecord, suframaRegFieldId = _a.suframaRegFieldId, titleScriptId = _a.titleScriptId, messageScriptId = _a.messageScriptId, _b = _a.isSave, isSave = _b === void 0 ? false : _b;
        var fieldContent = currentRecord.getValue(suframaRegFieldId);
        if (fieldContent && fieldContent.length > 0) {
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, suframaRegistrationValidationLib_1.isSuframaRegistrationValid)(cleanValue)) {
                if (isSave) {
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        title: (0, translator_1.translate)(titleScriptId),
                        message: (0, translator_1.translate)(messageScriptId),
                        type: message.Type.WARNING,
                        duration: 10000
                    });
                }
                else {
                    //ts-ignore
                    alert((0, translator_1.translate)(messageScriptId));
                }
                return false;
            }
            currentRecord.setValue({
                fieldId: suframaRegFieldId,
                value: (0, suframaRegistrationFormattingLib_1.getFormattedSuframaRegistration)(cleanValue),
                ignoreFieldChange: true
            });
        }
        return true;
    };
    exports.validateAndSetSuframaRegistration = validateAndSetSuframaRegistration;
});
