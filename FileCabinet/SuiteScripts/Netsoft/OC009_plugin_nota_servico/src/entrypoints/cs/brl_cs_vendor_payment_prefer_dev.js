/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/vendorPaymentPreferencesEntity", "../../const/translationKeys", "../../translator/translator", "N/ui/message", "../../entity/vendorEntity", "../../entity/typeOfPaymentInformationEntity", "../../lib/transactionClientLib", "./BannerHandler", "../../types/typeOfPaymentInformation", "../../types/vendor", "../../types/vendorPaymentPreferences"], function (require, exports, vendorPaymentPreferencesEntity_1, translationKeys_1, translator_1, message, vendorEntity_1, typeOfPaymentInformationEntity_1, transactionClientLib_1, BannerHandler_1, typeOfPaymentInformation_1, vendor_1, vendorPaymentPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleCnab240Fields = exports.validateMaxPixKeys = exports.validateAccountNumber = exports.getMandatoryFields = exports.validateMandatoryFields = exports.saveRecord = exports.fieldChanged = exports.pageInit = void 0;
    function pageInit(context) {
        if (context.mode === "edit") {
            (0, exports.handleCnab240Fields)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (context.fieldId === vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation) {
            (0, exports.handleCnab240Fields)(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var isValidMandatoryFields = (0, exports.validateMandatoryFields)(context);
        if (!isValidMandatoryFields) {
            return false;
        }
        var isValidAccountNumber = (0, exports.validateAccountNumber)(context);
        if (!isValidAccountNumber) {
            return false;
        }
        var isValidMaxPixKeys = (0, exports.validateMaxPixKeys)(context);
        if (!isValidMaxPixKeys) {
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    var validateMandatoryFields = function (context) {
        var mandatoryFields = (0, exports.getMandatoryFields)(context.currentRecord);
        var unfilledFields = [];
        for (var _i = 0, mandatoryFields_1 = mandatoryFields; _i < mandatoryFields_1.length; _i++) {
            var fieldId = mandatoryFields_1[_i];
            if (!context.currentRecord.getValue(fieldId)) {
                var field = context.currentRecord.getField({ fieldId: fieldId });
                unfilledFields.push(field.label);
            }
        }
        if (unfilledFields.length > 0) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [unfilledFields.join(", ")]));
            return false;
        }
        return true;
    };
    exports.validateMandatoryFields = validateMandatoryFields;
    var getMandatoryFields = function (currentRecord) {
        var typeOfPaymentInformationExternalId = (0, typeOfPaymentInformationEntity_1.getTypeOfPaymentInformationScriptIdById)(currentRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation }));
        var mandatoryFields = [vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Name, vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation, vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Bank];
        if (typeOfPaymentInformationExternalId === typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.ContaCorrente ||
            typeOfPaymentInformationExternalId === typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.ContaPoupanca) {
            mandatoryFields.push.apply(mandatoryFields, [vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber, vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber]);
        }
        else if (typeOfPaymentInformationExternalId === typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.Pix) {
            mandatoryFields.push.apply(mandatoryFields, [vendorPaymentPreferences_1.VendorPaymentPreferencesFields.PixKey, vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPixKey]);
        }
        return mandatoryFields;
    };
    exports.getMandatoryFields = getMandatoryFields;
    var validateAccountNumber = function (context) {
        var vendorId = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor
        });
        var accountNumber = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber
        });
        var bank = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Bank
        });
        var branchNumber = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber
        });
        var excludedPaymentPreferenceId = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id
        });
        var vendorPaymentPreference = (0, vendorPaymentPreferencesEntity_1.getVendorPaymentPreferenceByVendorAndAccountNumber)(vendorId, accountNumber, bank, branchNumber, excludedPaymentPreferenceId);
        if (vendorPaymentPreference) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_ACCOUNT_NUMBER_ERROR_MSG, [accountNumber]),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_ACCOUNT_NUMBER_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
            return false;
        }
        return true;
    };
    exports.validateAccountNumber = validateAccountNumber;
    var validateMaxPixKeys = function (context) {
        var vendorId = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor
        });
        var excludedPaymentPreferenceId = context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id
        });
        var typeOfPaymentInformationExternalId = (0, typeOfPaymentInformationEntity_1.getTypeOfPaymentInformationScriptIdById)(context.currentRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation
        }));
        if (typeOfPaymentInformationExternalId === typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.Pix) {
            var vendorType = (0, vendorEntity_1.getVendorType)(context.currentRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor }));
            var vendorPixKeysCount = (0, vendorPaymentPreferencesEntity_1.getVendorPaymentPreferencePixKeysByVendor)(vendorId, excludedPaymentPreferenceId);
            if (vendorType === vendor_1.VendorType.Company && vendorPixKeysCount >= vendorPaymentPreferences_1.COMPANY_MAX_PIX_KEYS) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_COMPANY_ERROR_MSG),
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_COMPANY_ERROR_TITLE),
                    type: message.Type.ERROR,
                    duration: 10000
                });
                return false;
            }
            if (vendorType === vendor_1.VendorType.Individual && vendorPixKeysCount >= vendorPaymentPreferences_1.INDIVIDUAL_MAX_PIX_KEYS) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_INDIVIDUAL_ERROR_MSG),
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_INDIVIDUAL_ERROR_TITLE),
                    type: message.Type.ERROR,
                    duration: 10000
                });
                return false;
            }
        }
        return true;
    };
    exports.validateMaxPixKeys = validateMaxPixKeys;
    var handleCnab240Fields = function (currentRecord) {
        (0, transactionClientLib_1.handleCnab240AccountFieldsStatus)(currentRecord, {
            typeOfPaymentInformation: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation,
            pixFields: [vendorPaymentPreferences_1.VendorPaymentPreferencesFields.PixKey, vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPixKey],
            accountFields: [
                vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber,
                vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchCheckDigit,
                vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber,
                vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountCheckDigit
            ],
            mandatoryFields: (0, exports.getMandatoryFields)(currentRecord)
        });
    };
    exports.handleCnab240Fields = handleCnab240Fields;
});
