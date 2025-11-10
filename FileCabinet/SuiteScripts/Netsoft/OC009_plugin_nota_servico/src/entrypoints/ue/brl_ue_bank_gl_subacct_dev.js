/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../entity/bankingInformationEntity", "../../error/customError", "../../translator/translator", "../../const/translationKeys", "../../entity/accountEntity", "../../entity/subsidiaryEntity", "../../types/bankGlSubaccount"], function (require, exports, bankingInformationEntity_1, customError_1, translator_1, translationKeys_1, accountEntity_1, subsidiaryEntity_1, bankGlSubaccount_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.DELETE)
            return;
        var bankInfoId = context.newRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo);
        var subaccountId = context.newRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.Subaccount);
        var subsidiaryId = context.newRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary);
        var subaccountValidationInformation = (0, bankingInformationEntity_1.getBankGlSubaccountValidation)(bankInfoId, subsidiaryId, subaccountId);
        if (!subaccountValidationInformation)
            return;
        if (!subaccountValidationInformation.isCombinationUnique) {
            throw new customError_1.CustomError((0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_DUPLICATE_ACCOUNT_MAPPING_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_DUPLICATE_ACCOUNT_MAPPING_MSG));
        }
        if (subaccountValidationInformation.bankingInformationSubsidiaryId == subsidiaryId) {
            throw new customError_1.CustomError((0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBSIDIARY_SAME_AS_BANKING_INFO_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBSIDIARY_SAME_AS_BANKING_INFO_MSG, [subaccountValidationInformation.bankingInformationName]));
        }
        if (!subaccountValidationInformation.isSubaccountChildOfBankingAccount) {
            var subaccountName = (0, accountEntity_1.getAccountNameById)(subaccountId);
            throw new customError_1.CustomError((0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_SUBACCOUNT_OF_BANKING_INFO_TITLE, [
                subaccountName,
                subaccountValidationInformation.bankingInformationAccountName
            ]), (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_SUBACCOUNT_OF_BANKING_INFO_MSG, [subaccountValidationInformation.bankingInformationName]));
        }
        if (!subaccountValidationInformation.isSubaccountOfSubsidiary) {
            var subsidiaryName = (0, subsidiaryEntity_1.getSubsidiaryName)(subsidiaryId.toString());
            var subaccountName = (0, accountEntity_1.getAccountNameById)(subaccountId);
            throw new customError_1.CustomError((0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_ASSOCIATED_WITH_SUBSIDIARY_TITLE, [subaccountName, subsidiaryName]), (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_ASSOCIATED_WITH_SUBSIDIARY_MSG, [subsidiaryName]));
        }
    }
    exports.beforeSubmit = beforeSubmit;
});
