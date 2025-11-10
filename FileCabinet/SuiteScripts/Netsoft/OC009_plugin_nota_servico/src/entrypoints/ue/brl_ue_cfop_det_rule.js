/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/ui/serverWidget", "N/runtime", "../../runtime/runtime", "../../lib/formUtilsLib", "../../types/cfopDeterminationRule", "../../entity/cfopEntity", "../../entity/cfopDeterminationRuleEntity", "../../translator/translator", "../../const/translationKeys", "../../lib/fieldUtilsLib"], function (require, exports, serverWidget_1, runtime_1, runtime_2, formUtilsLib_1, cfopDeterminationRule_1, cfopEntity_1, cfopDeterminationRuleEntity_1, translator_1, translationKeys_1, fieldUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addCfopOptions = exports.createCfopField = exports.buildCfopDeterminationRuleObject = exports.setCustPagesIntoCustomRecord = exports.validateFields = exports.createItemInformationFieldGroup = exports.createEntityInformationFieldGroup = exports.createGeneralInformationFieldGroup = exports.beforeSubmit = exports.beforeLoad = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var GEENRAL_INFO_HIDDEN_FIELD_ID = "custpage_brl_general_info_hidden_field";
    var CUST_VEND_INFO_HIDDEN_FIELD_ID = "custpage_brl_cust_vend_info_hidden_field";
    var ITEM_INFO_HIDDEN_FIELD_ID = "custpage_brl_item_info_hidden_field";
    // Stryker restore all
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.createGeneralInformationFieldGroup)(context);
            (0, exports.createEntityInformationFieldGroup)(context);
            (0, exports.createItemInformationFieldGroup)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var cfopDeterminationRule = (0, exports.buildCfopDeterminationRuleObject)(context.newRecord);
            (0, exports.validateFields)(cfopDeterminationRule);
        }
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            setCustPagesIntoCustomRecord(context.newRecord);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var createGeneralInformationFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.GEENRAL_INFO_FIELD_GROUP, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_GENERAL_INFO_FIELD_GROUP));
        (0, formUtilsLib_1.createHiddenField)(context.form, GEENRAL_INFO_HIDDEN_FIELD_ID, "Hidden Field General Info", cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.GEENRAL_INFO_FIELD_GROUP);
        (0, exports.createCfopField)(context);
        var generalInformationFields = [
            cfopDeterminationRule_1.CfopDeterminationRuleFields.Name,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.TransactionNature,
            cfopDeterminationRule_1.CfopDeterminationRuleCustPageFields.Cfop,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.Inactive
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, GEENRAL_INFO_HIDDEN_FIELD_ID, generalInformationFields);
    };
    exports.createGeneralInformationFieldGroup = createGeneralInformationFieldGroup;
    var createEntityInformationFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.CUST_VEND_INFO_FIELD_GROUP, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_CUST_VEND_INFO_FIELD_GROUP));
        (0, formUtilsLib_1.createHiddenField)(context.form, CUST_VEND_INFO_HIDDEN_FIELD_ID, "Hidden Field Customer or Vendor Info", cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.CUST_VEND_INFO_FIELD_GROUP);
        var entityInformationFields = [
            cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.IcmsTaxpayerStatus,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheIssuer,
            cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheReceiver
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, CUST_VEND_INFO_HIDDEN_FIELD_ID, entityInformationFields);
    };
    exports.createEntityInformationFieldGroup = createEntityInformationFieldGroup;
    var createItemInformationFieldGroup = function (context) {
        (0, formUtilsLib_1.createFieldGroup)(context.form, cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.ITEM_INFO_FIELD_GROUP, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_ITEM_INFO_FIELD_GROUP));
        (0, formUtilsLib_1.createHiddenField)(context.form, ITEM_INFO_HIDDEN_FIELD_ID, "Hidden Field Item Info", cfopDeterminationRule_1.CfopDeterminationRuleFieldGroups.ITEM_INFO_FIELD_GROUP);
        var itemInformationFields = [cfopDeterminationRule_1.CfopDeterminationRuleFields.Item, cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode];
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, ITEM_INFO_HIDDEN_FIELD_ID, itemInformationFields);
    };
    exports.createItemInformationFieldGroup = createItemInformationFieldGroup;
    var validateFields = function (cfopDeterminationRule) {
        try {
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleVariables)(cfopDeterminationRule);
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleEntities)(cfopDeterminationRule);
            (0, cfopDeterminationRuleEntity_1.validateCfopRuleItems)(cfopDeterminationRule);
        }
        catch (err) {
            var cfopDeterminationRuleErrorTitle = (0, cfopDeterminationRuleEntity_1.getValidationErrorTitle)(err.name);
            if (cfopDeterminationRuleErrorTitle) {
                throw err.message;
            }
            throw err;
        }
    };
    exports.validateFields = validateFields;
    function setCustPagesIntoCustomRecord(record) {
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(record, cfopDeterminationRule_1.CfopDeterminationRuleCustPageFields.Cfop, cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop);
    }
    exports.setCustPagesIntoCustomRecord = setCustPagesIntoCustomRecord;
    var buildCfopDeterminationRuleObject = function (record) {
        return {
            id: record.id,
            name: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Name }),
            transactionNatureId: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.TransactionNature }),
            cfopId: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop }),
            customers: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer }) || [],
            vendors: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor }) || [],
            icmsTaxPayerStatus: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.IcmsTaxpayerStatus }),
            stateOfTheIssuer: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheIssuer }),
            stateOfTheReceiver: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheReceiver }),
            items: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.Item }) || [],
            itemCodes: record.getValue({ fieldId: cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode }) || []
        };
    };
    exports.buildCfopDeterminationRuleObject = buildCfopDeterminationRuleObject;
    var createCfopField = function (context) {
        var cfopCodeField = context.form.addField({
            id: cfopDeterminationRule_1.CfopDeterminationRuleCustPageFields.Cfop,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_CFOP_CODE_LABEL),
            type: serverWidget_1.FieldType.SELECT
        });
        cfopCodeField.setHelpText({
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_CFOP_CODE_HELP)
        });
        cfopCodeField.isMandatory = true;
        var allCfops = (0, cfopEntity_1.getAllCfopsSorted)();
        (0, exports.addCfopOptions)(cfopCodeField, allCfops, context.newRecord.getValue(cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop) || "");
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop]);
    };
    exports.createCfopField = createCfopField;
    var addCfopOptions = function (field, allOptions, selectedOption) {
        if (allOptions) {
            for (var _i = 0, allOptions_1 = allOptions; _i < allOptions_1.length; _i++) {
                var option = allOptions_1[_i];
                field.addSelectOption({
                    text: option.description || option.name,
                    value: option.id.toString(),
                    isSelected: option.id == selectedOption
                });
            }
        }
    };
    exports.addCfopOptions = addCfopOptions;
});
