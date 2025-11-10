/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../entity/gnreRevenueBreakdownEntity", "../../entity/gnreRevenueInformationEntity", "../../translator/translator", "../../entity/gnreSubsidiaryPreferencesEntity", "../../types/gnreSubsidiaryPreferences"], function (require, exports, translationKeys_1, gnreRevenueBreakdownEntity_1, gnreRevenueInformationEntity_1, translator_1, gnreSubsidiaryPreferencesEntity_1, gnreSubsidiaryPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = exports.fieldChanged = exports.validateLine = void 0;
    function validateLine(context) {
        if (context.sublistId === gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID) {
            var subsidiaryPreferencesId = context.currentRecord.getValue(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id);
            var revenueInfoValues = (0, gnreRevenueInformationEntity_1.getRevenueInfoValuesFromSublist)(context.currentRecord, subsidiaryPreferencesId, true);
            var revenueInfoMap = (0, gnreRevenueInformationEntity_1.convertToMapId)(revenueInfoValues);
            if ((0, gnreRevenueInformationEntity_1.doesRevenueMapHaveDuplicates)(revenueInfoMap)) {
                var subsidiaryName = context.currentRecord.getText({ fieldId: gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary });
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_ALREADY_HAS_GNRE_ERROR_MSG, [subsidiaryName]));
                return false;
            }
        }
        return true;
    }
    exports.validateLine = validateLine;
    function fieldChanged(context) {
        if (context.fieldId === gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID) {
            var revenueBeakdownId = context.currentRecord.getCurrentSublistValue({
                sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID
            });
            if (revenueBeakdownId) {
                var revenueBreakdown = (0, gnreRevenueBreakdownEntity_1.getRevenueBreakdown)(revenueBeakdownId);
                if (revenueBreakdown) {
                    context.currentRecord.setCurrentSublistValue({
                        sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                        fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID,
                        value: revenueBreakdown.name
                    });
                }
            }
            else {
                context.currentRecord.setCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_DESC_FIELD_ID,
                    value: ""
                });
            }
        }
    }
    exports.fieldChanged = fieldChanged;
    function saveRecord(context) {
        var subsidiaryId = context.currentRecord.getValue({ fieldId: gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary });
        var subsidiaryName = context.currentRecord.getText({ fieldId: gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary });
        var gnreSubsidiaryPreferences = (0, gnreSubsidiaryPreferencesEntity_1.getGnreSubsidiaryPreferencesBySubsidiaryId)(subsidiaryId);
        if (gnreSubsidiaryPreferences && gnreSubsidiaryPreferences.id != context.currentRecord.id) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_SUBSIDIARY_PREFERENCES_ALREADY_HAS_GNRE_ERROR_MSG, [subsidiaryName]));
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
});
