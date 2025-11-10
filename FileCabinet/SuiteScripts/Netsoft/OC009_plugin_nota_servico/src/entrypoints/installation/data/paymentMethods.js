/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../types/paymentMethod"], function (require, exports, paymentMethod_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PaymentMethods = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PaymentMethods = [
        {
            externalId: paymentMethod_1.PaymentMethodEnum.Pix,
            name: "Pix com CNAB"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.DebitCard,
            name: "Cartão de Débito"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.CreditCard,
            name: "Cartão de Crédito"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.Check,
            name: "Cheque"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.BankSlip,
            name: "Boleto Bancário com CNAB"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            name: "Transferência com CNAB"
        },
        {
            externalId: paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode,
            name: "Imposto ou Serviço com CNAB"
        }
    ];
});
// Stryker restore all
