/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../lib/entityClientLib", "../../lib/federalTaxRegClientUtilsLib", "../../types/customer"], function (require, exports, translationKeys_1, entityClientLib_1, federalTaxRegClientUtilsLib_1, customer_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === customer_1.CustomerFields.FederalTaxRegistration || context.fieldId === customer_1.CustomerFields.Type) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: customer_1.CustomerFields.FederalTaxRegistration,
                isPersonFieldId: customer_1.CustomerFields.Type,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_CUSTOMER_FEDERAL_TAX_REGISTRATION_ERROR
            });
        }
        if (context.fieldId === customer_1.CustomerFields.SuframaRegistration) {
            (0, entityClientLib_1.validateAndSetSuframaRegistration)({
                currentRecord: context.currentRecord,
                suframaRegFieldId: customer_1.CustomerFields.SuframaRegistration,
                titleScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_TITLE,
                messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG
            });
        }
    }
    exports.fieldChanged = fieldChanged;
    var saveRecord = function (context) {
        return (0, entityClientLib_1.validateAndSetSuframaRegistration)({
            currentRecord: context.currentRecord,
            suframaRegFieldId: customer_1.CustomerFields.SuframaRegistration,
            titleScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_TITLE,
            messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG,
            isSave: true
        });
    };
    exports.saveRecord = saveRecord;
});
