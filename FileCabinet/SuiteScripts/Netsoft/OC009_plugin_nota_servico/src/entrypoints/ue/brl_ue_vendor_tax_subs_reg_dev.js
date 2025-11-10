/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../translator/translator", "../../entity/vendorTaxSubstituteEntity", "../../types/vendorTaxSubstitute"], function (require, exports, translationKeys_1, translator_1, vendorTaxSubstituteEntity_1, vendorTaxSubstitute_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkForChangeState = exports.checkForDuplicateStates = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE) {
            (0, exports.checkForDuplicateStates)(context);
        }
        if (context.type === context.UserEventType.EDIT) {
            (0, exports.checkForChangeState)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var checkForDuplicateStates = function (context) {
        var vendorId = context.newRecord.getValue({
            fieldId: vendorTaxSubstitute_1.VendorTaxSubstituteFields.Vendor
        });
        var stateId = context.newRecord.getValue({
            fieldId: vendorTaxSubstitute_1.VendorTaxSubstituteFields.State
        });
        var vendorTaxSubstitute = (0, vendorTaxSubstituteEntity_1.getVendorTaxSubstitute)(vendorId, stateId);
        if (vendorTaxSubstitute) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.ALREADY_HAS_TAX_SUBS_ASSOCIATED_STATE_ERROR_MSG, [vendorTaxSubstitute.vendorName, vendorTaxSubstitute.stateName]);
        }
    };
    exports.checkForDuplicateStates = checkForDuplicateStates;
    var checkForChangeState = function (context) {
        var newStateId = context.newRecord.getValue({
            fieldId: vendorTaxSubstitute_1.VendorTaxSubstituteFields.State
        });
        var oldStateId = context.oldRecord.getValue({
            fieldId: vendorTaxSubstitute_1.VendorTaxSubstituteFields.State
        });
        if (newStateId !== oldStateId) {
            (0, exports.checkForDuplicateStates)(context);
        }
    };
    exports.checkForChangeState = checkForChangeState;
});
