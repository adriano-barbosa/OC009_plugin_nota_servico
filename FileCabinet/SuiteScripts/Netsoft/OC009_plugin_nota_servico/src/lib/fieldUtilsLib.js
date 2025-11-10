/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseBooleanFieldValue = exports.sortFieldItemsBy = exports.populateFieldListOptionsFromArray = exports.copyValueFromOneFieldToAnotherText = exports.copyValueFromOneFieldToAnother = exports.setFieldsAsNull = exports.setFieldsMandatory = exports.setFieldsDisabled = exports.setFieldsBlank = exports.clearList = exports.BooleanValues = exports.Sort = exports.DisplayType = exports.FieldType = void 0;
    var FieldType;
    (function (FieldType) {
        FieldType["ListRecord"] = "SELECT";
        FieldType["FreeFormText"] = "TEXT";
        FieldType["Document"] = "DOCUMENT";
        FieldType["IntegerNumber"] = "INTEGER";
        FieldType["Float"] = "FLOAT";
        FieldType["Percent"] = "PERCENT";
        FieldType["Currency"] = "CURRENCY";
    })(FieldType = exports.FieldType || (exports.FieldType = {}));
    var DisplayType;
    (function (DisplayType) {
        DisplayType["Hidden"] = "HIDDEN";
        DisplayType["Disabled"] = "LOCKED";
    })(DisplayType = exports.DisplayType || (exports.DisplayType = {}));
    var Sort;
    (function (Sort) {
        Sort[Sort["ASC"] = 0] = "ASC";
        Sort[Sort["DESC"] = 1] = "DESC";
    })(Sort = exports.Sort || (exports.Sort = {}));
    var BooleanValues;
    (function (BooleanValues) {
        BooleanValues["True"] = "T";
        BooleanValues["False"] = "F";
    })(BooleanValues = exports.BooleanValues || (exports.BooleanValues = {}));
    /**
     * This function removes all select options from a list and inserts one 'empty' option:
     *
     * @param {Field} listField The field that contains the list to be cleared.
     */
    var clearList = function (listField) {
        if (listField == null)
            return null;
        var oldOptions = listField.getSelectOptions();
        oldOptions.forEach(function (option) {
            listField.removeSelectOption({ value: option.value });
        });
        listField.insertSelectOption({ value: "", text: "" });
    };
    exports.clearList = clearList;
    /**
     * Set field value in fields array to blank
     *
     * @param {Record} record The record holding the fields to be set as blank
     * @param {string[]} fields An array of field IDs to be set as blank
     * @param {boolean} ignoreFieldChange If set to true, the field change and the secondary event is ignored. By default, this value is false.
     */
    var setFieldsBlank = function (record, fields, ignoreFieldChange) {
        if (ignoreFieldChange === void 0) { ignoreFieldChange = false; }
        if (fields && fields.length > 0) {
            for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
                var field = fields_1[_i];
                record.setValue({
                    fieldId: field,
                    value: "",
                    ignoreFieldChange: ignoreFieldChange
                });
            }
        }
    };
    exports.setFieldsBlank = setFieldsBlank;
    var setFieldsDisabled = function (fieldIds, isDisabled, currentRecord) {
        if (!fieldIds)
            return;
        fieldIds.forEach(function (fieldId) {
            var field = currentRecord.getField({ fieldId: fieldId });
            if (field) {
                field.isDisabled = isDisabled;
            }
        });
    };
    exports.setFieldsDisabled = setFieldsDisabled;
    var setFieldsMandatory = function (fieldIds, isMandatory, currentRecord) {
        if (!fieldIds)
            return;
        fieldIds.forEach(function (fieldId) {
            var field = currentRecord.getField({ fieldId: fieldId });
            if (field) {
                field.isMandatory = isMandatory;
            }
        });
    };
    exports.setFieldsMandatory = setFieldsMandatory;
    var setFieldsAsNull = function (record, fieldIds) {
        fieldIds.forEach(function (fieldId) {
            var field = record.getField({ fieldId: fieldId });
            if (field) {
                record.setValue({ fieldId: fieldId, value: null });
            }
        });
    };
    exports.setFieldsAsNull = setFieldsAsNull;
    /**
     * Sets a record field value using the value from another field
     * @param {Record} record
     * @param {string} sourceFieldId
     * @param {string} destinationFieldId
     * @param {boolean} ignoreFieldChange
     */
    var copyValueFromOneFieldToAnother = function (record, sourceFieldId, destinationFieldId, ignoreFieldChange, formatFunction) {
        if (ignoreFieldChange === void 0) { ignoreFieldChange = true; }
        var sourceFieldValue = record.getValue({
            fieldId: sourceFieldId
        });
        if (formatFunction && sourceFieldValue) {
            sourceFieldValue = formatFunction(sourceFieldValue);
        }
        record.setValue({
            fieldId: destinationFieldId,
            value: sourceFieldValue,
            ignoreFieldChange: ignoreFieldChange
        });
    };
    exports.copyValueFromOneFieldToAnother = copyValueFromOneFieldToAnother;
    /**
     * Sets a record field text value using the text value from another field
     * @param {Record} record
     * @param {string} sourceFieldId
     * @param {string} destinationFieldId
     * @param {boolean} ignoreFieldChange
     */
    var copyValueFromOneFieldToAnotherText = function (record, sourceFieldId, destinationFieldId, ignoreFieldChange) {
        if (ignoreFieldChange === void 0) { ignoreFieldChange = true; }
        var sourceFieldText = record.getText({
            fieldId: sourceFieldId
        });
        record.setValue({
            fieldId: destinationFieldId,
            value: sourceFieldText,
            ignoreFieldChange: ignoreFieldChange
        });
    };
    exports.copyValueFromOneFieldToAnotherText = copyValueFromOneFieldToAnotherText;
    /**
     * Adds the select options from an input array.
     * Adds a blank option by default.
     * @param {Field} context.field The field list where the select options will be inserted into.
     * @param {any[]} context.array The array to be used as input for adding the select options to the field.
     * @param {any} context.selectedItem The value of the selected item. This adds 'IsSelected: true' to the select option.
     * @param {string} context.textProperty The property name in the array that holds the text for the select option.
     * @param {string} context.valueProperty The property name in the array that holds the value for the select option.
     * @param {boolean} context.addBlankOption Adds a blank option. Default is true.
     */
    var populateFieldListOptionsFromArray = function (context) {
        var _a;
        if (context.field) {
            if (context.addBlankOption) {
                context.field.insertSelectOption({
                    value: "",
                    text: ""
                });
            }
            (_a = context.array) === null || _a === void 0 ? void 0 : _a.forEach(function (item) {
                var isSelected = item[context.valueProperty] == context.selectedItem;
                context.field.insertSelectOption({ value: item[context.valueProperty].toString(), text: item[context.textProperty], isSelected: isSelected });
            });
        }
    };
    exports.populateFieldListOptionsFromArray = populateFieldListOptionsFromArray;
    function sortFieldItemsBy(query, fieldName, order) {
        var _a;
        if (order === void 0) { order = Sort.ASC; }
        var sortMap = (_a = {},
            _a[Sort.ASC] = 1,
            _a[Sort.DESC] = -1,
            _a);
        if (query) {
            query.sort(function (a, b) {
                if (a[fieldName] < b[fieldName])
                    return sortMap[order] * -1;
                if (a[fieldName] > b[fieldName])
                    return sortMap[order] * 1;
                return 0;
            });
        }
        return query;
    }
    exports.sortFieldItemsBy = sortFieldItemsBy;
    function parseBooleanFieldValue(field) {
        if (!field) {
            return false;
        }
        var stringValue = field.toString();
        return stringValue.substr(0, 1).toUpperCase() == BooleanValues.True;
    }
    exports.parseBooleanFieldValue = parseBooleanFieldValue;
});
