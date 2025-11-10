/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SearchInstallmentsFormulas = exports.DefaultInstallmentNumber = exports.SearchTransactionType = exports.InstallmentRecordType = exports.InstallmentFields = exports.QueryInstallmentFields = exports.VendorBillInstallmentTable = exports.InvoiceInstallmentTable = exports.InstallmentsSublistId = exports.installmentRecordInternalId = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.installmentRecordInternalId = -1500;
    exports.InstallmentsSublistId = "installment";
    exports.InvoiceInstallmentTable = "invoiceinstallment";
    exports.VendorBillInstallmentTable = "vendorbillinstallment";
    var QueryInstallmentFields;
    (function (QueryInstallmentFields) {
        QueryInstallmentFields["Invoice"] = "invoice";
        QueryInstallmentFields["InstallmentNumber"] = "seqnum";
    })(QueryInstallmentFields = exports.QueryInstallmentFields || (exports.QueryInstallmentFields = {}));
    var InstallmentFields;
    (function (InstallmentFields) {
        InstallmentFields["Amount"] = "amount";
        InstallmentFields["AmountDue"] = "amountdue";
        InstallmentFields["DueDate"] = "duedate";
        InstallmentFields["PaymentsApplied"] = "paymentsapplied";
        InstallmentFields["InstallmentNumber"] = "installmentnumber";
        InstallmentFields["AmountRemaining"] = "amountremaining";
        InstallmentFields["ForeignCurrencyAmountRemaining"] = "fxamountremaining";
        InstallmentFields["Status"] = "status";
        InstallmentFields["PaymentMethod"] = "custrecord_brl_inst_l_pay_method";
        InstallmentFields["CnabDeliveryFile"] = "custrecord_brl_inst_l_cnab_delivery_file";
        InstallmentFields["BankSlipFileId"] = "custrecord_brl_inst_i_bank_slip_file_id";
        InstallmentFields["PaymentFileStatus"] = "custrecord_brl_inst_l_bank_slip_status";
        InstallmentFields["NossoNumero"] = "custrecord_brl_inst_t_our_number";
        InstallmentFields["NossoNumeroDv"] = "custrecord_brl_inst_t_our_number_dv";
        InstallmentFields["DailyInterest"] = "custrecord_brl_inst_p_daily_interest";
        InstallmentFields["Fine"] = "custrecord_brl_inst_p_fine";
        InstallmentFields["BarcodeNumber"] = "custrecord_brl_inst_t_barcode_number";
        InstallmentFields["PixTransferMethod"] = "custrecord_brl_inst_l_pix_transf_method";
        InstallmentFields["PixKey"] = "custrecord_brl_inst_l_pix_key";
        InstallmentFields["SubsidiaryBankingInformation"] = "custrecord_brl_inst_l_subs_bank_info";
        InstallmentFields["TypeOfPayment"] = "custrecord_brl_inst_l_type_payment";
        InstallmentFields["TypeOfService"] = "custrecord_brl_inst_l_type_service";
        InstallmentFields["VendorPaymentPreferences"] = "custrecord_brl_inst_l_vendor_paymt_pref";
        InstallmentFields["CentralClearingHouse"] = "custrecord_brl_inst_l_cent_clear_house";
        InstallmentFields["DocPurpose"] = "custrecord_brl_inst_l_doc_purpose";
        InstallmentFields["TedPurpose"] = "custrecord_brl_inst_l_ted_purpose";
        InstallmentFields["QrCode"] = "custrecord_brl_inst_t_qr_code";
        InstallmentFields["WithheldIrrfPjAmount"] = "custrecord_brl_inst_n_withheld_irrfpj";
        InstallmentFields["WithheldCsrfAmount"] = "custrecord_brl_inst_n_withheld_csrf";
        InstallmentFields["TransactionId"] = "internalid";
        InstallmentFields["FineAmount"] = "custrecord_brl_inst_n_fine_amount";
        InstallmentFields["InterestAmount"] = "custrecord_brl_inst_n_interest_amount";
        InstallmentFields["Subsidiary"] = "custrecord_brl_inst_l_subsidiary";
        InstallmentFields["Vendor"] = "custrecord_brl_inst_l_vendor";
        // Virtual field: Used on n/search
        InstallmentFields["DueDateFormula"] = "formulatextduedate";
        InstallmentFields["BankSlipDownload"] = "custpage_brl_inst_u_bank_slip";
        InstallmentFields["PaymentFileStatusCustPage"] = "custpage_brl_inst_t_payment_file_status";
        InstallmentFields["BisPaymentMethod"] = "custrecord_bis_inst_l_pay_method_label";
        InstallmentFields["BisBarCode"] = "custrecord_bis_inst_t_bar_code";
    })(InstallmentFields = exports.InstallmentFields || (exports.InstallmentFields = {}));
    exports.InstallmentRecordType = "installment";
    exports.SearchTransactionType = {
        VendorBill: "VendBill",
        Invoice: "CustInvc",
        ExpenseReport: "ExpRept",
        VendorPrepayment: "VPrep"
    };
    // Stryker restore all
    exports.DefaultInstallmentNumber = 1;
    var SearchInstallmentsFormulas;
    (function (SearchInstallmentsFormulas) {
        SearchInstallmentsFormulas["Installment"] = "formulanumericinstallment";
        SearchInstallmentsFormulas["ForeignCurrencyAmountRemaining"] = "formulacurrencyforeignamount";
        SearchInstallmentsFormulas["AmountRemaining"] = "formulacurrencyamount";
        SearchInstallmentsFormulas["DueDate"] = "formuladateduedate";
        SearchInstallmentsFormulas["EntityName"] = "formulatextentityname";
        SearchInstallmentsFormulas["PaymentFileStatusName"] = "formulatextpaymentfilestatusname";
        SearchInstallmentsFormulas["PaymentFileStatus"] = "formulatextpaymentfilestatus";
        SearchInstallmentsFormulas["PaymentMethod"] = "formulanumericpaymentmethod";
        SearchInstallmentsFormulas["PaymentMethodName"] = "formulatextpaymentmethod";
        SearchInstallmentsFormulas["TypeOfPayment"] = "formulanumerictypeofpayment";
        SearchInstallmentsFormulas["TypeOfService"] = "formulanumerictypeofservice";
        SearchInstallmentsFormulas["CentralClearingHouse"] = "formulanumericcentralclearing";
        SearchInstallmentsFormulas["DocPurpose"] = "formulanumericdoc";
        SearchInstallmentsFormulas["TedPurpose"] = "formulanumericted";
        SearchInstallmentsFormulas["QrCode"] = "formulatextqrcode";
        SearchInstallmentsFormulas["BarCode"] = "formulatextbarcode";
        SearchInstallmentsFormulas["VendorPaymentPreferences"] = "formulanumericvendorpaypref";
        SearchInstallmentsFormulas["NossoNumero"] = "formulatextnossonum";
        SearchInstallmentsFormulas["NossoNumeroDV"] = "formulatextnossonumdv";
        SearchInstallmentsFormulas["BankSlipFileId"] = "formulanumericbankslipfileid";
        SearchInstallmentsFormulas["PixTransferMethod"] = "formulanumericpixtransfermethod";
        SearchInstallmentsFormulas["DueDateFormula"] = "formulatextduedate";
        SearchInstallmentsFormulas["PixKey"] = "formulanumericpixkey";
        SearchInstallmentsFormulas["Fine"] = "formulanumericfine";
        SearchInstallmentsFormulas["DailyInterest"] = "formulanumericdailyinterest";
        SearchInstallmentsFormulas["DocumentNumber"] = "formulatextdocumentnumber";
        SearchInstallmentsFormulas["BankingInformation"] = "formulatextbankinginformation";
        SearchInstallmentsFormulas["BankingInformationName"] = "formulatextbankinginformationname";
        SearchInstallmentsFormulas["FineAmount"] = "formulanumericfineamoumt";
        SearchInstallmentsFormulas["InterestAmount"] = "formulanumericinterestamount";
    })(SearchInstallmentsFormulas = exports.SearchInstallmentsFormulas || (exports.SearchInstallmentsFormulas = {}));
});
