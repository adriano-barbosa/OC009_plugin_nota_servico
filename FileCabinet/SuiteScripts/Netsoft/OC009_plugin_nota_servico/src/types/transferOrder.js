/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ItemReceiptRecordType = exports.ItemFulfillmentRecordType = exports.TransferOrderFields = void 0;
    var TransferOrderFields;
    (function (TransferOrderFields) {
        TransferOrderFields["Id"] = "id";
        TransferOrderFields["ToSubsidiary"] = "tosubsidiary";
    })(TransferOrderFields = exports.TransferOrderFields || (exports.TransferOrderFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ItemFulfillmentRecordType = "itemfulfillment";
    exports.ItemReceiptRecordType = "itemreceipt";
});
// Stryker restore all
