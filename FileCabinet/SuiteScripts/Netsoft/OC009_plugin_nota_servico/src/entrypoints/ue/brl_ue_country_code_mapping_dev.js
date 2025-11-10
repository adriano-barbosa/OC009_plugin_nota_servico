/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../entity/countryCodeMappingEntity", "../../translator/translator", "../../const/translationKeys", "../../entity/countryEntity", "../../types/countryCodeMapping"], function (require, exports, countryCodeMappingEntity_1, translator_1, translationKeys_1, countryEntity_1, countryCodeMapping_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.hasFieldValueChanged = exports.isCountryCodeValid = exports.isCountryIdValid = exports.validateCountryCodeMapping = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        (0, exports.validateCountryCodeMapping)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    var validateCountryCodeMapping = function (context) {
        var countryId = context.newRecord.getValue(countryCodeMapping_1.CountryCodeMappingFields.Country);
        var countryCode = context.newRecord.getValue(countryCodeMapping_1.CountryCodeMappingFields.Code);
        if (!(0, exports.isCountryIdValid)(context, countryId)) {
            var country = (0, countryEntity_1.getCountryById)(countryId);
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.COUNTRY_CODE_MAPPING_CANNOT_BE_DUPLICATED_COUNTRY_ERROR_MSG, [country.name]);
        }
        if (!(0, exports.isCountryCodeValid)(context, countryCode)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.COUNTRY_CODE_MAPPING_CANNOT_BE_DUPLICATED_CODE_ERROR_MSG, [countryCode]);
        }
    };
    exports.validateCountryCodeMapping = validateCountryCodeMapping;
    var isCountryIdValid = function (context, countryId) {
        if (context.type === context.UserEventType.CREATE && (0, countryCodeMappingEntity_1.getCountryCodeMappingByCountryId)(countryId)) {
            return false;
        }
        if (context.type === context.UserEventType.EDIT &&
            (0, exports.hasFieldValueChanged)(context, countryCodeMapping_1.CountryCodeMappingFields.Country) &&
            (0, countryCodeMappingEntity_1.getCountryCodeMappingByCountryId)(countryId)) {
            return false;
        }
        return true;
    };
    exports.isCountryIdValid = isCountryIdValid;
    var isCountryCodeValid = function (context, countryCode) {
        if (context.type === context.UserEventType.CREATE && (0, countryCodeMappingEntity_1.getCountryCodeMappingByCountryCode)(countryCode)) {
            return false;
        }
        if (context.type === context.UserEventType.EDIT &&
            (0, exports.hasFieldValueChanged)(context, countryCodeMapping_1.CountryCodeMappingFields.Code) &&
            (0, countryCodeMappingEntity_1.getCountryCodeMappingByCountryCode)(countryCode)) {
            return false;
        }
        return true;
    };
    exports.isCountryCodeValid = isCountryCodeValid;
    var hasFieldValueChanged = function (context, fieldId) {
        var newValue = context.newRecord.getValue(fieldId);
        var oldValue = context.oldRecord.getValue(fieldId);
        return oldValue != newValue;
    };
    exports.hasFieldValueChanged = hasFieldValueChanged;
});
