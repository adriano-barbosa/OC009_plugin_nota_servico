/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/translationKeys", "../../lib/entityFormLib", "../../lib/formUtilsLib", "../../runtime/runtime", "../../lib/transactionUserEventLib", "../../types/customer"], function (require, exports, runtime_1, translationKeys_1, entityFormLib_1, formUtilsLib_1, runtime_2, transactionUserEventLib_1, customer_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
                newRecord: context.newRecord,
                federalTaxRegFieldId: customer_1.CustomerFields.FederalTaxRegistration,
                isPersonFieldId: customer_1.CustomerFields.Type,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_CUSTOMER_FEDERAL_TAX_REGISTRATION_ERROR
            });
            (0, entityFormLib_1.validateAndSetSuframaRegistration)({
                newRecord: context.newRecord,
                suframaRegFieldId: customer_1.CustomerFields.SuframaRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG
            });
            (0, transactionUserEventLib_1.setCityStateFieldValueWhenCSVImport)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var fieldIds = [
                customer_1.CustomerFields.DefaultPaymentMethod,
                customer_1.CustomerFields.FederalTaxRegistration,
                customer_1.CustomerFields.StateTaxRegistration,
                customer_1.CustomerFields.MunicipalTaxRegistration,
                customer_1.CustomerFields.InternationalTaxRegistration,
                customer_1.CustomerFields.SuframaRegistration
            ];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, customer_1.CustomerFields.Subsidiary, fieldIds, true);
        }
    }
    exports.beforeLoad = beforeLoad;
});
