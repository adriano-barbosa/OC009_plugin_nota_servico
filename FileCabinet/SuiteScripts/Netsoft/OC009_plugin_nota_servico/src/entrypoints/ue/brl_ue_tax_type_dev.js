/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../lib/formUtilsLib", "../../types/taxType"], function (require, exports, runtime_1, runtime_2, formUtilsLib_1, taxType_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setVisibility = exports.setFieldDisabledWhenTaxAddedToTotal = exports.positionFields = exports.beforeLoad = void 0;
    var beforeLoad = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.positionFields)(context.form);
            if (context.type == context.UserEventType.CREATE) {
                (0, exports.setFieldDisabledWhenTaxAddedToTotal)(context.form, context.newRecord);
            }
            else {
                (0, exports.setVisibility)(context.form, context.newRecord);
            }
        }
    };
    exports.beforeLoad = beforeLoad;
    var positionFields = function (form) {
        (0, formUtilsLib_1.positionFieldsInOrder)(form, taxType_1.TaxTypeFields.TaxInNetAmount, [taxType_1.TaxTypeFields.SplitTaxAmount]);
    };
    exports.positionFields = positionFields;
    var setFieldDisabledWhenTaxAddedToTotal = function (form, newRecord) {
        var isDoesNotAddToTotalChecked = newRecord.getValue({ fieldId: taxType_1.TaxTypeFields.isWithHolding });
        var disableField = !isDoesNotAddToTotalChecked;
        (0, formUtilsLib_1.setFormFieldsDisabled)([taxType_1.TaxTypeFields.SplitTaxAmount], disableField, form);
    };
    exports.setFieldDisabledWhenTaxAddedToTotal = setFieldDisabledWhenTaxAddedToTotal;
    var setVisibility = function (form, newRecord) {
        var isDoesNotAddToTotalChecked = newRecord.getValue({ fieldId: taxType_1.TaxTypeFields.isWithHolding });
        var hideSplitTaxAmount = !isDoesNotAddToTotalChecked;
        if (hideSplitTaxAmount) {
            (0, formUtilsLib_1.hideFieldsIfExist)(form, [taxType_1.TaxTypeFields.SplitTaxAmount]);
        }
    };
    exports.setVisibility = setVisibility;
});
