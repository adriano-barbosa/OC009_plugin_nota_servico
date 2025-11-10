/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../const/constants", "../../../const/translationKeys", "../../../dao/customRecordDAO", "../../../lib/fieldUtilsLib", "../../../types/bankingInformation", "../../../types/cnabCentralClearingHouse", "../../../types/cnabPurposeDoc", "../../../types/cnabPurposeTed", "../../../types/cnabTypeOfPayment", "../../../types/cnabTypeOfService", "../../../types/installment", "../../../types/otherSublistField", "../../../types/paymentFileStatus", "../../../types/paymentMethod", "../../../types/pixPreferences", "../../../types/pixTransferMethod", "../../../types/subsidiary", "../../../types/vendor", "../../../types/vendorPaymentPreferences", "../../spa/constants"], function (require, exports, constants_1, translationKeys_1, customRecordDAO_1, fieldUtilsLib_1, bankingInformation_1, cnabCentralClearingHouse_1, cnabPurposeDoc_1, cnabPurposeTed_1, cnabTypeOfPayment_1, cnabTypeOfService_1, installment_1, otherSublistField_1, paymentFileStatus_1, paymentMethod_1, pixPreferences_1, pixTransferMethod_1, subsidiary_1, vendor_1, vendorPaymentPreferences_1, constants_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getStandardOtherSublistField = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var getStandardOtherSublistField = function () {
        return [
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_SUBSIDIARY,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.Subsidiary.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: subsidiary_1.SubsidiaryRecordInternalId
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_VENDOR,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.Vendor.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: vendor_1.VendorRecordInternalId
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.SUBSIDIARY_BANKING_INFORMATION_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.SubsidiaryBankingInformation.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(bankingInformation_1.BankingInformationRecordType.toUpperCase()),
                filters: [
                    {
                        fieldFilter: bankingInformation_1.BankingInformationFields.Subsidiary.toUpperCase(),
                        compareType: otherSublistField_1.CustomFieldFilterCompareType.Equal,
                        compareField: installment_1.InstallmentFields.Subsidiary.toUpperCase()
                    }
                ]
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_PAYMENT_METHOD,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.PaymentMethod.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: paymentMethod_1.paymentMethodRecordInternalId
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_BARCODE_NUMBER,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.BarcodeNumber.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.FreeFormText
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_PIX_TRANSFER_METHOD,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.PixTransferMethod.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomListIdByScriptId)(pixTransferMethod_1.PixTransferMethodList.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_PIX_KEY,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.PixKey.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(pixPreferences_1.PixPreferencesTable.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_CNAB_DELIVERY_FILE,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.CnabDeliveryFile.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(constants_2.CnabDeliveryFileRecordType.toUpperCase()),
                displayType: fieldUtilsLib_1.DisplayType.Disabled
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_NOSSO_NUMERO,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.NossoNumero.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.FreeFormText,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_NOSSO_NUMERO_DV,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.NossoNumeroDv.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.FreeFormText,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_BANK_SLIP_FILE_ID,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.BankSlipFileId.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.IntegerNumber,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_PAYMENT_FILE_STATUS,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.PaymentFileStatus.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomListIdByScriptId)(paymentFileStatus_1.PaymentFileStatusList.toUpperCase()),
                displayType: fieldUtilsLib_1.DisplayType.Disabled
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_DAILY_INTEREST,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.DailyInterest.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Percent,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_FINE,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.Fine.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Percent,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.TYPE_OF_PAYMENT_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.TypeOfPayment.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType.toUpperCase()),
                filters: [
                    {
                        fieldFilter: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.PaymentMethod.toUpperCase(),
                        compareType: otherSublistField_1.CustomFieldFilterCompareType.Equal,
                        compareField: installment_1.InstallmentFields.PaymentMethod.toUpperCase()
                    }
                ]
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.TYPE_OF_SERVICE_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.TypeOfService.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(cnabTypeOfService_1.CnabTypeOfServiceRecordType.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.VENDOR_PAYMENT_PREFERENCES_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.VendorPaymentPreferences.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType.toUpperCase()),
                filters: [
                    {
                        fieldFilter: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor.toUpperCase(),
                        compareType: otherSublistField_1.CustomFieldFilterCompareType.Equal,
                        compareField: installment_1.InstallmentFields.Vendor.toUpperCase()
                    }
                ]
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.CENTRAL_CLEARING_HOUSE_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.CentralClearingHouse.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(cnabCentralClearingHouse_1.CnabCentralClearingHouseRecordType.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.DOC_PURPOSE_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.DocPurpose.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(cnabPurposeDoc_1.CnabPurposeDocRecordType.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.TED_PURPOSE_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.TedPurpose.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.ListRecord,
                selectRecordType: (0, customRecordDAO_1.getCustomRecordIdByScriptId)(cnabPurposeTed_1.CnabPurposeTedRecordType.toUpperCase())
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.QR_CODE_LABEL,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.QrCode.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.FreeFormText
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.WITHHELD_IRRF_PJ_AMOUNT,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.WithheldIrrfPjAmount.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Float,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.WITHHELD_CSRF_AMOUNT,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.WithheldCsrfAmount.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Float,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_FINE_AMOUNT,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.FineAmount.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Float,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            },
            {
                labelTranslationKey: translationKeys_1.TranslationKeys.INSTALLMENT_INTEREST_AMOUNT,
                recordType: installment_1.installmentRecordInternalId,
                scriptId: installment_1.InstallmentFields.InterestAmount.replace(constants_1.Constants.CUSTOM_RECORD_PREFIX, ""),
                fieldType: fieldUtilsLib_1.FieldType.Float,
                displayType: fieldUtilsLib_1.DisplayType.Hidden
            }
        ];
    };
    exports.getStandardOtherSublistField = getStandardOtherSublistField;
});
// Stryker restore all
