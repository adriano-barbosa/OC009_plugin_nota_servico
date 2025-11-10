/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ECSInvoiceType = exports.InvoiceRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InvoiceRecordType = "invoice";
    // Stryker restore all
    var ECSInvoiceType;
    (function (ECSInvoiceType) {
        ECSInvoiceType["NFe"] = "NF-e";
        ECSInvoiceType["NFSe"] = "NFS-e";
        ECSInvoiceType["NFCe"] = "NFC-e";
        ECSInvoiceType["Fatura"] = "Fatura";
    })(ECSInvoiceType = exports.ECSInvoiceType || (exports.ECSInvoiceType = {}));
});
