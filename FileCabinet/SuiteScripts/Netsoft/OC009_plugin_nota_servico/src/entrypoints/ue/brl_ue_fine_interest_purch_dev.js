/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "N/runtime", "../../types/transaction", "../../lib/formUtilsLib", "../../runtime/runtime", "../../const/constants", "../spa/types", "../../types/fineInterestPurchase"], function (require, exports, redirect, runtime_1, transaction_1, formUtilsLib_1, runtime_2, constants_1, types_1, fineInterestPurchase_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setupFields = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            (0, exports.setupFields)(context.form);
        }
    }
    exports.beforeLoad = beforeLoad;
    var setupFields = function (form) {
        (0, formUtilsLib_1.setFormFieldsDisabled)([transaction_1.TransactionStandardFields.DueDate], true, form);
        (0, formUtilsLib_1.positionFieldsInOrder)(form, transaction_1.TransactionStandardFields.Memo, [transaction_1.TransactionFields.CreatedFrom], true);
        (0, formUtilsLib_1.hideFieldsIfExist)(form, [fineInterestPurchase_1.FineInterestPurchaseFields.Installment]);
    };
    exports.setupFields = setupFields;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.FINE_INTEREST_SPA_URL, parameters: { type: types_1.FinanceChargeType.Purchases } });
    }
});
