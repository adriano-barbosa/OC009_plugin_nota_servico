/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/translationKeys", "../../lib/entityFormLib", "../../lib/formUtilsLib", "../../runtime/runtime", "../../types/contact"], function (require, exports, runtime_1, translationKeys_1, entityFormLib_1, formUtilsLib_1, runtime_2, contact_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
                newRecord: context.newRecord,
                federalTaxRegFieldId: contact_1.ContactFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_CONTACT_FEDERAL_TAX_REGISTRATION_ERROR
            });
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var fieldIds = [contact_1.ContactFields.FederalTaxRegistration, contact_1.ContactFields.AccountingLicense];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, contact_1.ContactFields.Subsidiary, fieldIds, true);
        }
    }
    exports.beforeLoad = beforeLoad;
});
