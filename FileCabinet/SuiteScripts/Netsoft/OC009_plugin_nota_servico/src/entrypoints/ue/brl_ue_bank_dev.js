/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "N/ui/serverWidget", "../../runtime/runtime", "../../dao/scriptDAO", "../../dao/pluginDAO", "../../const/translationKeys", "../../translator/translator", "../../entity/bankSlipPluginEntity", "../../lib/fieldUtilsLib", "../../lib/formUtilsLib", "../../types/bank"], function (require, exports, runtime_1, serverWidget_1, runtime_2, scriptDAO_1, pluginDAO_1, translationKeys_1, translator_1, bankSlipPluginEntity_1, fieldUtilsLib_1, formUtilsLib_1, bank_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.disableBankSlipConfigurationFields = exports.positionFields = exports.createBankSlipSelectField = exports.beforeSubmit = exports.beforeLoad = exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID = void 0;
    exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID = "custpage_brl_bank_l_bank_slip_pl_impl";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            createBankSlipSelectField(context);
            disableBankSlipConfigurationFields(context.form, context.newRecord);
            positionFields(context.form);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.newRecord, exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID, bank_1.BankFields.BankSlipPlugin);
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.newRecord, bank_1.BankFields.Logo, bank_1.BankFields.LogoId);
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.newRecord, bank_1.BankFields.BankSlipTemplate, bank_1.BankFields.BankSlipTemplateId);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function createBankSlipSelectField(context) {
        context.form
            .getField({
            id: bank_1.BankFields.BankSlipPlugin
        })
            .updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.HIDDEN
        });
        var bankSlipPluginImplField = context.form
            .addField({
            id: exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_L_BANK_SLIP_PL_IMPL_LABEL),
            type: serverWidget_1.FieldType.SELECT
        })
            .setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CUSTPAGE_BRL_L_BANK_SLIP_PL_IMPL_HELP)
        });
        bankSlipPluginImplField.isMandatory = false;
        context.form.insertField({
            field: bankSlipPluginImplField,
            nextfield: bank_1.BankFields.DeliveryFileFolderId
        });
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: context.form.getField({ id: exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID }),
            addBlankOption: true,
            array: (0, scriptDAO_1.getScriptsByIds)((0, pluginDAO_1.findImplementations)(bankSlipPluginEntity_1.BANK_SLIP_PLUGIN_TYPE)),
            selectedItem: context.newRecord.getValue(bank_1.BankFields.BankSlipPlugin),
            textProperty: "name",
            valueProperty: "id"
        });
    }
    exports.createBankSlipSelectField = createBankSlipSelectField;
    function positionFields(form) {
        form.getField({ id: bank_1.BankFields.BankSlipTemplate }).updateBreakType({ breakType: serverWidget_1.FieldBreakType.STARTCOL });
        form.getField({ id: bank_1.BankFields.DeliveryFileFolderId }).updateBreakType({ breakType: serverWidget_1.FieldBreakType.STARTCOL });
        form.getField({ id: bank_1.BankFields.DeliveryFileLayoutCnab240 }).updateBreakType({ breakType: serverWidget_1.FieldBreakType.STARTCOL });
        form.getField({ id: bank_1.BankFields.DeliveryFileLayoutCnab750 }).updateBreakType({ breakType: serverWidget_1.FieldBreakType.STARTCOL });
    }
    exports.positionFields = positionFields;
    function disableBankSlipConfigurationFields(form, record) {
        var isBankSlipGenerationDisabled = record.getValue({ fieldId: bank_1.BankFields.DisableBankSlipGeneration });
        if (isBankSlipGenerationDisabled) {
            var fieldsToDisable = [
                bank_1.BankFields.BankSlipTemplate,
                bank_1.BankFields.BankSlipsFolderId,
                bank_1.BankFields.BankSlipsFolderName,
                exports.BRL_BANK_SLIP_PLUGIN_TYPE_CUSTPAGE_ID
            ];
            (0, formUtilsLib_1.updateDisplayFieldsIfExist)(form, fieldsToDisable, serverWidget_1.FieldDisplayType.DISABLED);
        }
    }
    exports.disableBankSlipConfigurationFields = disableBankSlipConfigurationFields;
});
