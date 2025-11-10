/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "N/runtime", "../../runtime/runtime", "../../const/constants", "../../lib/formUtilsLib", "../../types/transaction", "../../lib/transactionUserEventLib", "../../types/salesDiscount"], function (require, exports, redirect, runtime_1, runtime_2, constants_1, formUtilsLib_1, transaction_1, transactionUserEventLib_1, salesDiscount_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, transaction_1.TransactionStandardFields.Memo, [transaction_1.TransactionFields.CreatedFrom], true);
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [salesDiscount_1.SalesDiscountFields.Installment, transaction_1.TransactionFields.Terms]);
        }
        (0, transactionUserEventLib_1.clearTermField)(context.newRecord);
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, transactionUserEventLib_1.clearTermField)(context.newRecord);
    }
    exports.beforeSubmit = beforeSubmit;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.SALES_DISCOUNT_SPA_URL });
    }
});
