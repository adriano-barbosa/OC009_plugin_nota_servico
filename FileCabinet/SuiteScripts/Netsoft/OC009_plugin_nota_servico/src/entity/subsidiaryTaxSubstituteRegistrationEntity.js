/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../dao/subsidiaryTaxSubstituteRegistrationDAO", "../translator/translator", "../types/subsidiaryTaxSubstituteRegistration", "./brazilStateEntity", "./subsidiaryEntity"], function (require, exports, translationKeys_1, subsidiaryTaxSubstituteRegistrationDAO_1, translator_1, subsidiaryTaxSubstituteRegistration_1, brazilStateEntity_1, subsidiaryEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSubsidiaryTaxSubstitute = exports.saveSubsidiaryTaxSubstituteRegistration = exports.removeTaxRegistration = exports.modifyTaxRegistration = exports.createTaxRegistration = exports.getSubsidiaryTaxSubstituteRegistrations = void 0;
    function getSubsidiaryTaxSubstituteRegistrations(subsidiaryId) {
        return (0, subsidiaryTaxSubstituteRegistrationDAO_1.querySubsidiaryTaxSubstituteRegistrations)(subsidiaryId);
    }
    exports.getSubsidiaryTaxSubstituteRegistrations = getSubsidiaryTaxSubstituteRegistrations;
    var createTaxRegistration = function (taxRegistration) {
        var fields = [
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, value: taxRegistration.subsidiaryId },
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, value: taxRegistration.stateId },
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration, value: taxRegistration.taxRegistration }
        ];
        return (0, subsidiaryTaxSubstituteRegistrationDAO_1.createSubsidiaryTaxSubstituteRegistration)(fields, true);
    };
    exports.createTaxRegistration = createTaxRegistration;
    var modifyTaxRegistration = function (id, taxRegistration) {
        var fields = [
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, value: taxRegistration.subsidiaryId },
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, value: taxRegistration.stateId },
            { id: subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration, value: taxRegistration.taxRegistration }
        ];
        return (0, subsidiaryTaxSubstituteRegistrationDAO_1.editSubsidiaryTaxSubstituteRegistration)(id, fields);
    };
    exports.modifyTaxRegistration = modifyTaxRegistration;
    var removeTaxRegistration = function (id) {
        return (0, subsidiaryTaxSubstituteRegistrationDAO_1.deleteSubsidiaryTaxSubstituteRegistration)(id);
    };
    exports.removeTaxRegistration = removeTaxRegistration;
    function saveSubsidiaryTaxSubstituteRegistration(subsidiaryId, currentTaxRegistrations) {
        var currentTaxRegistrationsMap = {};
        if (currentTaxRegistrations && currentTaxRegistrations.length > 0) {
            currentTaxRegistrations.forEach(function (currentTaxReg) {
                if (currentTaxRegistrationsMap[currentTaxReg.stateId]) {
                    var subsidiaryName = (0, subsidiaryEntity_1.getSubsidiaryName)(subsidiaryId);
                    var stateName = (0, brazilStateEntity_1.getStateName)(currentTaxReg.stateId);
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBS_TAX_SUBSTITUTE_REG_DUPLICATE_ERROR_MSG, [subsidiaryName, stateName]);
                }
                currentTaxRegistrationsMap[currentTaxReg.stateId] = {
                    id: "0",
                    subsidiaryId: subsidiaryId,
                    stateId: currentTaxReg.stateId,
                    taxRegistration: currentTaxReg.taxRegistration
                };
            });
        }
        var existingTaxRegistrationsMap = {};
        var existingTaxRegistrations = (0, subsidiaryTaxSubstituteRegistrationDAO_1.querySubsidiaryTaxSubstituteRegistrations)(subsidiaryId);
        if (existingTaxRegistrations) {
            existingTaxRegistrations.forEach(function (taxReg) {
                existingTaxRegistrationsMap[taxReg.stateId] = taxReg;
                if (currentTaxRegistrationsMap[taxReg.stateId] == null) {
                    (0, exports.removeTaxRegistration)(taxReg.id);
                }
            });
        }
        Object.keys(currentTaxRegistrationsMap).forEach(function (state) {
            var existingTaxReg = existingTaxRegistrationsMap[state];
            var currentTaxReg = currentTaxRegistrationsMap[state];
            if (existingTaxReg) {
                if (existingTaxReg.taxRegistration !== currentTaxReg.taxRegistration) {
                    (0, exports.modifyTaxRegistration)(existingTaxReg.id, currentTaxReg);
                }
            }
            else {
                (0, exports.createTaxRegistration)(currentTaxReg);
            }
        });
    }
    exports.saveSubsidiaryTaxSubstituteRegistration = saveSubsidiaryTaxSubstituteRegistration;
    var getSubsidiaryTaxSubstitute = function (subsidiaryId, stateId) {
        return (0, subsidiaryTaxSubstituteRegistrationDAO_1.querySubsidiaryTaxSubstituteBySubsidiaryAndState)(subsidiaryId, stateId);
    };
    exports.getSubsidiaryTaxSubstitute = getSubsidiaryTaxSubstitute;
});
