/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../lib/federalTaxRegClientUtilsLib", "../../types/contact"], function (require, exports, translationKeys_1, federalTaxRegClientUtilsLib_1, contact_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === contact_1.ContactFields.FederalTaxRegistration) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: contact_1.ContactFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_CUSTOMER_FEDERAL_TAX_REGISTRATION_ERROR
            });
        }
    }
    exports.fieldChanged = fieldChanged;
});
