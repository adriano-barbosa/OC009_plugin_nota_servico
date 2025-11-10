/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../const/translationKeys", "../../lib/entityFormLib", "../../lib/formUtilsLib", "../../runtime/runtime", "../../translator/translator", "../../lib/transactionUserEventLib", "../../types/vendor"], function (require, exports, runtime_1, translationKeys_1, entityFormLib_1, formUtilsLib_1, runtime_2, translator_1, transactionUserEventLib_1, vendor_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.changeSublistLabel = exports.beforeLoad = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
                newRecord: context.newRecord,
                federalTaxRegFieldId: vendor_1.VendorFields.FederalTaxRegistration,
                isPersonFieldId: vendor_1.VendorFields.Type,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_VENDOR_FEDERAL_TAX_REGISTRATION_ERROR
            });
            (0, entityFormLib_1.validateAndSetSuframaRegistration)({
                newRecord: context.newRecord,
                suframaRegFieldId: vendor_1.VendorFields.SuframaRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG
            });
            validateMarketplacePlatform(context);
            (0, transactionUserEventLib_1.setCityStateFieldValueWhenCSVImport)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            var fieldIds = [
                vendor_1.VendorFields.DefaultPaymentMethod,
                vendor_1.VendorFields.FederalTaxRegistration,
                vendor_1.VendorFields.StateTaxRegistration,
                vendor_1.VendorFields.MunicipalTaxRegistration,
                vendor_1.VendorFields.InternationalTaxRegistration,
                vendor_1.VendorFields.SuframaRegistration
            ];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, vendor_1.VendorFields.Subsidiary, fieldIds, true);
            (0, exports.changeSublistLabel)(context, [vendor_1.VendorTaxSubstituteRegSublistId, vendor_1.VendorPaymentPreferencesSublistId]);
            var marketplaceFieldIds = [vendor_1.VendorFields.MarketplacePlatformIntermediary, vendor_1.VendorFields.SubsidiaryIdInMarketplace];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, vendor_1.VendorFields.Category, marketplaceFieldIds, true);
            var marketplaceIntermediaryValue = context.newRecord.getValue({ fieldId: vendor_1.VendorFields.MarketplacePlatformIntermediary });
            (0, formUtilsLib_1.setFormFieldsDisabled)([vendor_1.VendorFields.SubsidiaryIdInMarketplace], !marketplaceIntermediaryValue, context.form);
        }
    }
    exports.beforeLoad = beforeLoad;
    var changeSublistLabel = function (context, sublistIds) {
        var _a;
        var mapSublistId = (_a = {},
            _a[vendor_1.VendorTaxSubstituteRegSublistId] = translationKeys_1.TranslationKeys.SUBLIST_VENDOR_TAX_SUBSTITUTE_REGISTRATION_LABEL,
            _a[vendor_1.VendorPaymentPreferencesSublistId] = translationKeys_1.TranslationKeys.SUBLIST_VENDOR_PAYMENT_PREFERENCES_LABEL,
            _a);
        sublistIds.forEach(function (sublistId) {
            var subtab = context.form.getSublist({ id: sublistId });
            if (subtab) {
                subtab.label = (0, translator_1.translate)(mapSublistId[sublistId]);
            }
        });
    };
    exports.changeSublistLabel = changeSublistLabel;
    var validateMarketplacePlatform = function (context) {
        var marketplacePlatformValue = context.newRecord.getValue({ fieldId: vendor_1.VendorFields.MarketplacePlatformIntermediary });
        if (marketplacePlatformValue) {
            var subsidiaryIdInMarketplaceValue = context.newRecord.getValue({ fieldId: vendor_1.VendorFields.SubsidiaryIdInMarketplace });
            if (subsidiaryIdInMarketplaceValue === "") {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBSIDIARY_ID_IN_MARKETPLACE_MANDATORY_ERROR_MSG);
            }
        }
    };
});
