/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "N/ui/serverWidget", "../../lib/formUtilsLib", "../../entity/gnreRevenueCodeEntity", "../../entity/gnreRevenueBreakdownEntity", "../../entity/cfopEntity", "../../entity/gnreRevenueInformationEntity", "../../entity/brazilStateEntity", "../../lib/fieldUtilsLib", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/gnreRevenueInformation", "../../types/gnreSubsidiaryPreferences", "../../entity/gnreProductCodeEntity"], function (require, exports, runtime_1, runtime_2, translator_1, translationKeys_1, serverWidget_1, formUtilsLib_1, gnreRevenueCodeEntity_1, gnreRevenueBreakdownEntity_1, cfopEntity_1, gnreRevenueInformationEntity_1, brazilStateEntity_1, fieldUtilsLib_1, gnreSubsidiaryPreferencesEntity_1, gnreRevenueInformation_1, gnreSubsidiaryPreferences_1, gnreProductCodeEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateIfSubsidiaryIsDuplicated = exports.setRevenueInfoCustomListValues = exports.addRevenueInfoCustomList = exports.beforeLoad = exports.beforeSubmit = void 0;
    var BRL_TAB_GNRE_REV_INFO_ID = "custpage_brl_gnre_rev_info_tab";
    function beforeSubmit(context) {
        (0, exports.validateIfSubsidiaryIsDuplicated)(context);
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
                (0, exports.setRevenueInfoCustomListValues)(context);
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type !== context.UserEventType.CREATE && context.type !== context.UserEventType.COPY) {
                (0, exports.addRevenueInfoCustomList)(context);
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    var addRevenueInfoCustomList = function (context) {
        var subsidiaryPreferId = context.newRecord.getValue(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id);
        context.form.addTab({
            id: BRL_TAB_GNRE_REV_INFO_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAB_GNRE_REV_INFO_ID)
        });
        var revenueInfoSublist = context.form.addSublist({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
            label: (0, translator_1.translate)(gnreRevenueInformation_1.GnreRevenueInformationRecordType),
            type: serverWidget_1.SublistType.INLINEEDITOR,
            tab: BRL_TAB_GNRE_REV_INFO_ID
        });
        var idField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_ID_FIELD,
            label: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_ID_FIELD,
            type: serverWidget_1.FieldType.TEXT
        });
        idField.updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.HIDDEN
        }).defaultValue = null;
        var stateField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_STATE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_STATE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        stateField.isMandatory = true;
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: stateField,
            addBlankOption: true,
            array: (0, fieldUtilsLib_1.sortFieldItemsBy)((0, brazilStateEntity_1.getStates)(), "acronym"),
            selectedItem: null,
            textProperty: "acronym",
            valueProperty: "id"
        });
        var revCodeField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        revCodeField.isMandatory = true;
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: revCodeField,
            addBlankOption: true,
            array: (0, gnreRevenueCodeEntity_1.getAllRevenueCode)(),
            selectedItem: null,
            textProperty: "name",
            valueProperty: "id"
        });
        var revBreakdownCodeField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: revBreakdownCodeField,
            addBlankOption: true,
            array: (0, gnreRevenueBreakdownEntity_1.getAllRevenueBreakdown)(),
            selectedItem: null,
            textProperty: "code",
            valueProperty: "id"
        });
        var revBreakdownDescField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID),
            type: serverWidget_1.FieldType.TEXT
        });
        revBreakdownDescField.updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.DISABLED
        });
        var productCodeField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: productCodeField,
            addBlankOption: true,
            array: (0, gnreProductCodeEntity_1.getAllGnreProductCodesSorted)(),
            selectedItem: null,
            textProperty: "name",
            valueProperty: "id"
        });
        var cfopCodeField = revenueInfoSublist.addField({
            id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID),
            type: serverWidget_1.FieldType.SELECT
        });
        cfopCodeField.isMandatory = true;
        (0, formUtilsLib_1.populateFieldListOptionsFromArray)({
            field: cfopCodeField,
            addBlankOption: true,
            array: (0, cfopEntity_1.getAllCfopsSorted)(),
            selectedItem: null,
            textProperty: "name",
            valueProperty: "id"
        });
        populateRevenueInfoList(revenueInfoSublist, subsidiaryPreferId);
    };
    exports.addRevenueInfoCustomList = addRevenueInfoCustomList;
    var populateRevenueInfoList = function (sublist, subsidiaryPreferId) {
        var revenueInformationsList = (0, gnreRevenueInformationEntity_1.getRevenueInformationOfSubsidiaryPrefer)(subsidiaryPreferId);
        revenueInformationsList.forEach(function (revenueInformationItem, index) {
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_ID_FIELD,
                value: String(revenueInformationItem.id),
                line: index
            });
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_STATE_FIELD_ID,
                value: String(revenueInformationItem.stateId),
                line: index
            });
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID,
                value: String(revenueInformationItem.revenueCodeId),
                line: index
            });
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID,
                value: String(revenueInformationItem.revenueBeakdownId),
                line: index
            });
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID,
                value: String(revenueInformationItem.revenueBeakdownDescription),
                line: index
            });
            if (revenueInformationItem.productCodeId) {
                sublist.setSublistValue({
                    id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID,
                    value: revenueInformationItem.productCodeId,
                    line: index
                });
            }
            sublist.setSublistValue({
                id: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID,
                value: String(revenueInformationItem.cfopCodeId),
                line: index
            });
        });
    };
    var setRevenueInfoCustomListValues = function (context) {
        var subsidiaryPreferencesId = context.newRecord.getValue(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id);
        var revenueInfoValues = (0, gnreRevenueInformationEntity_1.getRevenueInfoValuesFromSublist)(context.newRecord, subsidiaryPreferencesId);
        (0, gnreRevenueInformationEntity_1.saveRevenueInformationValues)(subsidiaryPreferencesId, revenueInfoValues);
    };
    exports.setRevenueInfoCustomListValues = setRevenueInfoCustomListValues;
    var validateIfSubsidiaryIsDuplicated = function (context) {
        if (context.type == context.UserEventType.CREATE ||
            context.type == context.UserEventType.EDIT ||
            context.type == context.UserEventType.XEDIT ||
            context.type == context.UserEventType.COPY) {
            var subsidiaryId = context.newRecord.getValue({ fieldId: gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary });
            var gnreSubsidiaryPreferences = (0, gnreSubsidiaryPreferencesEntity_1.getGnreSubsidiaryPreferencesBySubsidiaryId)(subsidiaryId);
            if (gnreSubsidiaryPreferences && gnreSubsidiaryPreferences.id != context.newRecord.id) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_ALREADY_HAS_GNRE_ERROR_MSG, [gnreSubsidiaryPreferences.subsidiaryName]);
            }
        }
    };
    exports.validateIfSubsidiaryIsDuplicated = validateIfSubsidiaryIsDuplicated;
});
