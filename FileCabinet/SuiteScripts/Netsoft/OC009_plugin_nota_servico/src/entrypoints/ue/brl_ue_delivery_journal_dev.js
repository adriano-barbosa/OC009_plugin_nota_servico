/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../types/deliveryJournal", "../../types/transaction", "../../lib/formUtilsLib", "../../runtime/runtime"], function (require, exports, runtime_1, deliveryJournal_1, transaction_1, formUtilsLib_1, runtime_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [deliveryJournal_1.DeliveryJournalFields.CreatedFrom], true);
            (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionFields.CreatedFrom, transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration], true, context.form);
        }
    }
    exports.beforeLoad = beforeLoad;
});
