/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../lib/external/tslib", "N/ui/serverWidget", "N/runtime", "../../entity/bankEntity", "../../lib/transactionLib", "../../translator/translator", "../../const/translationKeys", "../../runtime/runtime", "../../entity/pixPreferencesEntity", "../../lib/formUtilsLib", "../../entity/accountEntity", "../../lib/arrayLib", "../../entity/bankGlSubaccountEntity", "../../types/bankingInformation", "../../types/pixPreferences"], function (require, exports, tslib_1, serverWidget_1, runtime_1, bankEntity_1, transactionLib_1, translator_1, translationKeys_1, runtime_2, pixPreferencesEntity_1, formUtilsLib_1, accountEntity_1, arrayLib_1, bankGlSubaccountEntity_1, bankingInformation_1, pixPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateBankGLAccount = exports.setBankGLAccountField = exports.getBankGLAccountsOptions = exports.replaceBankGLAccountField = exports.validateCnabMandatoryFields = exports.validateBankSlipInstructions = exports.setBankSlipInstructionsField = exports.replaceBankSlipInstructionsField = exports.checkForDuplicatePixKeys = exports.validatePixKeys = exports.isPixKeyRegistered = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE && context.type !== context.UserEventType.VIEW) {
            (0, exports.replaceBankSlipInstructionsField)(context.form, context.newRecord);
            (0, exports.replaceBankGLAccountField)(context.form, context.newRecord);
            hideFields(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type !== context.UserEventType.DELETE) {
            (0, exports.validatePixKeys)(context.newRecord);
            (0, exports.validateCnabMandatoryFields)(context.newRecord);
            if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
                (0, exports.setBankSlipInstructionsField)(context.newRecord);
                (0, exports.setBankGLAccountField)(context.newRecord);
            }
            (0, exports.validateBankSlipInstructions)(context.newRecord);
            (0, exports.validateBankGLAccount)(context.newRecord);
            if (context.newRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab750) &&
                runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE &&
                !isPixKeyRegistered(context.newRecord)) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.PIX_KEY_REQUIRED_FOR_CNAB_750);
            }
            handleSubsidiaryAccount(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function isPixKeyRegistered(currentRecord) {
        return currentRecord.getLineCount(bankingInformation_1.PixPreferencesSublistId) > 0;
    }
    exports.isPixKeyRegistered = isPixKeyRegistered;
    var validatePixKeys = function (newRecord) {
        var pixKeyQty = newRecord.getLineCount({ sublistId: bankingInformation_1.PixPreferencesSublistId });
        if (pixKeyQty > 20) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.PIX_KEY_QUANTITY_ERROR);
        }
        if (pixKeyQty > 0) {
            var pixKeyArray = [];
            var _loop_1 = function (i) {
                var pixKey = newRecord.getSublistValue({
                    sublistId: bankingInformation_1.PixPreferencesSublistId,
                    fieldId: pixPreferences_1.PixPreferencesFields.PixKey,
                    line: i
                });
                if (pixKeyArray.some(function (register) {
                    return register === pixKey;
                })) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DUPLICATE_PIX_KEY_CURRENT_BANKING_INFO_ERROR, [pixKey.toString()]);
                }
                pixKeyArray.push(pixKey);
            };
            for (var i = 0; i < pixKeyQty; i++) {
                _loop_1(i);
            }
            (0, exports.checkForDuplicatePixKeys)(newRecord.id, pixKeyArray);
        }
    };
    exports.validatePixKeys = validatePixKeys;
    var checkForDuplicatePixKeys = function (recordId, pixKeys) {
        var existingBankingInformation = (0, pixPreferencesEntity_1.getPixPreferencesByPixKeys)(pixKeys);
        if (existingBankingInformation) {
            for (var _i = 0, existingBankingInformation_1 = existingBankingInformation; _i < existingBankingInformation_1.length; _i++) {
                var bankingInfo = existingBankingInformation_1[_i];
                if (bankingInfo.bankingInformation != recordId) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DUPLICATE_PIX_KEY_DIFF_BANKING_INFO_ERROR, [existingBankingInformation[0].pixKey]);
                }
            }
        }
    };
    exports.checkForDuplicatePixKeys = checkForDuplicatePixKeys;
    var replaceBankSlipInstructionsField = function (form, record) {
        var replaceContext = {
            fieldId: bankingInformation_1.BankingInformationFields.BankSlipInstructions,
            custPageId: bankingInformation_1.BankingInformationCustPageFields.BankSlipInstructions,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_HELP),
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_LABEL),
            fieldType: serverWidget_1.FieldType.TEXTAREA,
            isMandatory: false,
            maxLength: bankingInformation_1.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LENGTH
        };
        (0, formUtilsLib_1.replaceByCustpage)(form, record, replaceContext);
    };
    exports.replaceBankSlipInstructionsField = replaceBankSlipInstructionsField;
    var setBankSlipInstructionsField = function (newRecord) {
        var bankSlipInstructionsValue = newRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankSlipInstructions);
        newRecord.setValue({ fieldId: bankingInformation_1.BankingInformationFields.BankSlipInstructions, value: bankSlipInstructionsValue !== null && bankSlipInstructionsValue !== void 0 ? bankSlipInstructionsValue : "" });
    };
    exports.setBankSlipInstructionsField = setBankSlipInstructionsField;
    var validateBankSlipInstructions = function (newRecord) {
        var bankSlipInstructionsValue = newRecord.getValue(bankingInformation_1.BankingInformationFields.BankSlipInstructions) || "";
        if (bankSlipInstructionsValue.length > bankingInformation_1.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LENGTH) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_MAX_LENGTH_ERROR_MSG);
        }
        if (bankSlipInstructionsValue.split(/\r\n|\r|\n/).length > bankingInformation_1.BANK_SLIP_INSTRUCTIONS_CUSTPAGE_MAX_LINE_BREAKS) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_SLIP_INSTR_MAX_LINE_BREAKS_ERROR_MSG);
        }
    };
    exports.validateBankSlipInstructions = validateBankSlipInstructions;
    var validateCnabMandatoryFields = function (newRecord) {
        var mandatoryFields = [];
        if (newRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab400)) {
            mandatoryFields = bankingInformation_1.CNAB_400_MANDATORY_FIELDS;
            var bank = (0, bankEntity_1.getBankById)(newRecord.getValue(bankingInformation_1.BankingInformationFields.Bank));
            if (bank && bank.ispbCode === bankEntity_1.BANCO_DO_BRASIL_ISPB_CODE) {
                mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], mandatoryFields, true), [bankingInformation_1.BankingInformationFields.BillingPortfolioVariation], false);
            }
        }
        if (newRecord.getValue(bankingInformation_1.BankingInformationFields.EnableCnab240)) {
            mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], mandatoryFields, true), bankingInformation_1.CNAB_240_MANDATORY_FIELDS, true);
        }
        if (mandatoryFields.length > 0) {
            mandatoryFields = tslib_1.__spreadArray(tslib_1.__spreadArray([], bankingInformation_1.BANKING_INFORMATION_MANDATORY_FIELDS, true), mandatoryFields, true);
            var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(newRecord, mandatoryFields);
            if (fieldsWithoutValue.length > 0) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]);
            }
        }
    };
    exports.validateCnabMandatoryFields = validateCnabMandatoryFields;
    var replaceBankGLAccountField = function (form, record) {
        var subsidiaryId = record.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
        var replaceBankGLAccountContext = {
            fieldId: bankingInformation_1.BankingInformationFields.BankGLAccount,
            custPageId: bankingInformation_1.BankingInformationCustPageFields.BankGLAccount,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GL_BANK_ACCOUNT_HELP),
            fieldType: serverWidget_1.FieldType.SELECT,
            isMandatory: false,
            replaceOptions: (0, exports.getBankGLAccountsOptions)(subsidiaryId),
            addBlankOption: true
        };
        (0, formUtilsLib_1.replaceByCustpage)(form, record, replaceBankGLAccountContext);
    };
    exports.replaceBankGLAccountField = replaceBankGLAccountField;
    var getBankGLAccountsOptions = function (subsidiaryId) {
        var bankAccounts = (0, accountEntity_1.getSubsidiaryBankAccounts)(subsidiaryId);
        return bankAccounts === null || bankAccounts === void 0 ? void 0 : bankAccounts.map(function (option) { return ({ text: option.name, value: option.id }); });
    };
    exports.getBankGLAccountsOptions = getBankGLAccountsOptions;
    var setBankGLAccountField = function (newRecord) {
        var bankGLAccountValue = newRecord.getValue(bankingInformation_1.BankingInformationCustPageFields.BankGLAccount);
        newRecord.setValue({ fieldId: bankingInformation_1.BankingInformationFields.BankGLAccount, value: bankGLAccountValue });
    };
    exports.setBankGLAccountField = setBankGLAccountField;
    var validateBankGLAccount = function (newRecord) {
        var bankGLAccountId = newRecord.getValue(bankingInformation_1.BankingInformationFields.BankGLAccount);
        if (bankGLAccountId) {
            var subsidiaryId = newRecord.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
            var bankAccounts = (0, accountEntity_1.getSubsidiaryBankAccounts)(subsidiaryId);
            if ((0, arrayLib_1.findObjectByKey)(bankAccounts, "id", Number(bankGLAccountId)) == null) {
                var bankingInfoName = newRecord.getValue(bankingInformation_1.BankingInformationFields.Name) || "";
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKING_INFO_BANK_GL_ACCOUNT_INVALID_ERROR_MSG, [bankingInfoName]);
            }
        }
    };
    exports.validateBankGLAccount = validateBankGLAccount;
    var hideFields = function (context) {
        if (!context.newRecord.getSublist({ sublistId: bankingInformation_1.PixPreferencesSublistId })) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [bankingInformation_1.BankingInformationFields.EnableCnab750]);
        }
    };
    var handleSubsidiaryAccount = function (newRecord) {
        //TODO: Remove this field and use global variable in User Event and Client Script
        var previousAccountAndSubsidiary = newRecord.getValue(bankingInformation_1.BankingInformationFields.PreviousSubsidiaryAndAccountValues);
        var bankingInformationId = newRecord.getValue(bankingInformation_1.BankingInformationFields.Id);
        var existingBankGlIds = (0, bankGlSubaccountEntity_1.getBankGlIdsByBankingInformation)(bankingInformationId);
        var currentSubsidiary = newRecord.getValue(bankingInformation_1.BankingInformationFields.Subsidiary);
        var currentAccount = newRecord.getValue(bankingInformation_1.BankingInformationFields.BankGLAccount);
        if (previousAccountAndSubsidiary && existingBankGlIds.length > 0) {
            var parsedSubsidiaryAndAccount = JSON.parse(previousAccountAndSubsidiary);
            if (parsedSubsidiaryAndAccount.subsidiary != currentSubsidiary || parsedSubsidiaryAndAccount.account != currentAccount) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_EXISTING_SUBACCOUNTS_MSG);
            }
        }
    };
});
