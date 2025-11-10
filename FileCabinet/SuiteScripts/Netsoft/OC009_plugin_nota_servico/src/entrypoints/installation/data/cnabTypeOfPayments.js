/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../types/paymentMethod"], function (require, exports, paymentMethod_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabTypeOfPayments = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabTypeOfPayments = [
        {
            externalId: "brl_cnab_payment_type_itau_01",
            name: "Crédito em Conta Corrente no mesmo Banco",
            code: "01",
            description: "Crédito em Conta Corrente no mesmo Banco",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "90400888", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_02",
            name: "Cheque Pagamento/Administrativo",
            code: "02",
            description: "Cheque Pagamento/Administrativo",
            banks: ["60701190", "60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_03",
            name: "DOC \"C\"",
            code: "03",
            description: "DOC \"C\"",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "90400888", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_05",
            name: "Crédito em Conta Poupança no mesmo Banco",
            code: "05",
            description: "Crédito em Conta Poupança no mesmo Banco",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "90400888", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_06",
            name: "Crédito em Conta Corrente de mesma Titularidade",
            code: "06",
            description: "Crédito em Conta Corrente de mesma Titularidade",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_07",
            name: "DOC \"D\"",
            code: "07",
            description: "DOC \"D\"",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_10",
            name: "Ordem de Pagamento à disposição",
            code: "10",
            description: "Ordem de Pagamento à disposição",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_13",
            name: "Pagamento de Concessionárias",
            code: "13",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode,
            description: "Pagamento de Concessionárias",
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_16",
            name: "DARF Normal",
            code: "16",
            description: "DARF Normal",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_17",
            name: "GPS - Guia da Previdência Social",
            code: "17",
            description: "GPS - Guia da Previdência Social",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_18",
            name: "DARF Simples",
            code: "18",
            description: "DARF Simples",
            banks: ["60701190", "60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_19",
            name: "IPTU/ISS/Outros Tributos Municipais",
            code: "19",
            description: "IPTU/ISS/Outros Tributos Municipais",
            banks: ["60701190", "60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_22",
            name: "GARE - SP ICMS",
            code: "22",
            description: "GARE - SP ICMS",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_25",
            name: "IPVA",
            code: "25",
            description: "IPVA",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_27",
            name: "DPVAT",
            code: "27",
            description: "DPVAT",
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_30",
            name: "Pagamento de Títulos em Cobrança no mesmo Banco",
            code: "30",
            description: "Pagamento de Títulos em Cobrança no mesmo Banco",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankSlip,
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_31",
            name: "Pagamento de Títulos em Cobrança em Outros Bancos",
            code: "31",
            description: "Pagamento de Títulos em Cobrança em Outros Bancos",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankSlip,
            banks: ["60701190", "60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_32",
            name: "Nota Fiscal - Liquidação Eletrônica",
            code: "32",
            description: "Nota Fiscal - Liquidação Eletrônica",
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_35",
            name: "FGTS",
            code: "35",
            description: "FGTS",
            banks: ["60701190", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_41",
            name: "TED - Outro Titular",
            code: "41",
            description: "TED - Outro Titular",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_43",
            name: "TED - Mesmo Titular",
            code: "43",
            description: "TED - Mesmo Titular",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_45",
            name: "PIX Transferência",
            code: "45",
            description: "PIX Transferência",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "90400888", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_47",
            name: "PIX QR-Code",
            code: "47",
            description: "PIX QR-Code",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.BankTransfer,
            banks: ["60701190", "60746948", "0"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_60",
            name: "Cartão Salário",
            code: "60",
            description: "Cartão Salário",
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_itau_91",
            name: "GNRE e Tributos com Código de Barras",
            code: "91",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode,
            description: "GNRE e Tributos com Código de Barras",
            banks: ["60701190"]
        },
        {
            externalId: "brl_cnab_payment_type_04",
            name: "Cartão Salário",
            code: "04",
            description: "Cartão Salário",
            banks: ["60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_11",
            name: "Pagamento de Contas e Tributos com Código de Barras",
            code: "11",
            paymentMethod: paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode,
            description: "Pagamento de Contas e Tributos com Código de Barras",
            banks: ["60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_20",
            name: "Pagamento com Autenticação",
            code: "20",
            description: "Pagamento com Autenticação",
            banks: ["60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_21",
            name: "Tributo - DARJ",
            code: "21",
            description: "Tributo - DARJ",
            banks: ["60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_23",
            name: "Tributo - GARE-SP DR",
            code: "23",
            description: "Tributo - GARE-SP DR",
            banks: ["60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_24",
            name: "Tributo - GARE-SP ITCMD",
            code: "24",
            description: "Tributo - GARE-SP ITCMD",
            banks: ["60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_26",
            name: "Tributo - Licenciamento",
            code: "26",
            description: "Tributo - Licenciamento",
            banks: ["60746948", "90400888"]
        },
        {
            externalId: "brl_cnab_payment_type_40",
            name: "Extrato de Conta Corrente",
            code: "40",
            description: "Extrato de Conta Corrente",
            banks: ["60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_44",
            name: "TED para Transferência de Conta Investimento",
            code: "44",
            description: "TED para Transferência de Conta Investimento",
            banks: ["60746948"]
        },
        {
            externalId: "brl_cnab_payment_type_50",
            name: "Débito em Conta Corrente",
            code: "50",
            description: "Débito em Conta Corrente",
            banks: ["60746948"]
        }
    ];
});
// Stryker restore all
