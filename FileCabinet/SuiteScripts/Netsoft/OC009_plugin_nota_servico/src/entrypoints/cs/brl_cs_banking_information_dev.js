/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "N/ui/message", "N/ui/message", "../../entity/bankEntity", "../../translator/translator", "../../const/translationKeys", "../../lib/transactionClientLib", "../../lib/transactionLib", "../../lib/fieldUtilsLib", "../../entity/accountEntity", "./BannerHandler", "../../entity/bankGlSubaccountEntity", "../../types/bankingInformation", "../../types/pixPreferences"], function (require, exports, tslib_1, message, message_1, bankEntity_1, translator_1, translationKeys_1, transactionClientLib_1, transactionLib_1, fieldUtilsLib_1, accountEntity_1, BannerHandler_1, bankGlSubaccountEntity_1, bankingInformation_1, pixPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isPixKeyRegistered = exports.validateLine = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    function pageInit(context) {
        var currentSubsidiary = context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
        var currentAccount = context.currentRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankGLAccount);
        var newSubsidiaryAccountJsonValue = JSON.stringify({ subsidiary: currentSubsidiary, account: currentAccount });
        context.currentRecord.setValue(bankingInformation_1.BankingInformationFields.PreviousSubsidiaryAndAccountValues, newSubsidiaryAccountJsonValue);
        var isCnab240FieldEnabled = context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab240);
        var isCnab400FieldEnabled = context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab400);
        var isCnab750FieldEnabled = context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750);
        var bank = (0, bankEntity_1.getBankById)(context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.Bank));
        var cnab400MandatoryFields = bankingInformation_1.CNAB_400_MANDATORY_FIELDS;
        if (bank && bank.ispbCode === bankEntity_1.BANCO_DO_BRASIL_ISPB_CODE) {
            cnab400MandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], cnab400MandatoryFields, true), [bankingInformation_1.BankingInformationFields.BillingPortfolioVariation], false);
        }
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(context.currentRecord, bankingInformation_1.CNAB_240_FIELDS, !isCnab240FieldEnabled);
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(context.currentRecord, bankingInformation_1.CNAB_400_FIELDS, !isCnab400FieldEnabled);
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(context.currentRecord, bankingInformation_1.CNAB_750_FIELDS, !isCnab750FieldEnabled);
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(context.currentRecord, bankingInformation_1.CNAB_240_MANDATORY_FIELDS, isCnab240FieldEnabled);
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(context.currentRecord, cnab400MandatoryFields, isCnab400FieldEnabled);
        if (!context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750) && isCnab750Loaded(context.currentRecord)) {
            context.currentRecord.getSublist({ sublistId: bankingInformation_1.PixPreferencesSublistId }).isDisplay = false;
        }
        if (!isCnab750Loaded(context.currentRecord)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_CNAB_750_POPUP_WARN_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_CNAB_750_POPUP_WARN_MSG),
                type: message_1.Type.WARNING
            });
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (context.fieldId === bankingInformation_1.BankingInformationFields.EnableCnab240) {
            cnab240FieldChanged(context.currentRecord);
        }
        if (context.fieldId === bankingInformation_1.BankingInformationFields.EnableCnab400) {
            cnab400FieldChanged(context.currentRecord);
        }
        if (context.fieldId === bankingInformation_1.BankingInformationFields.Bank) {
            bankFieldChanged(context.currentRecord);
        }
        if (context.fieldId === bankingInformation_1.BankingInformationFields.EnableCnab750) {
            cnab750FieldChanged(context.currentRecord);
        }
        if (context.fieldId === bankingInformation_1.BankingInformationFields.Subsidiary) {
            subsidiaryFieldChanged(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var mandatoryFields = [];
        if (context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab400)) {
            mandatoryFields = bankingInformation_1.CNAB_400_MANDATORY_FIELDS;
            var bank = (0, bankEntity_1.getBankById)(context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.Bank));
            if (bank && bank.ispbCode === bankEntity_1.BANCO_DO_BRASIL_ISPB_CODE) {
                mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], mandatoryFields, true), [bankingInformation_1.BankingInformationFields.BillingPortfolioVariation], false);
            }
        }
        if (context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab240)) {
            mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], mandatoryFields, true), bankingInformation_1.CNAB_240_MANDATORY_FIELDS, true);
        }
        if (mandatoryFields.length > 0) {
            mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], bankingInformation_1.BANKING_INFORMATION_MANDATORY_FIELDS, true), mandatoryFields, true);
            var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.currentRecord, mandatoryFields);
            if (fieldsWithoutValue.length > 0) {
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]));
                return false;
            }
        }
        if (context.currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750) && !isPixKeyRegistered(context.currentRecord)) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.PIX_KEY_REQUIRED_FOR_CNAB_750));
            return false;
        }
        if (!validateBankSlipInstructionsLineBreaks(context.currentRecord)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_MAX_LINE_BREAKS_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_MAX_LINE_BREAKS_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
            return false;
        }
        return handleSubsidiaryAndAccount(context.currentRecord);
    }
    exports.saveRecord = saveRecord;
    var validateLine = function (context) {
        if (context.sublistId === bankingInformation_1.PixPreferencesSublistId) {
            var name_1 = context.currentRecord.getCurrentSublistValue({
                sublistId: bankingInformation_1.PixPreferencesSublistId,
                fieldId: pixPreferences_1.PixPreferencesFields.Name
            });
            if (!name_1) {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: bankingInformation_1.PixPreferencesSublistId,
                    fieldId: pixPreferences_1.PixPreferencesFields.Name,
                    value: context.currentRecord.getCurrentSublistText({
                        sublistId: bankingInformation_1.PixPreferencesSublistId,
                        fieldId: pixPreferences_1.PixPreferencesFields.PixKey
                    })
                });
            }
        }
        return true;
    };
    exports.validateLine = validateLine;
    function isPixKeyRegistered(currentRecord) {
        return currentRecord.getCurrentSublistIndex({ sublistId: bankingInformation_1.PixPreferencesSublistId }) > 0;
    }
    exports.isPixKeyRegistered = isPixKeyRegistered;
    function cnab240FieldChanged(currentRecord) {
        var isCnab240FieldEnabled = currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab240);
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(currentRecord, bankingInformation_1.CNAB_240_FIELDS, !isCnab240FieldEnabled);
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(currentRecord, bankingInformation_1.CNAB_240_MANDATORY_FIELDS, isCnab240FieldEnabled);
    }
    function cnab400FieldChanged(currentRecord) {
        var isCnab400FieldEnabled = currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab400);
        var bank = (0, bankEntity_1.getBankById)(currentRecord.getValue(bankingInformation_1.BankingInformationFields.Bank));
        var cnab400MandatoryFields = bankingInformation_1.CNAB_400_MANDATORY_FIELDS;
        if (bank && bank.ispbCode === bankEntity_1.BANCO_DO_BRASIL_ISPB_CODE) {
            cnab400MandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], bankingInformation_1.CNAB_400_MANDATORY_FIELDS, true), [bankingInformation_1.BankingInformationFields.BillingPortfolioVariation], false);
        }
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(currentRecord, bankingInformation_1.CNAB_400_FIELDS, !isCnab400FieldEnabled);
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(currentRecord, cnab400MandatoryFields, isCnab400FieldEnabled);
    }
    function cnab750FieldChanged(currentRecord) {
        var isCnab750FieldEnabled = currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750);
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(currentRecord, bankingInformation_1.CNAB_750_FIELDS, !isCnab750FieldEnabled);
        currentRecord.getSublist({ sublistId: bankingInformation_1.PixPreferencesSublistId }).isDisplay = currentRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750);
    }
    function bankFieldChanged(currentRecord) {
        var bank = (0, bankEntity_1.getBankById)(currentRecord.getValue(bankingInformation_1.BankingInformationFields.Bank));
        (0, transactionClientLib_1.updateFieldsMandatoryProperty)(currentRecord, [bankingInformation_1.BankingInformationFields.BillingPortfolioVariation], bank && bank.ispbCode === bankEntity_1.BANCO_DO_BRASIL_ISPB_CODE);
    }
    function validateBankSlipInstructionsLineBreaks(currentRecord) {
        var bankSlipInstructions = currentRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankSlipInstructions) || "";
        return bankSlipInstructions.split(/\r\n|\r|\n/).length <= bankingInformation_1.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LINE_BREAKS;
    }
    function subsidiaryFieldChanged(currentRecord) {
        var subsidiaryId = currentRecord.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
        var selectedItem = currentRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankGLAccount);
        var bankGLAccountField = currentRecord.getField({ fieldId: bankingInformation_1.BankingInformationCustPageFields.BankGLAccount });
        (0, fieldUtilsLib_1.clearList)(bankGLAccountField);
        var bankGLAccountOptions = (0, accountEntity_1.getSubsidiaryBankAccounts)(subsidiaryId);
        if (bankGLAccountOptions && bankGLAccountOptions.length > 0) {
            (0, fieldUtilsLib_1.populateFieldListOptionsFromArray)({
                field: bankGLAccountField,
                array: bankGLAccountOptions,
                selectedItem: selectedItem,
                textProperty: "name",
                valueProperty: "id"
            });
        }
    }
    function isCnab750Loaded(currentRecord) {
        return !!currentRecord.getSublist({ sublistId: bankingInformation_1.PixPreferencesSublistId });
    }
    function handleSubsidiaryAndAccount(clientRecord) {
        var previousAccountAndSubsidiary = clientRecord.getValue(bankingInformation_1.BankingInformationFields.PreviousSubsidiaryAndAccountValues);
        var existingBankGlIds = (0, bankGlSubaccountEntity_1.getBankGlIdsByBankingInformation)(clientRecord.id);
        if (previousAccountAndSubsidiary && existingBankGlIds.length > 0) {
            var parsedSubsidiaryAndAccount = JSON.parse(previousAccountAndSubsidiary);
            var currentSubsidiary = clientRecord.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
            var currentAccount = clientRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankGLAccount);
            if (parsedSubsidiaryAndAccount.subsidiary != currentSubsidiary || parsedSubsidiaryAndAccount.account != currentAccount) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_EXISTING_SUBACCOUNTS_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_EXISTING_SUBACCOUNTS_MSG),
                    type: message.Type.ERROR
                });
                return false;
            }
        }
        return true;
    }
});
