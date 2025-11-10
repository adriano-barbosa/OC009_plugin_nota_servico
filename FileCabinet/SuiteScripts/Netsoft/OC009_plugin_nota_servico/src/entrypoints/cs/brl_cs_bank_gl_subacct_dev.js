/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/bankingInformationEntity", "./BannerHandler", "N/ui/message", "../../translator/translator", "../../const/translationKeys", "../../entity/subsidiaryEntity", "../../entity/accountEntity", "../../lib/transactionLib", "../../types/bankGlSubaccount"], function (require, exports, bankingInformationEntity_1, BannerHandler_1, message_1, translator_1, translationKeys_1, subsidiaryEntity_1, accountEntity_1, transactionLib_1, bankGlSubaccount_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = void 0;
    function saveRecord(context) {
        if (!validateMandatoryFields(context))
            return false;
        var bankInfoId = context.currentRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo);
        var subaccountId = context.currentRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.Subaccount);
        var subsidiaryId = context.currentRecord.getValue(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary);
        var subaccountValidationInformation = (0, bankingInformationEntity_1.getBankGlSubaccountValidation)(bankInfoId, subsidiaryId, subaccountId);
        if (!subaccountValidationInformation)
            return false;
        if (!subaccountValidationInformation.isCombinationUnique) {
            showDuplicateAccountMappingErrorBanner();
            return false;
        }
        if (subaccountValidationInformation.bankingInformationSubsidiaryId == subsidiaryId) {
            showSameSubsidiaryErrorBanner(subaccountValidationInformation);
            return false;
        }
        if (!subaccountValidationInformation.isSubaccountChildOfBankingAccount && !subaccountValidationInformation.bankingInformationAccountName) {
            showBankingInformationGlAccountEmptyErrorBanner(subaccountValidationInformation.bankingInformationName);
            return false;
        }
        if (!subaccountValidationInformation.isSubaccountChildOfBankingAccount) {
            showSubaccountNOtChildOfBankAccountErrorBanner(subaccountId, subaccountValidationInformation);
            return false;
        }
        if (!subaccountValidationInformation.isSubaccountOfSubsidiary) {
            showSubaccountNotChildOfSubsidiaryErrorBanner(subsidiaryId, subaccountId);
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    var validateMandatoryFields = function (context) {
        var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.currentRecord, [
            bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo,
            bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary,
            bankGlSubaccount_1.BankGlSubaccountFields.Subaccount
        ]);
        if (fieldsWithoutValue.length > 0) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]));
            return false;
        }
        return true;
    };
    var showSameSubsidiaryErrorBanner = function (subaccountValidationInformation) {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            type: message_1.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBSIDIARY_SAME_AS_BANKING_INFO_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBSIDIARY_SAME_AS_BANKING_INFO_MSG, [subaccountValidationInformation.bankingInformationName])
        });
    };
    var showSubaccountNOtChildOfBankAccountErrorBanner = function (subaccountId, subaccountValidationInformation) {
        var subaccountName = (0, accountEntity_1.getAccountNameById)(subaccountId);
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            type: message_1.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_SUBACCOUNT_OF_BANKING_INFO_TITLE, [
                subaccountName,
                subaccountValidationInformation.bankingInformationAccountName
            ]),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_SUBACCOUNT_OF_BANKING_INFO_MSG, [subaccountValidationInformation.bankingInformationName])
        });
    };
    var showSubaccountNotChildOfSubsidiaryErrorBanner = function (subsidiaryId, subaccountId) {
        var subsidiaryName = (0, subsidiaryEntity_1.getSubsidiaryName)(subsidiaryId.toString());
        var subaccountName = (0, accountEntity_1.getAccountNameById)(subaccountId);
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            type: message_1.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_ASSOCIATED_WITH_SUBSIDIARY_TITLE, [subaccountName, subsidiaryName]),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_SUBACCOUNT_NOT_ASSOCIATED_WITH_SUBSIDIARY_MSG, [subsidiaryName])
        });
    };
    var showBankingInformationGlAccountEmptyErrorBanner = function (bankingInformationName) {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            type: message_1.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_EMPTY_ACCOUNT_ON_BANKING_INFO_TITLE, [bankingInformationName]),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_EMPTY_ACCOUNT_ON_BANKING_INFO_MSG, [bankingInformationName])
        });
    };
    var showDuplicateAccountMappingErrorBanner = function () {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            type: message_1.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_DUPLICATE_ACCOUNT_MAPPING_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BANKGL_DUPLICATE_ACCOUNT_MAPPING_MSG)
        });
    };
});
