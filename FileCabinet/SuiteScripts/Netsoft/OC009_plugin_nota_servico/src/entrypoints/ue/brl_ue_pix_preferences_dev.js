/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../entity/pixPreferencesEntity", "../../translator/translator", "../../types/pixPreferences"], function (require, exports, translationKeys_1, pixPreferencesEntity_1, translator_1, pixPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateDuplicatePixKey = exports.validatePixKeyQuantity = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        (0, exports.validatePixKeyQuantity)(context);
        (0, exports.validateDuplicatePixKey)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    var validatePixKeyQuantity = function (context) {
        if (context.type === context.UserEventType.CREATE) {
            var bankingInformationId = context.newRecord.getValue({ fieldId: pixPreferences_1.PixPreferencesFields.BankingInformation });
            if (bankingInformationId) {
                var count = (0, pixPreferencesEntity_1.countPixPreferencesByBankingInformation)(bankingInformationId);
                if (context.type === context.UserEventType.CREATE && count >= 20) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.PIX_KEY_QUANTITY_ERROR);
                }
            }
        }
    };
    exports.validatePixKeyQuantity = validatePixKeyQuantity;
    var validateDuplicatePixKey = function (context) {
        if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT) {
            var pixKey = context.newRecord.getValue({ fieldId: pixPreferences_1.PixPreferencesFields.PixKey });
            var bankingInformation = context.newRecord.getValue({ fieldId: pixPreferences_1.PixPreferencesFields.BankingInformation });
            var existingBankingInformation = (0, pixPreferencesEntity_1.getPixPreferencesByPixKeys)([pixKey]);
            if (existingBankingInformation) {
                for (var _i = 0, existingBankingInformation_1 = existingBankingInformation; _i < existingBankingInformation_1.length; _i++) {
                    var bankingInfo = existingBankingInformation_1[_i];
                    if (bankingInformation == bankingInfo.bankingInformation) {
                        throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DUPLICATE_PIX_KEY_CURRENT_BANKING_INFO_ERROR, [pixKey]);
                    }
                    else {
                        throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DUPLICATE_PIX_KEY_DIFF_BANKING_INFO_ERROR, [pixKey]);
                    }
                }
            }
        }
    };
    exports.validateDuplicatePixKey = validateDuplicatePixKey;
});
