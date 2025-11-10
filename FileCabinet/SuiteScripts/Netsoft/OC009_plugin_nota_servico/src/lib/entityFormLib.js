/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../translator/translator", "./federalTaxRegFormattingLib", "./federalTaxRegValidationLib", "./stringFormatterLib", "./suframaRegistrationFormattingLib", "./suframaRegistrationValidationLib"], function (require, exports, translator_1, federalTaxRegFormattingLib_1, federalTaxRegValidationLib_1, stringFormatterLib_1, suframaRegistrationFormattingLib_1, suframaRegistrationValidationLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAndSetFederalTaxRegistrationForCNPJ = exports.validateAndSetSuframaRegistration = exports.validateAndSetFederalTaxRegistration = void 0;
    /**
     * Validates and sets the formatted value for the Federal Tax Registration field
     *
     * @param {Object} ValidateAndSetFederalTaxRegistrationContext
     * @param {string} newRecord The new record to be manipulated
     * @param {string} federalTaxRegFieldId The federal tax registration field's ID
     * @param {string} isPersonFieldId The type field's ID
     * @param {string} messageScriptId The ID of the translation string for the banner message
     */
    var validateAndSetFederalTaxRegistration = function (_a) {
        var newRecord = _a.newRecord, federalTaxRegFieldId = _a.federalTaxRegFieldId, isPersonFieldId = _a.isPersonFieldId, messageScriptId = _a.messageScriptId;
        var fieldContent = newRecord.getValue(federalTaxRegFieldId);
        if (fieldContent && fieldContent.length > 0) {
            var isPerson = false;
            if (isPersonFieldId) {
                isPerson = newRecord.getValue(isPersonFieldId) === "T";
            }
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, federalTaxRegValidationLib_1.isFederalTaxRegistrationValid)(cleanValue, isPerson)) {
                throw (0, translator_1.translate)(messageScriptId);
            }
            newRecord.setValue({
                fieldId: federalTaxRegFieldId,
                ignoreFieldChange: true,
                value: (0, federalTaxRegFormattingLib_1.getFormattedFederalRegistration)(cleanValue, isPerson)
            });
        }
    };
    exports.validateAndSetFederalTaxRegistration = validateAndSetFederalTaxRegistration;
    /**
     * Validates and sets the formatted value for the SUFRAMA Registration field
     *
     * @param {Object} ValidateAndSetSuframaRegistrationContext
     * @param {string} newRecord The new record to be manipulated
     * @param {string} suframaRegFieldId The field's ID
     * @param {string} messageScriptId The ID of the translation string for the error message
     */
    var validateAndSetSuframaRegistration = function (_a) {
        var newRecord = _a.newRecord, suframaRegFieldId = _a.suframaRegFieldId, messageScriptId = _a.messageScriptId;
        var fieldContent = newRecord.getValue(suframaRegFieldId);
        if (fieldContent && fieldContent.length > 0) {
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, suframaRegistrationValidationLib_1.isSuframaRegistrationValid)(cleanValue)) {
                throw (0, translator_1.translate)(messageScriptId);
            }
            newRecord.setValue({
                fieldId: suframaRegFieldId,
                ignoreFieldChange: true,
                value: (0, suframaRegistrationFormattingLib_1.getFormattedSuframaRegistration)(cleanValue)
            });
        }
    };
    exports.validateAndSetSuframaRegistration = validateAndSetSuframaRegistration;
    var validateAndSetFederalTaxRegistrationForCNPJ = function (_a) {
        var newRecord = _a.newRecord, federalTaxRegFieldId = _a.federalTaxRegFieldId, messageScriptId = _a.messageScriptId;
        var fieldContent = newRecord.getValue(federalTaxRegFieldId);
        if (fieldContent && fieldContent.length > 0) {
            var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
            if (!(0, federalTaxRegValidationLib_1.isCNPJValid)(cleanValue)) {
                throw (0, translator_1.translate)(messageScriptId);
            }
            newRecord.setValue({
                fieldId: federalTaxRegFieldId,
                ignoreFieldChange: true,
                value: (0, federalTaxRegFormattingLib_1.getFormattedFederalRegistration)(cleanValue, false)
            });
        }
    };
    exports.validateAndSetFederalTaxRegistrationForCNPJ = validateAndSetFederalTaxRegistrationForCNPJ;
});
