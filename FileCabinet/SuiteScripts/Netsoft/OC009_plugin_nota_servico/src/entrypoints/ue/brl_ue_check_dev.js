/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../types/transaction", "../../lib/formUtilsLib"], function (require, exports, transaction_1, formUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.hideSublistFields = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type == context.UserEventType.VIEW) {
            (0, exports.hideSublistFields)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    var hideSublistFields = function (context) {
        (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, transaction_1.TransactionSublists.Item, [transaction_1.TransactionItemFields.CFOP]);
        (0, formUtilsLib_1.hideSublistFieldsIfExist)(context.form, transaction_1.TransactionSublists.Expense, [transaction_1.TransactionItemFields.CFOP]);
    };
    exports.hideSublistFields = hideSublistFields;
});
