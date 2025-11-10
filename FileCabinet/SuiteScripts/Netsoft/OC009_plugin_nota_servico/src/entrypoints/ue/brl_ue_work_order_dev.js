/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../lib/formUtilsLib", "../../types/transaction"], function (require, exports, runtime_1, runtime_2, formUtilsLib_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.OriginCode]);
        }
    }
    exports.beforeLoad = beforeLoad;
});
