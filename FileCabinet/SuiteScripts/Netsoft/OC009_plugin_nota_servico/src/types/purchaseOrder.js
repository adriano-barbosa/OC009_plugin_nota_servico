/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PurchaseOrderTransactionStatus = exports.PurchaseOrderStandardFields = exports.PurchaseOrderTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PurchaseOrderTransactionType = "purchaseorder";
    var PurchaseOrderStandardFields;
    (function (PurchaseOrderStandardFields) {
        PurchaseOrderStandardFields["StatusReference"] = "statusRef";
    })(PurchaseOrderStandardFields = exports.PurchaseOrderStandardFields || (exports.PurchaseOrderStandardFields = {}));
    var PurchaseOrderTransactionStatus;
    (function (PurchaseOrderTransactionStatus) {
        PurchaseOrderTransactionStatus["FullyBilled"] = "fullyBilled";
        PurchaseOrderTransactionStatus["PendingBilling"] = "pendingBilling";
        PurchaseOrderTransactionStatus["PendingReceipt"] = "pendingReceipt";
        PurchaseOrderTransactionStatus["PendingBillingPartiallyReceived"] = "pendingBillPartReceived";
        PurchaseOrderTransactionStatus["PartiallyReceived"] = "partiallyReceived";
    })(PurchaseOrderTransactionStatus = exports.PurchaseOrderTransactionStatus || (exports.PurchaseOrderTransactionStatus = {}));
});
