/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../runtime/runtime", "N/runtime", "../../lib/transactionUserEventLib", "../../lib/transactionClientLib", "../../translator/translator", "../../lib/formUtilsLib", "../../types/transaction"], function (require, exports, runtime_1, runtime_2, transactionUserEventLib_1, transactionClientLib_1, translator_1, formUtilsLib_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_1.Runtime.getExecutionContext() === runtime_2.ContextType.USER_INTERFACE) {
            (0, transactionUserEventLib_1.positionCnabPaymentFieldsInOrder)(context);
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.BankingInformation]);
        }
        if (context.type === context.UserEventType.COPY) {
            (0, transactionUserEventLib_1.setCnabPaymentFieldsDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var evaluateBarcode = (0, transactionClientLib_1.evaluateBarCodeNumber)(context.newRecord);
            if (!evaluateBarcode.valid) {
                throw (0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey);
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
});
