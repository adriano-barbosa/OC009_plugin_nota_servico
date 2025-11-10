/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../dao/gnreRevenueInformationDAO", "../translator/translator", "../types/gnreRevenueInformation", "../types/gnreSubsidiaryPreferences"], function (require, exports, translationKeys_1, gnreRevenueInformationDAO_1, translator_1, gnreRevenueInformation_1, gnreSubsidiaryPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRevenueInfoValuesFromSublist = exports.convertToMapId = exports.doesRevenueMapHaveDuplicates = exports.saveRevenueInformationValues = exports.removeRevenueInformation = exports.modifyRevenueInformation = exports.addRevenueInformation = exports.getRevenueInformationOfSubsidiaryPrefer = void 0;
    var getRevenueInformationOfSubsidiaryPrefer = function (subsidiaryPreferId) {
        return (0, gnreRevenueInformationDAO_1.queryRevenueInformationForSubsidiaryPreference)(subsidiaryPreferId);
    };
    exports.getRevenueInformationOfSubsidiaryPrefer = getRevenueInformationOfSubsidiaryPrefer;
    var addRevenueInformation = function (revenueInformation) {
        (0, gnreRevenueInformationDAO_1.createRevenueInformation)(buildRecordFieldValue(revenueInformation), true);
    };
    exports.addRevenueInformation = addRevenueInformation;
    var modifyRevenueInformation = function (revenueInformation) {
        (0, gnreRevenueInformationDAO_1.editRevenueInformation)(revenueInformation.id, buildRecordFieldValue(revenueInformation));
    };
    exports.modifyRevenueInformation = modifyRevenueInformation;
    var removeRevenueInformation = function (id) {
        (0, gnreRevenueInformationDAO_1.deleteRevenueInformation)(id);
    };
    exports.removeRevenueInformation = removeRevenueInformation;
    var saveRevenueInformationValues = function (subsidiaryPreferId, newRevenueInfoList) {
        var currentRevenueInfoMap = (0, exports.convertToMapId)(newRevenueInfoList);
        var existingRevenueInfo = (0, gnreRevenueInformationDAO_1.queryRevenueInformationForSubsidiaryPreference)(subsidiaryPreferId);
        var existingRevenueInfoMap = (0, exports.convertToMapId)(existingRevenueInfo);
        if ((0, exports.doesRevenueMapHaveDuplicates)(currentRevenueInfoMap)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.GNRE_REV_INF_DUPLICATE_ERROR_MSG);
        }
        existingRevenueInfo.forEach(function (existingItem) {
            if (currentRevenueInfoMap[existingItem.id] == null) {
                (0, exports.removeRevenueInformation)(existingItem.id);
            }
        });
        newRevenueInfoList.forEach(function (newItem) {
            var existingItem = existingRevenueInfoMap[newItem.id];
            if (existingItem) {
                if (isDifferent(existingItem, newItem)) {
                    (0, exports.modifyRevenueInformation)(newItem);
                }
            }
            else {
                (0, exports.addRevenueInformation)(newItem);
            }
        });
    };
    exports.saveRevenueInformationValues = saveRevenueInformationValues;
    var doesRevenueMapHaveDuplicates = function (revenueInfoMap) {
        var countEqual = 0;
        Object.keys(revenueInfoMap).forEach(function (key) {
            for (var nestedKey in revenueInfoMap) {
                if (key !== nestedKey) {
                    var checkState = revenueInfoMap[key].stateId === revenueInfoMap[nestedKey].stateId;
                    var checkRevCode = revenueInfoMap[key].revenueCodeId === revenueInfoMap[nestedKey].revenueCodeId;
                    var checkCfopCode = revenueInfoMap[key].cfopCodeId === revenueInfoMap[nestedKey].cfopCodeId;
                    var checkId = areDifferentOrBothEmpty(revenueInfoMap[key].id, revenueInfoMap[nestedKey].id);
                    if (checkState && checkRevCode && checkCfopCode && checkId) {
                        countEqual++;
                    }
                }
            }
        });
        return countEqual > 1;
    };
    exports.doesRevenueMapHaveDuplicates = doesRevenueMapHaveDuplicates;
    var convertToMapId = function (list) {
        var resultMap = {};
        var countNewItem = 0;
        list.forEach(function (item) {
            var itemId = item.id ? item.id : "new-".concat(++countNewItem);
            resultMap[itemId] = item;
        });
        return resultMap;
    };
    exports.convertToMapId = convertToMapId;
    var getRevenueInfoValuesFromSublist = function (record, subsidiaryPreferencesId, addCurrentValues) {
        if (addCurrentValues === void 0) { addCurrentValues = false; }
        var revenueInformationValues = [];
        var listSize = record.getLineCount({
            sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID
        });
        for (var i = 0; i < listSize; i++) {
            revenueInformationValues.push({
                subsidiaryPreferencesId: subsidiaryPreferencesId,
                id: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_ID_FIELD,
                    line: i
                }),
                stateId: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_STATE_FIELD_ID,
                    line: i
                }),
                revenueCodeId: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID,
                    line: i
                }),
                revenueBeakdownId: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID,
                    line: i
                }),
                productCodeId: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID,
                    line: i
                }),
                cfopCodeId: record.getSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID,
                    line: i
                }),
            });
        }
        if (addCurrentValues) {
            revenueInformationValues.push({
                subsidiaryPreferencesId: subsidiaryPreferencesId,
                id: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_ID_FIELD
                }),
                stateId: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_STATE_FIELD_ID
                }),
                revenueCodeId: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_CODE_FIELD_ID
                }),
                revenueBeakdownId: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_REV_BREAKDOWN_CODE_FIELD_ID
                }),
                productCodeId: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_PRODUCT_CODE_FIELD_ID,
                }),
                cfopCodeId: record.getCurrentSublistValue({
                    sublistId: gnreSubsidiaryPreferences_1.BRL_GNRE_REVENUE_INFO_SUBLIST_ID,
                    fieldId: gnreSubsidiaryPreferences_1.BRL_GNRE_REV_INF_CFOP_CODE_FIELD_ID
                })
            });
        }
        return revenueInformationValues;
    };
    exports.getRevenueInfoValuesFromSublist = getRevenueInfoValuesFromSublist;
    var isDifferent = function (oldRecord, newRecord) {
        if (!!oldRecord && !!newRecord) {
            for (var key in oldRecord) {
                if (oldRecord[key] !== newRecord[key]) {
                    return true;
                }
            }
        }
        return false;
    };
    var buildRecordFieldValue = function (revenueInformation) {
        return [
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences, value: revenueInformation.subsidiaryPreferencesId },
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.State, value: revenueInformation.stateId },
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode, value: revenueInformation.revenueCodeId },
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueBreakdown, value: revenueInformation.revenueBeakdownId },
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.ProductCode, value: revenueInformation.productCodeId },
            { id: gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode, value: revenueInformation.cfopCodeId }
        ];
    };
    var areDifferentOrBothEmpty = function (value1, value2) {
        return value1 !== value2 || (value1 === "" && value2 === "");
    };
});
