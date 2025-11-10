/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../entity/vendorPaymentPreferencesEntity", "../../translator/translator", "../../entity/vendorEntity", "../../entity/typeOfPaymentInformationEntity", "N/runtime", "../../runtime/runtime", "../../lib/formUtilsLib", "N/ui/serverWidget", "../../types/transaction", "../../types/installment", "../../types/typeOfPaymentInformation", "../../types/vendor", "../../types/vendorPaymentPreferences"], function (require, exports, translationKeys_1, vendorPaymentPreferencesEntity_1, translator_1, vendorEntity_1, typeOfPaymentInformationEntity_1, runtime_1, runtime_2, formUtilsLib_1, serverWidget_1, transaction_1, installment_1, typeOfPaymentInformation_1, vendor_1, vendorPaymentPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateMaxPixKeys = exports.validateAccountNumber = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var vendorId = getVendorId(context);
            if ((context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) && vendorId) {
                (0, formUtilsLib_1.updateDisplayFieldsIfExist)(context.form, [vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor], serverWidget_1.FieldDisplayType.INLINE);
            }
            if (vendorId) {
                context.newRecord.setValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, value: vendorId });
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type !== context.UserEventType.DELETE) {
            (0, exports.validateAccountNumber)(context);
            (0, exports.validateMaxPixKeys)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        var isDefault = context.newRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Default });
        if (isDefault) {
            var vendorId = context.newRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor });
            var excludedPaymentPreferenceId = context.newRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id });
            (0, vendorPaymentPreferencesEntity_1.updateOthersDefaultPaymentPreferenceByVendor)(vendorId, excludedPaymentPreferenceId);
        }
    }
    exports.afterSubmit = afterSubmit;
    var validateAccountNumber = function (context) {
        var _a;
        var vendorId = context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor
        });
        var accountNumber = context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber
        });
        var bank = context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Bank
        });
        var branchNumber = context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber
        });
        var excludedPaymentPreferenceId = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id
        });
        var vendorPaymentPreference = (0, vendorPaymentPreferencesEntity_1.getVendorPaymentPreferenceByVendorAndAccountNumber)(vendorId, accountNumber, bank, branchNumber, excludedPaymentPreferenceId);
        if (vendorPaymentPreference) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_ACCOUNT_NUMBER_ERROR_MSG, [accountNumber]);
        }
    };
    exports.validateAccountNumber = validateAccountNumber;
    var validateMaxPixKeys = function (context) {
        var _a;
        var vendorId = context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor
        });
        var excludedPaymentPreferenceId = (_a = context.oldRecord) === null || _a === void 0 ? void 0 : _a.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id
        });
        var typeOfPaymentInformationExternalId = (0, typeOfPaymentInformationEntity_1.getTypeOfPaymentInformationScriptIdById)(context.newRecord.getValue({
            fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation
        }));
        if (typeOfPaymentInformationExternalId === typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.Pix) {
            var vendorType = (0, vendorEntity_1.getVendorType)(context.newRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor }));
            var vendorPixKeysCount = (0, vendorPaymentPreferencesEntity_1.getVendorPaymentPreferencePixKeysByVendor)(vendorId, excludedPaymentPreferenceId);
            if (vendorType === vendor_1.VendorType.Company && vendorPixKeysCount >= vendorPaymentPreferences_1.COMPANY_MAX_PIX_KEYS) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_COMPANY_ERROR_MSG);
            }
            if (vendorType === vendor_1.VendorType.Individual && vendorPixKeysCount >= vendorPaymentPreferences_1.INDIVIDUAL_MAX_PIX_KEYS) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.CANNOT_ADD_VENDOR_PAYMENT_PREFERENCE_PIX_INDIVIDUAL_ERROR_MSG);
            }
        }
    };
    exports.validateMaxPixKeys = validateMaxPixKeys;
    function getVendorId(context) {
        var vendorIdFromUrl = getVendorIdFromUrlParameters(context.request.parameters);
        var vendorId = context.newRecord.getValue({ fieldId: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor });
        return vendorIdFromUrl || vendorId;
    }
    function getVendorIdFromUrlParameters(parameters) {
        return parameters[transaction_1.TransactionFields.Entity] || parameters[installment_1.InstallmentFields.Vendor];
    }
});
