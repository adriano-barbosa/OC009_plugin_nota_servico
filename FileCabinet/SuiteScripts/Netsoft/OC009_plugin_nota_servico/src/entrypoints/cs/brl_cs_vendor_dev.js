/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../lib/entityClientLib", "../../lib/federalTaxRegClientUtilsLib", "../../lib/transactionClientLib", "../../translator/translator", "../../types/vendor"], function (require, exports, translationKeys_1, entityClientLib_1, federalTaxRegClientUtilsLib_1, transactionClientLib_1, translator_1, vendor_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === vendor_1.VendorFields.FederalTaxRegistration || context.fieldId === vendor_1.VendorFields.Type) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: vendor_1.VendorFields.FederalTaxRegistration,
                isPersonFieldId: vendor_1.VendorFields.Type,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_VENDOR_FEDERAL_TAX_REGISTRATION_ERROR
            });
        }
        if (context.fieldId === vendor_1.VendorFields.SuframaRegistration) {
            (0, entityClientLib_1.validateAndSetSuframaRegistration)({
                currentRecord: context.currentRecord,
                suframaRegFieldId: vendor_1.VendorFields.SuframaRegistration,
                titleScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_TITLE,
                messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG
            });
        }
        if (context.fieldId === vendor_1.VendorFields.MarketplacePlatformIntermediary) {
            var marketplacePlatformValue = context.currentRecord.getValue({ fieldId: context.fieldId });
            (0, transactionClientLib_1.setFieldsDisabledAndMandatory)(context, [vendor_1.VendorFields.SubsidiaryIdInMarketplace], !marketplacePlatformValue, marketplacePlatformValue);
        }
    }
    exports.fieldChanged = fieldChanged;
    var saveRecord = function (context) {
        var marketplacePlatformValue = context.currentRecord.getValue({ fieldId: vendor_1.VendorFields.MarketplacePlatformIntermediary });
        if (marketplacePlatformValue) {
            var subsidiaryIdInMarketplaceValue = context.currentRecord.getValue({ fieldId: vendor_1.VendorFields.SubsidiaryIdInMarketplace });
            if (subsidiaryIdInMarketplaceValue === "") {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBSIDIARY_ID_IN_MARKETPLACE_MANDATORY_ERROR_MSG));
                return false;
            }
        }
        return (0, entityClientLib_1.validateAndSetSuframaRegistration)({
            currentRecord: context.currentRecord,
            suframaRegFieldId: vendor_1.VendorFields.SuframaRegistration,
            titleScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_TITLE,
            messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG,
            isSave: true
        });
    };
    exports.saveRecord = saveRecord;
});
