/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "N/ui/serverWidget", "../../types/subsidiaryTaxSubstituteRegistration", "../../const/translationKeys", "../../entity/eDocumentCategoryEntity", "../../lib/eDocumentFormLib", "../../lib/entityFormLib", "../../lib/formUtilsLib", "../../runtime/runtime", "../../translator/translator", "../../const/constants", "../../entity/subsidiaryTaxSubstituteRegistrationEntity", "../../entity/brazilStateEntity", "../../entity/accountEntity", "../../lib/fieldUtilsLib", "../../types/subsidiary"], function (require, exports, runtime_1, serverWidget_1, subsidiaryTaxSubstituteRegistration_1, translationKeys_1, eDocumentCategoryEntity_1, eDocumentFormLib_1, entityFormLib_1, formUtilsLib_1, runtime_2, translator_1, constants_1, subsidiaryTaxSubstituteRegistrationEntity_1, brazilStateEntity_1, accountEntity_1, fieldUtilsLib, subsidiary_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setInventoryAdjustmentAccount = exports.positionImportsAccountField = exports.positionInventoryAdjustmentAccountField = exports.createInventoryAdjustmentAccountCustpageField = exports.setSubsidiaryTaxSubstituteRegCustListValues = exports.addTaxSubsRegCustomList = exports.setEDocumentCategory = exports.createEDocumentCategoryCustPageField = exports.positionEDocumentCategoryField = exports.positionTaxRegistrationFields = exports.beforeLoad = exports.beforeSubmit = exports.InventoryAdjustmentAccountCustpage = exports.EDocumentCategoryCustpage = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EDocumentCategoryCustpage = "custpage_brl_subsd_l_def_edoc_category";
    exports.InventoryAdjustmentAccountCustpage = "custpage_brl_subsd_l_inv_adjt_account";
    var BRL_TAB_TAX_SUBS_REG_ID = "custpage_brl_tax_subs_reg_tab";
    // Stryker restore all
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
                newRecord: context.newRecord,
                federalTaxRegFieldId: subsidiary_1.SubsidiaryFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_SUBSD_FED_REG_ERROR
            });
            (0, entityFormLib_1.validateAndSetSuframaRegistration)({
                newRecord: context.newRecord,
                suframaRegFieldId: subsidiary_1.SubsidiaryFields.SuframaRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.INVALID_SUFRAMA_CODE_ERROR_MSG
            });
            if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
                (0, exports.setEDocumentCategory)(context.newRecord);
                (0, exports.setSubsidiaryTaxSubstituteRegCustListValues)(context);
                (0, exports.setInventoryAdjustmentAccount)(context.newRecord);
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.positionTaxRegistrationFields)(context);
            (0, exports.positionEDocumentCategoryField)(context);
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, subsidiary_1.SubsidiaryFields.EDocumentCategory, [subsidiary_1.SubsidiaryFields.CanceledSalesAccount]);
            if (context.type !== context.UserEventType.VIEW) {
                (0, exports.createEDocumentCategoryCustPageField)(context);
            }
            if (context.type !== context.UserEventType.CREATE) {
                (0, exports.addTaxSubsRegCustomList)(context);
            }
            (0, exports.createInventoryAdjustmentAccountCustpageField)(context);
            (0, exports.positionInventoryAdjustmentAccountField)(context);
            (0, exports.positionImportsAccountField)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var positionTaxRegistrationFields = function (context) {
        var federalTaxRegistration = context.form.getField({ id: subsidiary_1.SubsidiaryFields.FederalTaxRegistration });
        var stateTaxRegistration = context.form.getField({ id: subsidiary_1.SubsidiaryFields.StateTaxRegistration });
        var municipalTaxRegistration = context.form.getField({ id: subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration });
        var nameField = context.form.getField({ id: subsidiary_1.SubsidiaryFields.Name });
        context.form.insertField({
            field: municipalTaxRegistration,
            nextfield: subsidiary_1.SubsidiaryFields.Name
        });
        context.form.insertField({
            field: stateTaxRegistration,
            nextfield: subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration
        });
        context.form.insertField({
            field: federalTaxRegistration,
            nextfield: subsidiary_1.SubsidiaryFields.StateTaxRegistration
        });
        context.form.insertField({
            field: nameField,
            nextfield: subsidiary_1.SubsidiaryFields.FederalTaxRegistration
        });
    };
    exports.positionTaxRegistrationFields = positionTaxRegistrationFields;
    var positionEDocumentCategoryField = function (context) {
        var eDocCategory = context.form.getField({ id: subsidiary_1.SubsidiaryFields.EDocumentCategory });
        if (eDocCategory) {
            context.form.insertField({
                field: eDocCategory,
                nextfield: subsidiary_1.SubsidiaryFields.Edition
            });
            var editionField = context.form.getField({ id: subsidiary_1.SubsidiaryFields.Edition });
            if (editionField) {
                context.form.insertField({
                    field: editionField,
                    nextfield: subsidiary_1.SubsidiaryFields.EDocumentCategory
                });
            }
        }
    };
    exports.positionEDocumentCategoryField = positionEDocumentCategoryField;
    var createEDocumentCategoryCustPageField = function (context) {
        var nonBTAEDocumentCategories = (0, eDocumentCategoryEntity_1.getNonBTAEDocumentCategories)();
        var custPageContext = {
            fieldId: subsidiary_1.SubsidiaryFields.EDocumentCategory,
            custPageId: exports.EDocumentCategoryCustpage,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBSIDIARY_EDOCUMENT_CATEGORY_HELP),
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SUBSIDIARY_EDOCUMENT_CATEGORY_LABEL),
            fieldType: serverWidget_1.FieldType.SELECT,
            isMandatory: false,
            addBlankOption: true,
            replaceOptions: (0, eDocumentFormLib_1.getEDocumentCategoryOptions)(nonBTAEDocumentCategories)
        };
        (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, custPageContext);
    };
    exports.createEDocumentCategoryCustPageField = createEDocumentCategoryCustPageField;
    var setEDocumentCategory = function (newRecord) {
        var eDocCategoryValue = newRecord.getValue(exports.EDocumentCategoryCustpage);
        if (eDocCategoryValue) {
            newRecord.setValue({ fieldId: subsidiary_1.SubsidiaryFields.EDocumentCategory, value: eDocCategoryValue });
        }
    };
    exports.setEDocumentCategory = setEDocumentCategory;
    var addTaxSubsRegCustomList = function (context) {
        var subsidiaryId = context.newRecord.getValue(subsidiary_1.SubsidiaryFields.Id);
        context.form.addTab({
            id: BRL_TAB_TAX_SUBS_REG_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAB_TAX_SUBS_REG_ID)
        });
        var taxRegSublist = context.form.addSublist({
            id: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_ID,
            label: (0, translator_1.translate)(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationRecordType),
            type: serverWidget_1.SublistType.INLINEEDITOR,
            tab: BRL_TAB_TAX_SUBS_REG_ID
        });
        var stateField = taxRegSublist.addField({
            id: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_STATE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAX_SUBS_REG_SUBLIST_STATE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        stateField.isMandatory = true;
        var taxRegField = taxRegSublist.addField({
            id: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_TAX_REG_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAX_SUBS_REG_SUBLIST_TAX_REG_FIELD_ID),
            type: serverWidget_1.FieldType.TEXT
        });
        taxRegField.isMandatory = true;
        var states = (0, brazilStateEntity_1.getStates)();
        if (states != null) {
            states.forEach(function (state) {
                stateField.addSelectOption({
                    value: String(state.id),
                    text: state.acronym
                });
            });
        }
        populateTaxRegistrationList(taxRegSublist, subsidiaryId);
    };
    exports.addTaxSubsRegCustomList = addTaxSubsRegCustomList;
    function populateTaxRegistrationList(sublist, subsidiaryId) {
        var taxRegistrations = (0, subsidiaryTaxSubstituteRegistrationEntity_1.getSubsidiaryTaxSubstituteRegistrations)(subsidiaryId);
        if (taxRegistrations != null) {
            taxRegistrations.forEach(function (taxRegistration, index) {
                sublist.setSublistValue({
                    id: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_STATE_FIELD_ID,
                    line: index,
                    value: String(taxRegistration.stateId)
                });
                sublist.setSublistValue({
                    id: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_TAX_REG_FIELD_ID,
                    line: index,
                    value: String(taxRegistration.taxRegistration)
                });
            });
        }
    }
    var setSubsidiaryTaxSubstituteRegCustListValues = function (context) {
        if (context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            var subsidiaryId = context.newRecord.getValue(subsidiary_1.SubsidiaryFields.Id);
            var currentTaxRegistrations = [];
            var listSize = context.newRecord.getLineCount({ sublistId: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_ID });
            for (var i = 0; i < listSize; i++) {
                var state = context.newRecord.getSublistValue({
                    sublistId: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_ID,
                    fieldId: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_STATE_FIELD_ID,
                    line: i
                });
                var taxRegistration = context.newRecord.getSublistValue({
                    sublistId: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_ID,
                    fieldId: constants_1.Constants.BRL_TAX_SUBS_REG_SUBLIST_TAX_REG_FIELD_ID,
                    line: i
                });
                currentTaxRegistrations.push({
                    id: "0",
                    subsidiaryId: subsidiaryId,
                    stateId: state,
                    taxRegistration: taxRegistration
                });
            }
            (0, subsidiaryTaxSubstituteRegistrationEntity_1.saveSubsidiaryTaxSubstituteRegistration)(subsidiaryId, currentTaxRegistrations);
        }
    };
    exports.setSubsidiaryTaxSubstituteRegCustListValues = setSubsidiaryTaxSubstituteRegCustListValues;
    var createInventoryAdjustmentAccountCustpageField = function (context) {
        if (context.type === context.UserEventType.EDIT) {
            var subsidiaryId = context.newRecord.getValue(subsidiary_1.SubsidiaryFields.Id);
            var custPageContext = {
                fieldId: subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount,
                custPageId: exports.InventoryAdjustmentAccountCustpage,
                help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_SUBSIDIARY_INVENTORY_ADJUSTMENT_ACCOUNT_HELP),
                isMandatory: false
            };
            (0, formUtilsLib_1.replaceByCustpage)(context.form, context.newRecord, custPageContext);
            var chartOfAccountsArray = (0, accountEntity_1.getSubsidiaryChartOfAccounts)(subsidiaryId);
            (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
                addBlankOption: true,
                array: fieldUtilsLib.sortFieldItemsBy(chartOfAccountsArray, "name", fieldUtilsLib.Sort.ASC),
                field: context.form.getField({ id: exports.InventoryAdjustmentAccountCustpage }),
                valueProperty: "id",
                textProperty: "name",
                selectedItem: ""
            });
        }
    };
    exports.createInventoryAdjustmentAccountCustpageField = createInventoryAdjustmentAccountCustpageField;
    var positionInventoryAdjustmentAccountField = function (context) {
        var inventoryAdjustmenttAccountCustpage = context.form.getField({ id: exports.InventoryAdjustmentAccountCustpage });
        var nextFieldId = context.type === context.UserEventType.VIEW ? subsidiary_1.SubsidiaryFields.EDocumentCategory : exports.EDocumentCategoryCustpage;
        if (inventoryAdjustmenttAccountCustpage) {
            context.form.insertField({
                field: inventoryAdjustmenttAccountCustpage,
                nextfield: nextFieldId
            });
            return;
        }
        var inventoryAdjustmenttAccountField = context.form.getField({ id: subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount });
        if (inventoryAdjustmenttAccountField) {
            context.form.insertField({
                field: inventoryAdjustmenttAccountField,
                nextfield: nextFieldId
            });
        }
    };
    exports.positionInventoryAdjustmentAccountField = positionInventoryAdjustmentAccountField;
    var positionImportsAccountField = function (context) {
        var nextFieldId = context.type === context.UserEventType.VIEW ? subsidiary_1.SubsidiaryFields.EDocumentCategory : exports.EDocumentCategoryCustpage;
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, nextFieldId, [subsidiary_1.SubsidiaryFields.ImportsAccount]);
    };
    exports.positionImportsAccountField = positionImportsAccountField;
    var setInventoryAdjustmentAccount = function (newRecord) {
        var inventoryAdjustmentAccountValue = newRecord.getValue(exports.InventoryAdjustmentAccountCustpage);
        newRecord.setValue({ fieldId: subsidiary_1.SubsidiaryFields.InventoryAdjustmentAccount, value: inventoryAdjustmentAccountValue });
    };
    exports.setInventoryAdjustmentAccount = setInventoryAdjustmentAccount;
});
