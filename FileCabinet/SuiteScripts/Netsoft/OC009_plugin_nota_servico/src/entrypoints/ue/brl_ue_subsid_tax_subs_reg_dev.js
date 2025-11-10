/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../types/subsidiaryTaxSubstituteRegistration", "../../entity/subsidiaryTaxSubstituteRegistrationEntity", "../../translator/translator"], function (require, exports, translationKeys_1, subsidiaryTaxSubstituteRegistration_1, subsidiaryTaxSubstituteRegistrationEntity_1, translator_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkForChangeState = exports.checkForDuplicateStates = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            (0, exports.checkForDuplicateStates)(context);
        }
        if (context.type === context.UserEventType.EDIT) {
            (0, exports.checkForChangeState)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var checkForDuplicateStates = function (context) {
        var subsidiaryId = context.newRecord.getValue({
            fieldId: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary
        });
        var stateId = context.newRecord.getValue({
            fieldId: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State
        });
        var subsidiaryTaxSubstitute = (0, subsidiaryTaxSubstituteRegistrationEntity_1.getSubsidiaryTaxSubstitute)(subsidiaryId, stateId);
        if (subsidiaryTaxSubstitute) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBS_TAX_SUBSTITUTE_REG_DUPLICATE_ERROR_MSG, [
                subsidiaryTaxSubstitute.subsidiaryName,
                subsidiaryTaxSubstitute.stateName
            ]);
        }
    };
    exports.checkForDuplicateStates = checkForDuplicateStates;
    var checkForChangeState = function (context) {
        var newStateId = context.newRecord.getValue({
            fieldId: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State
        });
        var oldStateId = context.oldRecord.getValue({
            fieldId: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State
        });
        if (newStateId !== oldStateId) {
            (0, exports.checkForDuplicateStates)(context);
        }
    };
    exports.checkForChangeState = checkForChangeState;
});
