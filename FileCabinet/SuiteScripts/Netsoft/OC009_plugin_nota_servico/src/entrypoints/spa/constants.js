/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EntityTypesScriptId = exports.REVERT_REASON = exports.MoreRecordsId = exports.TypeAheadMinimunSize = exports.VendorBillRecordType = exports.InvoiceRecordType = exports.SalesDiscountCustomTransactionType = exports.BankingInformationTable = exports.CnabDeliveryFileRecordType = exports.PurposeOfGeneration = exports.CnabStandard = exports.NumbersGridFieldsIndex = exports.CnabInstallmentsGridFieldsIndex = exports.FIN_CHARGE_ENDPOINTS = exports.EDOC_NUMBER_VOIDING_ENDPOINTS = exports.SALES_DISCOUNT_ENDPOINTS = exports.CNAB_ENDPOINTS = exports.SPA_ENDPOINTS = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SPA_ENDPOINTS = {
        SUBSIDIARIES: "subsidiaries",
        VENDORS: "vendors",
        CUSTOMERS: "customers",
        INSTALLMENTS: "installments",
        TRANSLATIONS: "translations",
        ENTITIES: "entities"
    };
    exports.CNAB_ENDPOINTS = {
        BANKING_INFORMATION: "bankingInformation",
        LAYOUT: "layout",
        CREATE_REQUEST: "createrequest",
        REMOVE_INSTALLMENTS: "removeInstallments"
    };
    exports.SALES_DISCOUNT_ENDPOINTS = {
        CREATE_REQUEST: "createrequest",
        INSTALLMENTS: "installments"
    };
    exports.EDOC_NUMBER_VOIDING_ENDPOINTS = {
        SERIES: "series",
        NUMBERS_TO_VOID: "numbersToVoid",
        VOID_NUMBERS: "voidNumber"
    };
    exports.FIN_CHARGE_ENDPOINTS = {
        CREATE_REQUEST: "createrequest"
    };
    exports.CnabInstallmentsGridFieldsIndex = {
        Selection: 0,
        Subsidiary: 1,
        BankingInformation: 2,
        Transaction: 3,
        TransactionType: 4,
        DocumentNumber: 5,
        Entity: 6,
        Installment: 7,
        PaymentMethod: 8,
        DueDate: 9,
        PaymentDate: 10,
        FineAmount: 11,
        InterestAmount: 12,
        Amount: 13
    };
    exports.NumbersGridFieldsIndex = {
        Selection: 0,
        Series: 1,
        EDocumentNumber: 2,
        Justification: 3
    };
    exports.CnabStandard = {
        240: "CNAB_240",
        400: "CNAB_400",
        750: "CNAB_750"
    };
    exports.PurposeOfGeneration = {
        GenerateBankSlip: "GENERATE_BANK_SLIP",
        WriteOff: "WRITE_OFF",
        ChangeDueDate: "CHANGE_DUE_DATE"
    };
    exports.CnabDeliveryFileRecordType = "customrecord_brl_cnab_delivery_file";
    exports.BankingInformationTable = "customrecord_brl_banking_info";
    exports.SalesDiscountCustomTransactionType = "customsale_brl_sales_discount";
    exports.InvoiceRecordType = "invoice";
    exports.VendorBillRecordType = "vendorbill";
    exports.TypeAheadMinimunSize = 3;
    exports.MoreRecordsId = "MORE";
    exports.REVERT_REASON = "revert";
    exports.EntityTypesScriptId = {
        Customer: "CustJob",
        Vendor: "Vendor",
        Employee: "Employee"
    };
});
// Stryker restore all
