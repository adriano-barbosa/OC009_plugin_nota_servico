/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../lib/transactionClientLib", "../../translator/translator"], function (require, exports, transaction_1, transactionClientLib_1, translator_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fieldChanged = exports.saveRecord = void 0;
    function saveRecord(context) {
        var paymentMethodValue = context.currentRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.PaymentMethod });
        if (paymentMethodValue) {
            var evaluateBarcode = (0, transactionClientLib_1.evaluateBarCodeNumber)(context.currentRecord);
            if (!evaluateBarcode.valid) {
                alert((0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey));
                return false;
            }
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    function fieldChanged(context) {
        if (context.fieldId === transaction_1.TransactionCnabPaymentFields.PaymentMethod) {
            context.currentRecord.setValue({ fieldId: transaction_1.TransactionCnabPaymentFields.BarCode, value: "" });
        }
    }
    exports.fieldChanged = fieldChanged;
});
