/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../lib/fieldUtilsLib", "../../types/taxType"], function (require, exports, fieldUtilsLib_1, taxType_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === taxType_1.TaxTypeFields.isWithHolding) {
            var isDisabled = !context.currentRecord.getValue(taxType_1.TaxTypeFields.isWithHolding);
            (0, fieldUtilsLib_1.setFieldsDisabled)([taxType_1.TaxTypeFields.SplitTaxAmount], isDisabled, context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
});
