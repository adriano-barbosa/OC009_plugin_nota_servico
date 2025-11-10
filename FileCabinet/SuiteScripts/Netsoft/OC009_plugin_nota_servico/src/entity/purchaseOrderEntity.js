/**
 * @copyright ©2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/importBill", "./importBillEntity"], function (require, exports, importBill_1, importBillEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transformPurchaseOrder = void 0;
    var transformPurchaseOrder = function (context) {
        if (context.targetRecordType == importBill_1.ImportBillTransactionType) {
            return (0, importBillEntity_1.transformFromPurchaseOrder)(context.sourceTransactionId, context.subsidiaryId);
        }
        return null;
    };
    exports.transformPurchaseOrder = transformPurchaseOrder;
});
