/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../lib/formUtilsLib", "../../runtime/runtime", "../../types/item"], function (require, exports, runtime_1, formUtilsLib_1, runtime_2, item_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, item_1.ItemFields.IncomeAccount, [item_1.ItemFields.ReturnedGoodsAccount, item_1.ItemFields.CanceledSalesAccount]);
        }
    }
    exports.beforeLoad = beforeLoad;
});
