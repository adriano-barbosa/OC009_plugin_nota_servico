/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "N/ui/serverWidget", "../const/constants", "./dao", "../../src/lib/translationSublistLib", "../translator/translator", "../types/customField", "../types/otherSublistField"], function (require, exports, record, serverWidget, constants_1, dao_1, translationSublistLib_1, translator_1, customField_1, otherSublistField_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryOtherSublistFieldsIds = exports.setOtherSublitFieldData = exports.updateOtherSublistField = exports.createOtherSublistField = void 0;
    function createOtherSublistField(otherSublistField) {
        var otherSublistFieldNewRecord = record.create({
            type: otherSublistField_1.OtherSublistFieldRecordType,
            isDynamic: true
        });
        otherSublistFieldNewRecord = setOtherSublitFieldData(otherSublistFieldNewRecord, otherSublistField);
        return otherSublistFieldNewRecord.save();
    }
    exports.createOtherSublistField = createOtherSublistField;
    function updateOtherSublistField(otherSublistField, fieldInternalId) {
        var otherSublistFieldNewRecord = record.load({
            type: otherSublistField_1.OtherSublistFieldRecordType,
            id: fieldInternalId,
            isDynamic: true
        });
        otherSublistFieldNewRecord = setOtherSublitFieldData(otherSublistFieldNewRecord, otherSublistField);
        return otherSublistFieldNewRecord.save();
    }
    exports.updateOtherSublistField = updateOtherSublistField;
    function setOtherSublitFieldData(otherSublistFieldNewRecord, otherSublistField) {
        otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.RecordType, value: otherSublistField.recordType });
        otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.Label, value: (0, translator_1.translate)(otherSublistField.labelTranslationKey) });
        otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.ScriptId, value: otherSublistField.scriptId });
        otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.FieldType, value: otherSublistField.fieldType });
        otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.ApplicationId, value: constants_1.Constants.SUITEAPP_ID });
        if (otherSublistField.selectRecordType) {
            otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.SelectRecordType, value: otherSublistField.selectRecordType });
        }
        if (otherSublistField.displayType) {
            otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.DisplayType, value: otherSublistField.displayType });
        }
        else {
            otherSublistFieldNewRecord.setValue({ fieldId: otherSublistField_1.OtherSublistFieldFields.DisplayType, value: serverWidget.FieldDisplayType.NORMAL });
        }
        (0, translationSublistLib_1.fillTranslationsSublist)(otherSublistFieldNewRecord, [
            {
                fieldId: translationSublistLib_1.TranslationSublistColumns.Label,
                translationKey: otherSublistField.labelTranslationKey
            }
        ]);
        fillFiltersSublist(otherSublistFieldNewRecord, otherSublistField.filters);
        return otherSublistFieldNewRecord;
    }
    exports.setOtherSublitFieldData = setOtherSublitFieldData;
    function queryOtherSublistFieldsIds(scriptId) {
        if (scriptId == null || scriptId.length === 0)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(otherSublistField_1.OtherSublistFieldFields.InternalId, ",\n            ").concat(otherSublistField_1.OtherSublistFieldFields.ScriptId, "\n        FROM ").concat(customField_1.CustomFieldTable, "\n        WHERE ").concat(otherSublistField_1.OtherSublistFieldFields.ScriptId, " IN ('").concat(scriptId.join("','"), "')\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult.map(function (result) {
                return {
                    id: result[otherSublistField_1.OtherSublistFieldFields.InternalId],
                    scriptId: result[otherSublistField_1.OtherSublistFieldFields.ScriptId]
                };
            });
        }
        return null;
    }
    exports.queryOtherSublistFieldsIds = queryOtherSublistFieldsIds;
    function fillFiltersSublist(otherSublistFieldNewRecord, filters) {
        if (filters && filters.length > 0) {
            filters.forEach(function (filter, index) {
                otherSublistFieldNewRecord.selectLine({ line: index, sublistId: otherSublistField_1.CustomFieldFilterRecordType });
                otherSublistFieldNewRecord.setCurrentSublistValue({
                    fieldId: otherSublistField_1.CustomFieldFilter.FieldFilter,
                    value: filter.fieldFilter,
                    sublistId: otherSublistField_1.CustomFieldFilterRecordType
                });
                otherSublistFieldNewRecord.setCurrentSublistValue({
                    fieldId: otherSublistField_1.CustomFieldFilter.CompareType,
                    value: filter.compareType,
                    sublistId: otherSublistField_1.CustomFieldFilterRecordType
                });
                otherSublistFieldNewRecord.setCurrentSublistValue({
                    fieldId: otherSublistField_1.CustomFieldFilter.CompareField,
                    value: filter.compareField,
                    sublistId: otherSublistField_1.CustomFieldFilterRecordType
                });
                otherSublistFieldNewRecord.commitLine({ sublistId: otherSublistField_1.CustomFieldFilterRecordType });
            });
        }
    }
});
