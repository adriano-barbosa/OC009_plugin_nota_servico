/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/ui/serverWidget", "../types/transaction"], function (require, exports, log, serverWidget_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.positionFieldsInOrderWhenReferenceFound = exports.createHiddenField = exports.createFieldGroup = exports.setFormFieldsDisabled = exports.disableApplySublistFields = exports.toggleCustBodyCustPageFieldVisibility = exports.populateFieldListOptionsFromArray = exports.positionSublistFieldsInOrder = exports.positionFieldsInOrder = exports.replaceByCustpage = exports.updateSublistFieldLabelIfExist = exports.updateDisplaySublistFieldsIfExist = exports.updateDisplayFieldsIfExist = exports.hideSublistFieldsIfExist = exports.hideFieldsIfExist = void 0;
    /**
     * This function hides a list of fields in a form:
     *
     * @param {Form} form Form that contains the fields
     * @param {string[]} fieldIds of field IDs to be hidden
     */
    var hideFieldsIfExist = function (form, fieldIds) {
        fieldIds.forEach(function (id) {
            var field = form.getField({
                id: id
            });
            if (field) {
                field.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
            }
        });
    };
    exports.hideFieldsIfExist = hideFieldsIfExist;
    /**
     * This function hides a list of fields in a form sublist:
     *
     * @param {Form} form Form that contains the fields
     * @param {string} sublistId Sublist ID
     * @param {string[]} fieldIds of field IDs to be hidden
     */
    var hideSublistFieldsIfExist = function (form, sublistId, fieldIds) {
        var sublist = form.getSublist({
            id: sublistId
        });
        if (sublist) {
            fieldIds.forEach(function (id) {
                var field = sublist.getField({
                    id: id
                });
                if (field) {
                    try {
                        field.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
                    }
                    catch (e) {
                        log.error("Could not hide sublist field", "Could not hide sublist ".concat(sublistId, " field ").concat(id));
                        log.error("Could not hide sublist field", JSON.stringify(e));
                    }
                }
            });
        }
    };
    exports.hideSublistFieldsIfExist = hideSublistFieldsIfExist;
    /**
     * This function updates a display list of fields:
     *
     * @param {Form} form Form that contains the fields
     * @param {string[]} fieldIds of field IDs to be hidden
     * @param {FieldDisplayType} displayType new display type for field
     */
    var updateDisplayFieldsIfExist = function (form, fieldIds, displayType) {
        fieldIds.forEach(function (id) {
            var field = form.getField({
                id: id
            });
            if (field) {
                field.updateDisplayType({ displayType: displayType });
            }
        });
    };
    exports.updateDisplayFieldsIfExist = updateDisplayFieldsIfExist;
    /**
     * This function updates a display list of fields in a form sublist:
     *
     * @param {Form} form Form that contains the fields
     * @param {string} sublistId Sublist ID
     * @param {string[]} fieldIds of field IDs to be hidden
     * @param {FieldDisplayType} displayType new display type for field
     */
    var updateDisplaySublistFieldsIfExist = function (form, sublistId, fieldIds, displayType) {
        var sublist = form.getSublist({
            id: sublistId
        });
        if (!sublist) {
            return;
        }
        fieldIds.forEach(function (id) {
            var field = sublist.getField({
                id: id
            });
            if (field) {
                try {
                    field.updateDisplayType({ displayType: displayType });
                }
                catch (e) {
                    log.error("Could not update sublist field display type", "Could not update sublist ".concat(sublistId, " field ").concat(id, " display type"));
                    log.error("Could not update sublist field display type", JSON.stringify(e));
                }
            }
        });
    };
    exports.updateDisplaySublistFieldsIfExist = updateDisplaySublistFieldsIfExist;
    var updateSublistFieldLabelIfExist = function (form, sublistId, fieldId, newLabel) {
        var sublist = form.getSublist({
            id: sublistId
        });
        if (!sublist) {
            return;
        }
        var field = sublist.getField({
            id: fieldId
        });
        if (field) {
            field.label = newLabel;
        }
    };
    exports.updateSublistFieldLabelIfExist = updateSublistFieldLabelIfExist;
    /**
     * This function substitutes a custbody dropdown with a custpage dropdown, giving the possibility to replace or filter the list options
     * If "replaceOptions" is specified, the list options are replaced and "filterOptions" is ignored.
     * If "filterOptions" is specified, the list options are filtered using the "filterOptions" function.
     * The "replaceOptions" takes precedence over "filterOptions".
     *
     * @param {Form} form The form to be manipulated
     * @param {Record} record Record from which the function will get the dropdown's selected value
     * @param {ReplaceByCustpageContext} creationContext Object with the necessary data to execute the substitution
     */
    var replaceByCustpage = function (form, record, creationContext) {
        var oldField = form.getField({ id: creationContext.fieldId });
        var newField = form.addField({
            id: creationContext.custPageId,
            label: creationContext.label || oldField.label,
            type: creationContext.fieldType || oldField.type
        });
        newField.setHelpText({
            help: creationContext.help
        });
        newField.isMandatory = creationContext.isMandatory;
        if (creationContext.fieldType === serverWidget_1.FieldType.SELECT || creationContext.fieldType === serverWidget_1.FieldType.MULTISELECT) {
            if (creationContext.addBlankOption) {
                newField.addSelectOption({
                    value: "",
                    text: ""
                });
            }
            var filteredOptions = void 0;
            if (creationContext.replaceOptions) {
                filteredOptions = creationContext.replaceOptions;
            }
            else if (creationContext.filterOptions) {
                filteredOptions = creationContext.filterOptions(oldField.getSelectOptions());
            }
            else {
                filteredOptions = oldField.getSelectOptions();
            }
            filteredOptions.forEach(function (option) {
                newField.addSelectOption({
                    value: option.value,
                    text: option.text,
                    isSelected: option.isSelected
                });
            });
        }
        if (creationContext.maxLength) {
            newField.maxLength = creationContext.maxLength;
        }
        var oldValue = record.getValue({ fieldId: creationContext.fieldId });
        newField.defaultValue = oldValue;
        form.insertField({
            field: newField,
            nextfield: creationContext.fieldId
        });
        (0, exports.hideFieldsIfExist)(form, [creationContext.fieldId]);
        return newField;
    };
    exports.replaceByCustpage = replaceByCustpage;
    /**
     * Positions fields before the reference field according to the fieldIds array order
     *
     * @param {Form} form Form that contains the fields to be positioned.
     * @param {string} referenceFieldId ID of the field that serves as the reference. All fields in fieldIds array will be positioned before the reference field.
     * @param {string[]} fieldIds Array containing the field IDs. The order of this array will determine the order the fields will be positioned in the form.
     * @param {boolean} placeReferenceFieldFirst Indicates if the reference field should be placed first in the form
     */
    var positionFieldsInOrder = function (form, referenceFieldId, fieldIds, placeReferenceFieldFirst) {
        if (placeReferenceFieldFirst === void 0) { placeReferenceFieldFirst = false; }
        var previousField = referenceFieldId;
        for (var i = fieldIds.length - 1; i >= 0; i--) {
            var field = form.getField({
                id: fieldIds[i]
            });
            if (field) {
                form.insertField({
                    field: field,
                    nextfield: previousField
                });
                previousField = fieldIds[i];
            }
        }
        if (placeReferenceFieldFirst) {
            var refField = form.getField({
                id: referenceFieldId
            });
            if (refField) {
                form.insertField({
                    field: refField,
                    nextfield: fieldIds[0]
                });
            }
        }
    };
    exports.positionFieldsInOrder = positionFieldsInOrder;
    /**
     * Positions sublist fields before the reference field according to the fieldIds array order
     *
     * @param {Form} form Form that contains the fields to be positioned.
     * @param {string} sublistId Form that contains the fields to be positioned.
     * @param {string} referenceFieldId ID of the field that serves as the reference. All fields in fieldIds array will be positioned before the reference field.
     * @param {string[]} fieldIds Array containing the field IDs. The order of this array will determine the order the fields will be positioned in the form.
     * @param {boolean} placeReferenceFieldFirst Indicates if the reference field should be placed first in the form
     */
    var positionSublistFieldsInOrder = function (form, sublistId, referenceFieldId, fieldIds, placeReferenceFieldFirst) {
        if (placeReferenceFieldFirst === void 0) { placeReferenceFieldFirst = false; }
        var sublist = form.getSublist({
            id: sublistId
        });
        if (sublist == null)
            return;
        var previousField = referenceFieldId;
        for (var i = fieldIds.length - 1; i >= 0; i--) {
            var field = sublist.getField({
                id: fieldIds[i]
            });
            if (field) {
                // @ts-ignore
                sublist.insertField({
                    field: field,
                    nextfield: previousField
                });
                previousField = fieldIds[i];
            }
        }
        if (placeReferenceFieldFirst) {
            var refField = sublist.getField({
                id: referenceFieldId
            });
            if (refField) {
                // @ts-ignore
                sublist.insertField({
                    field: refField,
                    nextfield: fieldIds[0]
                });
            }
        }
    };
    exports.positionSublistFieldsInOrder = positionSublistFieldsInOrder;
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
        if (context.field) {
            if (context.addBlankOption) {
                context.field.addSelectOption({
                    value: "",
                    text: ""
                });
            }
            if (context.array && context.array.length > 0) {
                context.array.forEach(function (item) {
                    var isSelected = item[context.valueProperty] == context.selectedItem;
                    context.field.addSelectOption({ value: item[context.valueProperty].toString(), text: item[context.textProperty], isSelected: isSelected });
                });
            }
        }
    };
    exports.populateFieldListOptionsFromArray = populateFieldListOptionsFromArray;
    var toggleCustBodyCustPageFieldVisibility = function (form, custPageFieldId, custBodyFieldId, showCustBodyField) {
        if (showCustBodyField === void 0) { showCustBodyField = true; }
        var custBodyVisibility = showCustBodyField ? serverWidget_1.FieldDisplayType.NORMAL : serverWidget_1.FieldDisplayType.HIDDEN;
        var custPageVisibility = showCustBodyField ? serverWidget_1.FieldDisplayType.HIDDEN : serverWidget_1.FieldDisplayType.NORMAL;
        var custBodyField = form.getField({ id: custBodyFieldId });
        if (custBodyField) {
            custBodyField.updateDisplayType({ displayType: custBodyVisibility });
        }
        var custPageField = form.getField({ id: custPageFieldId });
        if (custPageField) {
            custPageField.updateDisplayType({ displayType: custPageVisibility });
        }
    };
    exports.toggleCustBodyCustPageFieldVisibility = toggleCustBodyCustPageFieldVisibility;
    /**
     * Disables the "apply" and "amount" columns in a form
     * @param {Form} form The form to be manipulated.
     */
    var disableApplySublistFields = function (form) {
        var sublist = form.getSublist({ id: transaction_1.TransactionSublists.Apply });
        if (sublist) {
            var applyCheckboxField = sublist.getField({ id: transaction_1.TransactionApplySublistFields.Apply });
            applyCheckboxField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
            var paymentField = sublist.getField({ id: transaction_1.TransactionApplySublistFields.Amount });
            paymentField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
        }
    };
    exports.disableApplySublistFields = disableApplySublistFields;
    /**
     * Disables form field based on the input
     * @param {string[]} fieldIds The fields to be enabled/disabled
     * @param {boolean} isDisabled disable toggle
     * @param {Form} form The form to be manipulated.
     */
    var setFormFieldsDisabled = function (fieldIds, isDisabled, form) {
        if (!fieldIds)
            return;
        fieldIds.forEach(function (fieldId) {
            var field = form.getField({ id: fieldId });
            if (field) {
                if (isDisabled) {
                    field.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.DISABLED });
                }
                else {
                    field.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.NORMAL });
                }
            }
        });
    };
    exports.setFormFieldsDisabled = setFormFieldsDisabled;
    /**
     * Creates a field group in the form
     * @param {Form} form The form to be manipulated.
     * @param {string} fieldGroupId The id of the field group
     * @param {string} label the field group's label
     * @returns a field group
     */
    var createFieldGroup = function (form, fieldGroupId, label, tab) {
        var fieldGroup = form.addFieldGroup({
            id: fieldGroupId,
            label: label,
            tab: tab
        });
        fieldGroup.isCollapsed = false;
        fieldGroup.isCollapsible = false;
        fieldGroup.isSingleColumn = false;
        fieldGroup.isBorderHidden = false;
        return fieldGroup;
    };
    exports.createFieldGroup = createFieldGroup;
    /**
     * Creates a hidden field in the form
     * @param {Form} form The form to be manipulated.
     * @param {string} fieldId The id of the field
     * @param {string} label the field's label
     * @param {string} container the container that holds the field
     * @returns a hidden field
     */
    var createHiddenField = function (form, fieldId, label, container) {
        var hiddenField = form.addField({
            id: fieldId,
            label: label,
            container: container,
            type: serverWidget_1.FieldType.HELP
        });
        hiddenField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        return hiddenField;
    };
    exports.createHiddenField = createHiddenField;
    /**
     * Positions fields before a some reference field according to the fieldIds array order
     *
     * @param {Form} form Form that contains the fields to be positioned.
     * @param {string[]} referenceFieldsId Array containing the ID of the fields that serves as the reference. All fields in fieldIds array will be positioned before a some reference field.
     * @param {string[]} fieldIds Array containing the field IDs. The order of this array will determine the order the fields will be positioned in the form.
     * @param {boolean} placeReferenceFieldFirst Indicates if the reference field should be placed first in the form
     */
    var positionFieldsInOrderWhenReferenceFound = function (form, referenceFieldsId, fieldIds, placeReferenceFieldFirst) {
        if (placeReferenceFieldFirst === void 0) { placeReferenceFieldFirst = false; }
        var referenceFieldId = null;
        for (var _i = 0, referenceFieldsId_1 = referenceFieldsId; _i < referenceFieldsId_1.length; _i++) {
            var refFieldId = referenceFieldsId_1[_i];
            var refField = form.getField({
                id: refFieldId
            });
            if (refField) {
                referenceFieldId = refFieldId;
                break;
            }
        }
        if (referenceFieldId)
            (0, exports.positionFieldsInOrder)(form, referenceFieldId, fieldIds, placeReferenceFieldFirst);
    };
    exports.positionFieldsInOrderWhenReferenceFound = positionFieldsInOrderWhenReferenceFound;
});
