/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/ui/serverWidget", "../../translator/translator", "../../const/translationKeys", "../../types/brazilState", "../../types/cest", "../../types/cnabCentralClearingHouse", "../../types/cnabPurposeDoc", "../../types/cnabPurposeTed", "../../types/cnabTypeOfPayment", "../../types/cnabTypeOfService", "../../types/cnae", "../../types/countryCodeMapping", "../../types/expenseCategory", "../../types/gnreRevenueBreakdown", "../../types/gnreRevenueCode", "../../types/ipiLegalFramingCode", "../../types/item", "../../types/parameterTypeAliasMapping", "../../types/taxMapping", "../../types/transactionNaturePurpose", "../../types/cnabReturnOccurrenceCode", "../../types/gnreProductCode"], function (require, exports, ui, translator_1, translationKeys_1, brazilState_1, cest_1, cnabCentralClearingHouse_1, cnabPurposeDoc_1, cnabPurposeTed_1, cnabTypeOfPayment_1, cnabTypeOfService_1, cnae_1, countryCodeMapping_1, expenseCategory_1, gnreRevenueBreakdown_1, gnreRevenueCode_1, ipiLegalFramingCode_1, item_1, parameterTypeAliasMapping_1, taxMapping_1, transactionNaturePurpose_1, cnabReturnOccurrenceCode_1, gnreProductCode_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateStandardRecord = exports.beforeSubmit = exports.beforeLoad = void 0;
    var STANDARD_EXTERNAL_ID = "externalid";
    function beforeLoad(context) {
        var standardRecordFieldId = getStandardRecordFieldId(context.newRecord.type);
        if (!standardRecordFieldId)
            return;
        var standardRecordField = context.form.getField({ id: standardRecordFieldId });
        if (standardRecordField) {
            standardRecordField.updateDisplayType({ displayType: ui.FieldDisplayType.HIDDEN });
            if (context.type === context.UserEventType.COPY) {
                context.newRecord.setValue(standardRecordField.id, false);
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: ipiLegalFramingCode_1.IpiLegalFramingCodeRecordType,
            standardRecordFieldId: ipiLegalFramingCode_1.IpiLegalFramingCodeFields.StandardRecord,
            recordNameFieldId: ipiLegalFramingCode_1.IpiLegalFramingCodeFields.Name,
            validations: {
                create: translationKeys_1.TranslationKeys.IPI_LEGAL_FRAMING_CODE_CANNOT_BE_CREATED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.IPI_LEGAL_FRAMING_CODE_CANNOT_BE_DELETED_ERROR_MSG,
                edit: translationKeys_1.TranslationKeys.IPI_LEGAL_FRAMING_CODE_CANNOT_BE_EDITED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnae_1.CnaeRecordType,
            standardRecordFieldId: cnae_1.CnaeFields.StandardRecord,
            recordNameFieldId: cnae_1.CnaeFields.Name,
            validations: {
                create: translationKeys_1.TranslationKeys.CNAE_CANNOT_BE_CREATED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.CNAE_CANNOT_BE_DELETED_ERROR_MSG,
                edit: translationKeys_1.TranslationKeys.CNAE_CANNOT_BE_EDITED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cest_1.CestRecordType,
            standardRecordFieldId: cest_1.CestFields.StandardRecord,
            recordNameFieldId: cest_1.CestFields.Name,
            validations: {
                create: translationKeys_1.TranslationKeys.CEST_CANNOT_BE_CREATED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.CEST_CANNOT_BE_DELETED_ERROR_MSG,
                edit: translationKeys_1.TranslationKeys.CEST_CANNOT_BE_EDITED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: item_1.OtherChargeItemRecordType,
            standardRecordFieldId: item_1.ItemFields.StandardRecord,
            recordNameFieldId: item_1.ItemFields.ItemName,
            validations: {
                delete: translationKeys_1.TranslationKeys.FINCHARGE_STD_ITEM_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabTypeOfService_1.CnabTypeOfServiceRecordType,
            standardRecordFieldId: cnabTypeOfService_1.CnabTypeOfServiceFields.StandardRecord,
            recordNameFieldId: cnabTypeOfService_1.CnabTypeOfServiceFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_TYPE_OF_SERVICE_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabCentralClearingHouse_1.CnabCentralClearingHouseRecordType,
            standardRecordFieldId: cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.StandardRecord,
            recordNameFieldId: cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_CENTRAL_CLEARING_HOUSE_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabPurposeTed_1.CnabPurposeTedRecordType,
            standardRecordFieldId: cnabPurposeTed_1.CnabPurposeTedFields.StandardRecord,
            recordNameFieldId: cnabPurposeTed_1.CnabPurposeTedFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_PURPOSE_TED_STD_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabPurposeDoc_1.CnabPurposeDocRecordType,
            standardRecordFieldId: cnabPurposeDoc_1.CnabPurposeDocFields.StandardRecord,
            recordNameFieldId: cnabPurposeDoc_1.CnabPurposeDocFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_PURPOSE_DOC_STD_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType,
            standardRecordFieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.StandardRecord,
            recordNameFieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_TYPE_OF_PAYMENT_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: taxMapping_1.TaxAliasTable,
            standardRecordFieldId: taxMapping_1.TaxAliasFields.StandardRecord,
            recordNameFieldId: taxMapping_1.TaxAliasFields.TaxAlias,
            validations: {
                edit: translationKeys_1.TranslationKeys.TAX_ALIAS_MAP_CANNOT_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.TAX_ALIAS_MAP_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable,
            standardRecordFieldId: parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.StandardRecord,
            recordNameFieldId: parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.ParameterAlias,
            validations: {
                edit: translationKeys_1.TranslationKeys.PARAMETER_TYPE_ALIAS_MAP_CANNOT_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.PARAMETER_TYPE_ALIAS_MAP_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: expenseCategory_1.ExpenseCategoryRecordType,
            standardRecordFieldId: expenseCategory_1.ExpenseCategoryFields.StandardRecord,
            recordNameFieldId: expenseCategory_1.ExpenseCategoryFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.EXPENSE_CATEGORY_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: brazilState_1.BrazilStateRecordType,
            standardRecordFieldId: brazilState_1.BrazilStateFields.StandardRecord,
            recordNameFieldId: brazilState_1.BrazilStateFields.Name,
            validations: {
                edit: translationKeys_1.TranslationKeys.BRAZIL_STATE_CANNOT_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.BRAZIL_STATE_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: gnreRevenueCode_1.GnreRevenueCodeRecordType,
            standardRecordFieldId: gnreRevenueCode_1.GnreRevenueCodeFields.StandardRecord,
            recordNameFieldId: gnreRevenueCode_1.GnreRevenueCodeFields.Name,
            validations: {
                edit: translationKeys_1.TranslationKeys.GNRE_REV_CODE_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.GNRE_REV_CODE_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: gnreRevenueBreakdown_1.GnreRevenueBreakdownRecordType,
            standardRecordFieldId: gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.StandardRecord,
            recordNameFieldId: gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name,
            validations: {
                edit: translationKeys_1.TranslationKeys.GNRE_REV_BREAKDOWN_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.GNRE_REV_BREAKDOWN_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: countryCodeMapping_1.CountryCodeMappingRecordType,
            standardRecordFieldId: countryCodeMapping_1.CountryCodeMappingFields.StandardRecord,
            recordNameFieldId: countryCodeMapping_1.CountryCodeMappingFields.Country,
            showRecordFieldText: true,
            validations: {
                edit: translationKeys_1.TranslationKeys.COUNTRY_CODE_MAPPING_BE_EDITED_ERROR_MSG,
                delete: translationKeys_1.TranslationKeys.COUNTRY_CODE_MAPPING_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: item_1.DiscountItemRecordType,
            standardExternalId: item_1.DefaultDiscountItemsExternalIds.DiscountSale,
            recordNameFieldId: item_1.ItemFields.ItemName,
            validations: {
                delete: translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_ITEM_CANNOT_BE_DELETED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: transactionNaturePurpose_1.TransactionNaturePurposeRecordType,
            standardRecordFieldId: transactionNaturePurpose_1.TransactionNaturePurposeFields.StandardRecord,
            recordNameFieldId: transactionNaturePurpose_1.TransactionNaturePurposeFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.TRANSACTION_NATURE_PURPOSE_CANNOT_BE_DELETED_MSG,
                edit: translationKeys_1.TranslationKeys.TRANSACTION_NATURE_PURPOSE_CANNOT_BE_EDITED_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode,
            standardRecordFieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.StandardRecord,
            recordNameFieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code,
            validations: {
                delete: translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_CANNOT_BE_DELETED_ERROR_MSG,
                edit: translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_CANNOT_BE_EDITED_ERROR_MSG
            }
        });
        (0, exports.validateStandardRecord)({
            ueContext: context,
            recordType: gnreProductCode_1.GnreProductCodeRecordType,
            standardRecordFieldId: gnreProductCode_1.GnreProductCodeRecordFields.StandardRecord,
            recordNameFieldId: gnreProductCode_1.GnreProductCodeRecordFields.Name,
            validations: {
                delete: translationKeys_1.TranslationKeys.BRL_UE_GNRE_PRODUCT_CODE_DELETE_STD_ERROR_MSG,
                edit: translationKeys_1.TranslationKeys.BRL_UE_GNRE_PRODUCT_CODE_EDIT_STD_ERROR_MSG
            }
        });
    }
    exports.beforeSubmit = beforeSubmit;
    /**
     * Get the StandardRecord field from a CustomRecord
     * @param context
     * @param standardRecordField
     *
     * @return boolean
     */
    function isStandardRecord(context, standardRecordField) {
        var result = false;
        if (standardRecordField) {
            result = context.oldRecord
                ? context.oldRecord.getValue(standardRecordField)
                : context.newRecord.getValue(standardRecordField);
        }
        return result;
    }
    function isStandardByExternalId(context, standardExternalId) {
        var result = false;
        if (standardExternalId) {
            result = context.oldRecord
                ? context.oldRecord.getValue(STANDARD_EXTERNAL_ID) === standardExternalId
                : context.newRecord.getValue(STANDARD_EXTERNAL_ID) === standardExternalId;
        }
        return result;
    }
    /**
     * Validates standard record deletion and change. If standard record, throws an exception.
     * @param {validateStandardRecordContext} context
     * @param {EntryPoints.UserEvent.beforeSubmitContext} context.ueContext
     * @param {string} context.recordType The record type being validated
     * @param {string} context.standardRecordFieldId (optional) The field id of standard record checkbox on target record type
     * @param {string} context.standardExternalId (optional) The external id of standard record on target record type
     * @param {string} context.recordNameFieldId (optional) The field id to be used as a description on exception message. Example: {1} cannot be deleted because it is a standard record.
     * @param {string} context.creationErrorMessageKey The translation key to be used on creation validation exception message.
     * @param {string} context.deletionErrorMessageKey The translation key to be used on deletion validation exception message.
     * @param {string} context.changeErrorMessageKey The translation key to be used on change validation exception message.
     * @param {boolean} context.showRecordFieldText (optional) If true, it displays the text of a list/record using the getText() function instead of getValue() function.
     */
    var validateStandardRecord = function (context) {
        if (context.ueContext.newRecord.type === context.recordType) {
            if (context.validations.create) {
                validateCreate(context);
            }
            if (isStandardRecord(context.ueContext, context.standardRecordFieldId) || isStandardByExternalId(context.ueContext, context.standardExternalId)) {
                if (context.validations.delete) {
                    validateDelete(context);
                }
                if (context.validations.edit) {
                    validateEdit(context);
                }
            }
        }
    };
    exports.validateStandardRecord = validateStandardRecord;
    function validateCreate(context) {
        if (context.ueContext.type === context.ueContext.UserEventType.CREATE || context.ueContext.type === context.ueContext.UserEventType.COPY) {
            throw (0, translator_1.translate)(context.validations.create);
        }
    }
    function validateDelete(context) {
        if (context.ueContext.type === context.ueContext.UserEventType.DELETE) {
            throw context.recordNameFieldId ? (0, translator_1.translate)(context.validations.delete, [getValueOrTextOfRecordField(context)]) : (0, translator_1.translate)(context.validations.delete);
        }
    }
    function validateEdit(context) {
        if (context.ueContext.type === context.ueContext.UserEventType.EDIT || context.ueContext.type === context.ueContext.UserEventType.XEDIT) {
            throw context.recordNameFieldId ? (0, translator_1.translate)(context.validations.edit, [getValueOrTextOfRecordField(context)]) : (0, translator_1.translate)(context.validations.edit);
        }
    }
    function getValueOrTextOfRecordField(context) {
        return context.showRecordFieldText
            ? context.ueContext.oldRecord.getText(context.recordNameFieldId).toString()
            : context.ueContext.oldRecord.getValue(context.recordNameFieldId).toString();
    }
    /**
     * Gets the standard record field Id based on input record type
     * @param {string} recordType Record type Id
     * @returns {string|null} Standard Record field Id
     */
    function getStandardRecordFieldId(recordType) {
        var _a;
        var standardRecordFieldId = (_a = {},
            _a[ipiLegalFramingCode_1.IpiLegalFramingCodeRecordType] = ipiLegalFramingCode_1.IpiLegalFramingCodeFields.StandardRecord,
            _a[cnae_1.CnaeRecordType] = cnae_1.CnaeFields.StandardRecord,
            _a[cest_1.CestRecordType] = cest_1.CestFields.StandardRecord,
            _a[item_1.OtherChargeItemRecordType] = item_1.ItemFields.StandardRecord,
            _a[cnabPurposeDoc_1.CnabPurposeDocRecordType] = cnabPurposeDoc_1.CnabPurposeDocFields.StandardRecord,
            _a[cnabPurposeTed_1.CnabPurposeTedRecordType] = cnabPurposeTed_1.CnabPurposeTedFields.StandardRecord,
            _a[cnabTypeOfService_1.CnabTypeOfServiceRecordType] = cnabTypeOfService_1.CnabTypeOfServiceFields.StandardRecord,
            _a[cnabCentralClearingHouse_1.CnabCentralClearingHouseRecordType] = cnabCentralClearingHouse_1.CnabCentralClearingHouseFields.StandardRecord,
            _a[cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType] = cnabTypeOfPayment_1.CnabTypeOfPaymentFields.StandardRecord,
            _a[taxMapping_1.TaxAliasTable] = taxMapping_1.TaxAliasFields.StandardRecord,
            _a[parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable] = parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.StandardRecord,
            _a[expenseCategory_1.ExpenseCategoryRecordType] = expenseCategory_1.ExpenseCategoryFields.StandardRecord,
            _a[brazilState_1.BrazilStateRecordType] = brazilState_1.BrazilStateFields.StandardRecord,
            _a[gnreRevenueCode_1.GnreRevenueCodeRecordType] = gnreRevenueCode_1.GnreRevenueCodeFields.StandardRecord,
            _a[gnreRevenueBreakdown_1.GnreRevenueBreakdownRecordType] = gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.StandardRecord,
            _a[countryCodeMapping_1.CountryCodeMappingRecordType] = countryCodeMapping_1.CountryCodeMappingFields.StandardRecord,
            _a[transactionNaturePurpose_1.TransactionNaturePurposeRecordType] = transactionNaturePurpose_1.TransactionNaturePurposeFields.StandardRecord,
            _a[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode] = cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.StandardRecord,
            _a[gnreProductCode_1.GnreProductCodeRecordType] = gnreProductCode_1.GnreProductCodeRecordFields.StandardRecord,
            _a);
        return standardRecordFieldId[recordType] || null;
    }
});
