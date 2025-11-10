/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FinanceChargeType = exports.NumbersGridFields = exports.InstallmentsGridFields = void 0;
    var InstallmentsGridFields;
    (function (InstallmentsGridFields) {
        InstallmentsGridFields["AmountRemaining"] = "amountRemaining";
        InstallmentsGridFields["OriginalAmountRemaining"] = "originalAmountRemaining";
        InstallmentsGridFields["Customer"] = "customer";
        InstallmentsGridFields["Vendor"] = "vendor";
        InstallmentsGridFields["Entity"] = "entity";
        InstallmentsGridFields["DocumentNumber"] = "documentNumber";
        InstallmentsGridFields["OriginalDueDate"] = "originalDueDate";
        InstallmentsGridFields["DueDate"] = "dueDate";
        InstallmentsGridFields["Fine"] = "fine";
        InstallmentsGridFields["Invoice"] = "invoice";
        InstallmentsGridFields["VendorBill"] = "vendorBill";
        InstallmentsGridFields["Installment"] = "installment";
        InstallmentsGridFields["Interest"] = "interest";
        InstallmentsGridFields["PaymentDate"] = "paymentDate";
        InstallmentsGridFields["PaymentMethod"] = "paymentMethod";
        InstallmentsGridFields["Selection"] = "selection";
        InstallmentsGridFields["Subsidiary"] = "subsidiary";
        InstallmentsGridFields["TotalAmount"] = "totalAmount";
        InstallmentsGridFields["Transaction"] = "transaction";
        InstallmentsGridFields["TransactionType"] = "transactionType";
        InstallmentsGridFields["HasInstallmentsSupport"] = "hasInstallmentsSupport";
        InstallmentsGridFields["Discount"] = "discount";
        InstallmentsGridFields["AmountAfterDiscount"] = "amountAfterDiscount";
        InstallmentsGridFields["BankingInformation"] = "bankingInformation";
    })(InstallmentsGridFields = exports.InstallmentsGridFields || (exports.InstallmentsGridFields = {}));
    var NumbersGridFields;
    (function (NumbersGridFields) {
        NumbersGridFields["EDocumentNumber"] = "eDocumentNumber";
        NumbersGridFields["Selection"] = "selection";
        NumbersGridFields["Series"] = "series";
        NumbersGridFields["Justification"] = "justification";
        NumbersGridFields["Transaction"] = "transaction";
    })(NumbersGridFields = exports.NumbersGridFields || (exports.NumbersGridFields = {}));
    var FinanceChargeType;
    (function (FinanceChargeType) {
        FinanceChargeType["Sales"] = "sales";
        FinanceChargeType["Purchases"] = "purchases";
    })(FinanceChargeType = exports.FinanceChargeType || (exports.FinanceChargeType = {}));
});
