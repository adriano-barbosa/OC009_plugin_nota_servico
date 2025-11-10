/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BIS_PAYMENT_METHOD_PREFIX = exports.BisPaymentMethods = exports.PaymentMethodEnum = exports.PaymentMethodFields = exports.paymentMethodRecordInternalId = exports.PaymentMethodTable = exports.PaymentMethodRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PaymentMethodRecordType = "paymentmethod";
    exports.PaymentMethodTable = "paymentmethod";
    exports.paymentMethodRecordInternalId = -183;
    // Stryker restore all
    var PaymentMethodFields;
    (function (PaymentMethodFields) {
        PaymentMethodFields["Id"] = "id";
        PaymentMethodFields["ExternalId"] = "externalid";
        PaymentMethodFields["Name"] = "name";
    })(PaymentMethodFields = exports.PaymentMethodFields || (exports.PaymentMethodFields = {}));
    var PaymentMethodEnum;
    (function (PaymentMethodEnum) {
        PaymentMethodEnum["BankSlip"] = "bankslip";
        PaymentMethodEnum["BankTransfer"] = "banktransfer";
        PaymentMethodEnum["CreditCard"] = "creditcard";
        PaymentMethodEnum["Check"] = "check";
        PaymentMethodEnum["DebitCard"] = "debitcard";
        PaymentMethodEnum["Pix"] = "pix";
        PaymentMethodEnum["TaxOrUtiliyBillWithBarcode"] = "taxorutiliybillwithbarcode";
    })(PaymentMethodEnum = exports.PaymentMethodEnum || (exports.PaymentMethodEnum = {}));
    exports.BisPaymentMethods = {
        BankSlip: "bis_standard_bankslip",
        Pix: "bis_standard_pix"
    };
    exports.BIS_PAYMENT_METHOD_PREFIX = "bis_standard_";
});
