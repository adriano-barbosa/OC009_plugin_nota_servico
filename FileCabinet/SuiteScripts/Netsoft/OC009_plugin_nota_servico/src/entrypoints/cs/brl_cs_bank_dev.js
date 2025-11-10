/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../translator/translator", "../../entity/folderEntity", "../../types/bank", "../../lib/fieldUtilsLib"], function (require, exports, translationKeys_1, translator_1, folderEntity_1, bank_1, fieldUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.disableBankSlipConfigurationFields = exports.fieldChanged = exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID = void 0;
    exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID = "custpage_brl_bank_l_bank_slip_pl_impl";
    function fieldChanged(context) {
        if (context.fieldId === bank_1.BankFields.BankSlipsFolderId) {
            fillNameFieldAccordingToFieldId(context.currentRecord, bank_1.BankFields.BankSlipsFolderId, bank_1.BankFields.BankSlipsFolderName, folderEntity_1.getFolderNameById, translationKeys_1.TranslationKeys.BANK_SLIPS_FOLDER_NAME_WAS_NOT_FOUND_MSG);
        }
        if (context.fieldId === bank_1.BankFields.DeliveryFileFolderId) {
            fillNameFieldAccordingToFieldId(context.currentRecord, bank_1.BankFields.DeliveryFileFolderId, bank_1.BankFields.DeliveryFileFolderName, folderEntity_1.getFolderNameById, translationKeys_1.TranslationKeys.DELIVERY_FILES_FOLDER_NAME_WAS_NOT_FOUND_MSG);
        }
        if (context.fieldId === bank_1.BankFields.DisableBankSlipGeneration) {
            disableBankSlipConfigurationFields(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    function fillNameFieldAccordingToFieldId(currentRecord, idFieldId, nameFieldId, getNameFunction, errorKey) {
        var recordId = currentRecord.getValue({
            fieldId: idFieldId
        });
        if (recordId) {
            var recordName = getNameFunction(recordId) || "";
            if (recordName === "") {
                alert((0, translator_1.translate)(errorKey));
                currentRecord.setValue({
                    fieldId: idFieldId,
                    value: "",
                    ignoreFieldChange: true
                });
            }
            currentRecord.setValue({
                fieldId: nameFieldId,
                value: recordName
            });
        }
        else {
            currentRecord.setValue({
                fieldId: nameFieldId,
                value: ""
            });
        }
    }
    function disableBankSlipConfigurationFields(record) {
        var isBankSlipGenerationDisabled = record.getValue({ fieldId: bank_1.BankFields.DisableBankSlipGeneration });
        var fieldsToDisable = [
            bank_1.BankFields.BankSlipTemplate,
            bank_1.BankFields.BankSlipsFolderId,
            bank_1.BankFields.BankSlipsFolderName,
            exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID
        ];
        (0, fieldUtilsLib_1.setFieldsDisabled)(fieldsToDisable, isBankSlipGenerationDisabled, record);
    }
    exports.disableBankSlipConfigurationFields = disableBankSlipConfigurationFields;
});
