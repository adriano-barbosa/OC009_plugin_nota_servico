/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
var Records = {
    TaxType: "taxtype",
    TaxCode: "salestaxitem",
    Item: "item",
    ComplementaryAccount: "customrecord_ftebr_tax_exp_acct",
    Class: "class",
    Department: "department",
    Location: "location",
    Subsidiary: "subsidiary",
    Transaction: "transaction",
    Installment: "installment",
    EDocumentCategory: "customrecord_ecs_edoc_category",
    TaxDetail: "taxdetail",
    Customer: "customer"
};
var TransactionFields = {
    Nexus: "nexus",
    Class: "class",
    Department: "department",
    Location: "location",
    Subsidiary: "subsidiary",
    Type: "type",
    InternalId: "internalid",
    IsMainLine: "mainline",
    EDocumentCategory: "custbody_brl_tran_l_def_edoc_category",
    Total: "total",
    WithheldIrrfPjAmount: "custbody_brl_tran_n_withheld_irrfpj",
    WithheldCsrfAmount: "custbody_brl_tran_n_withheld_csrf",
    RecordType: "recordtype",
    ExchangeRate: "exchangerate"
};
var InstallmentFields = {
    Amount: "amount",
    Number: "installmentnumber",
    WithheldIrrfPjAmount: "custrecord_brl_inst_n_withheld_irrfpj",
    WithheldCsrfAmount: "custrecord_brl_inst_n_withheld_csrf"
};
var EDocumentCategoryFields = {
    InternalId: "internalid",
    ExternalId: "externalid"
};
var TransactionSublists = {
    Item: "item",
    TaxDetails: "taxdetails",
    Apply: "apply",
    BillableItem: "itemcost",
    BillableTime: "time",
    BillableExpense: "expcost",
    AccountingBookDetail: "accountingbookdetail"
};
var AccountBookDetailFields = {
    ExchangeRate: "exchangerate",
    AccountingBook: "bookid"
};
var TaxDetailsFields = {
    TaxDetailsReference: "taxdetailsreference",
    TaxType: "taxtype",
    LineType: "linetype",
    TaxCode: "taxcode",
    Amount: "taxamount"
};
var TaxDetailsLineTypes = {
    Item: "Item",
    Expense: "Expense"
};
var ItemsSublistFields = {
    Item: "item",
    Amount: "amount",
    TaxAmount: "taxamount",
    GrossAmount: "grossamt",
    TaxDetailsReference: "taxdetailsreference",
    Class: "class",
    Department: "department",
    Location: "location",
    Type: "itemtype",
    Line: "line",
    Rate: "rate",
    Quantity: "quantity"
};
var BillablesSublistFields = {
    Apply: "apply"
};
var ApplySublistFields = {
    Apply: "apply",
    TransactionType: "trantype",
    TransactionId: "internalid",
    InstallmentNumber: "installmentnumber"
};
var ItemFields = {
    InternalId: "internalid",
    IncomeAccount: "incomeaccount",
    DeferredRevenueAccount: "deferredrevenueaccount",
    IsDirectRevenuePosting: "directrevenueposting",
    IntercompanyIncomeAccount: "intercoincomeaccount",
    IntercompanyDeferredRevenueAccount: "intercodefrevaccount",
    ReturnedGoodsAccount: "custitem_brl_l_return_goods_acct",
    CancellationAccount: "custitem_brl_l_cancel_sales_acct"
};
var CustomerFields = {
    InternalId: "internalid",
    Entity: "entity",
    RepresentingSubsidiary: "representingsubsidiary"
};
var TaxTypeFields = {
    InternalId: "internalid",
    Name: "name",
    DoesNotAddToTotal: "doesnotaddtototal",
    PostToItemCost: "posttoitemcost",
    TaxInNetAmount: "taxinnetamount",
    ReverseCharge: "reversecharge",
    PayablesAccount: "payablesaccount",
    ReceivablesAccount: "receivablesaccount",
    Nexus: "nexus"
};
var TaxCodeFields = {
    InternalId: "internalid",
    Name: "name",
    InternalName: "custrecord_fte_taxcode_t_internal_name",
    TaxType: "taxtype"
};
var ComplementaryAccountFields = {
    TaxType: "custrecord_ftebr_tax_i_acct_taxtype",
    Account: "custrecord_ftebr_tax_i_acct_acct",
    Nexus: "custrecord_ftebr_tax_i_acct_nexus"
};
var SubsidiaryFields = {
    InternalId: "internalid",
    Id: "id",
    Name: "name",
    CancellationAccount: "custrecord_brl_subsd_l_cancel_sales_acct"
};
var Operators = {
    AnyOf: "ANYOF",
    EqualTo: "equalto",
    Is: "is",
    IsNot: "isnot"
};
var TransactionTypes = {
    Invoice: "invoice",
    CashRefund: "cashrefund",
    CashSale: "cashsale",
    CreditMemo: "creditmemo",
    ReturnAuthorization: "returnauthorization",
    BrlGoodsReturn: "customsale_brl_goods_return",
    VendorBill: "vendorbill",
    VendorCredit: "vendorcredit",
    VendorReturnAuthorization: "vendorreturnauthorization",
    Estimate: "estimate",
    Opportunity: "opportunity",
    SalesOrder: "salesorder",
    PurchaseOrder: "purchaseorder",
    BrlEDocumentCancellation: "customsale_brl_edoc_cancel",
    BrlOutboundDelivery: "customsale_brl_outbound_delivery",
    CustomerPayment: "customerpayment",
    VendorPayment: "vendorpayment",
    ExpenseReport: "expensereport"
};
var OR = "OR";
var AND = "AND";
var TRUE_FLAG = "T";
var Features = {
    AdvancedRevenueManagement: "advancedrevenuerecognition",
    IntercompanyManagement: "intercompanyautoelimination"
};
var Configurations = {
    AccountingPreferences: "accountingpreferences"
};
var AccountingPreferences = {
    DeferredRevenueAccount: "deferredrevenueaccount"
};
var EDocumentCategoryExternalId = {
    SATCashReceipt: "BRL_SAT_CASH_RECEIPT"
};
