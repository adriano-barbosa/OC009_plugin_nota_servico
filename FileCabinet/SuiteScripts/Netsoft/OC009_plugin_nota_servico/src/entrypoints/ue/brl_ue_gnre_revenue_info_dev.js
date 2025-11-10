/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../entity/gnreRevenueInformationEntity", "../../translator/translator", "../../types/gnreRevenueInformation"], function (require, exports, translationKeys_1, gnreRevenueInformationEntity_1, translator_1, gnreRevenueInformation_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkForChanges = exports.checkForDuplicates = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
            (0, exports.checkForDuplicates)(context);
        }
        if (context.type === context.UserEventType.EDIT) {
            (0, exports.checkForChanges)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var checkForDuplicates = function (context) {
        var subsidiaryPreferId = context.newRecord.getValue({
            fieldId: gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences
        });
        var stateId = context.newRecord.getValue({
            fieldId: gnreRevenueInformation_1.GnreRevenueInformationFields.State
        });
        var revenueCodeId = context.newRecord.getValue({
            fieldId: gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode
        });
        var cfopCodeId = context.newRecord.getValue({
            fieldId: gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode
        });
        var revenueInfoList = (0, gnreRevenueInformationEntity_1.getRevenueInformationOfSubsidiaryPrefer)(subsidiaryPreferId);
        revenueInfoList.forEach(function (revenueInfoItem) {
            var checkState = revenueInfoItem.stateId == stateId;
            var checkRevenueCode = revenueInfoItem.revenueCodeId == revenueCodeId;
            var checkCfopCode = revenueInfoItem.cfopCodeId == cfopCodeId;
            if (checkState && checkRevenueCode && checkCfopCode) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_REV_INF_DUPLICATE_ERROR_MSG);
            }
        });
    };
    exports.checkForDuplicates = checkForDuplicates;
    var checkForChanges = function (context) {
        var changed = isFieldChanged(gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences, context) ||
            isFieldChanged(gnreRevenueInformation_1.GnreRevenueInformationFields.State, context) ||
            isFieldChanged(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode, context) ||
            isFieldChanged(gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode, context);
        if (changed) {
            (0, exports.checkForDuplicates)(context);
        }
    };
    exports.checkForChanges = checkForChanges;
    var isFieldChanged = function (fieldId, context) {
        var oldValue = context.oldRecord.getValue({
            fieldId: fieldId
        });
        var newValue = context.newRecord.getValue({
            fieldId: fieldId
        });
        return oldValue !== newValue;
    };
});
