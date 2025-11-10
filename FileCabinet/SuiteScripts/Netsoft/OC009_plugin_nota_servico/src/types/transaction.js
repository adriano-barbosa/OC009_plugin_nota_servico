/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InvoiceCnab400and750Fields = exports.ExpenseReportCnab240Fields = exports.VendorPrepaymentCnab240Fields = exports.VendorBillCnab240Fields = exports.TransactionTypes = exports.SearchInstallmentsFormulas = exports.TransactionExpensesSublistFields = exports.TransactionApplySublistFields = exports.TransactionItemSublistFields = exports.TransactionSublists = exports.TransactionLineTypeEnum = exports.TransactionDirectionDestination = exports.TransactionEntityType = exports.TransactionDirection = exports.TransactionDestination = exports.AccountingLineTypes = exports.TransactionCnabPaymentCustpageFields = exports.TransactionCnabPaymentFields = exports.TransactionShipmentFields = exports.TransactionLineStandardFields = exports.TransactionStandardFields = exports.IntermediaryFederalTaxRegistration = exports.TransactionAccountingLineTable = exports.TransactionShipmentTable = exports.TaxDetailsTable = exports.TransactionLineTable = exports.TransactionTable = exports.TransactionAccountingLineFields = exports.TaxDetailsFields = exports.TransactionBillablesFields = exports.TransactionItemFields = exports.TransactionSubtabs = exports.TransactionFieldGroups = exports.TransactionCustpageFields = exports.TransactionEIFields = exports.TransactionShipmentInformationFields = exports.TransactionCarrierInformationFields = exports.TransactionFields = exports.TransactionBodyCustomFieldFields = exports.TransactionGnreRecordType = exports.TransactionBodyCustomFieldRecordType = exports.InventoryDetailsSublistId = exports.ExpenseSublistId = exports.ItemSublistId = exports.TaxDetailsSublistId = exports.TransactionRecordType = exports.CashSaleRecordType = exports.InvoiceRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InvoiceRecordType = "invoice";
    exports.CashSaleRecordType = "cashsale";
    exports.TransactionRecordType = "transaction";
    exports.TaxDetailsSublistId = "taxdetails";
    exports.ItemSublistId = "item";
    exports.ExpenseSublistId = "expense";
    exports.InventoryDetailsSublistId = "inventoryassignment";
    exports.TransactionBodyCustomFieldRecordType = "transactionbodycustomfield";
    exports.TransactionGnreRecordType = "gnre_transaction";
    var TransactionBodyCustomFieldFields;
    (function (TransactionBodyCustomFieldFields) {
        TransactionBodyCustomFieldFields["BodyCustomTransactions"] = "bodycustomtransactions";
        TransactionBodyCustomFieldFields["VendorPrepayment"] = "bodyvendorprepayment";
        TransactionBodyCustomFieldFields["ExpenseReport"] = "bodyexpensereport";
    })(TransactionBodyCustomFieldFields = exports.TransactionBodyCustomFieldFields || (exports.TransactionBodyCustomFieldFields = {}));
    var TransactionFields;
    (function (TransactionFields) {
        TransactionFields["Id"] = "id";
        TransactionFields["InternalId"] = "internalid";
        TransactionFields["CustomerFederalTaxRegistration"] = "custbody_brl_tran_t_cust_fed_tx_reg";
        TransactionFields["VendorFederalTaxRegistration"] = "custbody_brl_tran_t_vendor_fed_tx_reg";
        TransactionFields["SubsidiaryFederalTaxRegistration"] = "custbody_brl_tran_t_subsd_fed_tx_reg";
        TransactionFields["RpsSeries"] = "custbody_brl_tran_t_rps_series";
        TransactionFields["RpsNumber"] = "custbody_brl_tran_t_rps_num";
        TransactionFields["RpsDate"] = "custbody_brl_tran_dt_rps_date";
        TransactionFields["CertifiedDocumentSeries"] = "custbody_brl_tran_t_edoc_series";
        TransactionFields["CertifiedDocumentNumber"] = "custbody_brl_tran_t_edoc_number";
        TransactionFields["EDocumentModel"] = "custbody_brl_tran_t_edoc_model";
        TransactionFields["AccessKey"] = "custbody_brl_tran_t_access_key";
        TransactionFields["CertificationProtocol"] = "custbody_brl_tran_t_cert_proto";
        TransactionFields["CertifiedEDocumentLink"] = "custbody_brl_tran_hl_cert_edoc_link";
        TransactionFields["EDocumentStatus"] = "custbody_brl_tran_l_edoc_status";
        TransactionFields["EDocumentReturnMessage"] = "custbody_brl_tran_lt_cert_return_msg";
        TransactionFields["CertificationDate"] = "custbody_brl_tran_dt_cert_date";
        TransactionFields["CancellationDate"] = "custbody_brl_tran_dt_canc_date";
        TransactionFields["EDocumentXmlFile"] = "custbody_brl_tran_dc_cert_xml_file";
        TransactionFields["AdditionalInformationPreset"] = "custbody_brl_tran_l_addit_info_preset";
        TransactionFields["AdditionalInformation"] = "custbody_brl_tran_lt_additional_info";
        TransactionFields["EDocumentCertificationReturnLink"] = "custbody_brl_tran_hl_ecs_return_record";
        TransactionFields["EDocumentBulkNumber"] = "custbody_brl_tran_i_edoc_bulk_number";
        TransactionFields["CorrectionLetterSequenceNumber"] = "custbody_brl_tran_i_seq_number";
        TransactionFields["Subsidiary"] = "subsidiary";
        TransactionFields["Entity"] = "entity";
        TransactionFields["TransactionNature"] = "custbody_brl_tran_l_transaction_nature";
        TransactionFields["BillingAddress"] = "billingaddress";
        TransactionFields["ShippingAddress"] = "shippingaddress";
        TransactionFields["TransactionStatus"] = "transtatus";
        TransactionFields["Memorized"] = "memorized";
        TransactionFields["Memo"] = "memo";
        TransactionFields["EDocumentCategory"] = "custbody_brl_tran_l_def_edoc_category";
        TransactionFields["EDocumentPdfFile"] = "custbody_brl_tran_dc_cert_pdf_file";
        TransactionFields["OverrideInstallmentsBrl"] = "custbody_brl_tran_f_override_inst";
        TransactionFields["OverrideInstallments"] = "overrideinstallments";
        TransactionFields["Terms"] = "terms";
        TransactionFields["Total"] = "total";
        TransactionFields["SubTotal"] = "subtotal";
        TransactionFields["ApprovalStatus"] = "approvalstatus";
        TransactionFields["Type"] = "type";
        TransactionFields["RecordType"] = "recordtype";
        TransactionFields["TotalAfterTaxes"] = "totalaftertaxes";
        TransactionFields["BankingInformation"] = "custbody_brl_tran_l_banking_info";
        TransactionFields["ClearanceDate"] = "custbody_brl_tran_d_clearance_date";
        TransactionFields["ImportRegistrationDate"] = "custbody_brl_tran_d_import_reg_date";
        TransactionFields["ImportType"] = "custbody_brl_tran_l_import_type";
        TransactionFields["InternationalTransportationMethod"] = "custbody_brl_tran_l_int_tran_method";
        TransactionFields["ModeImport"] = "custbody_brl_tran_l_mode_import";
        TransactionFields["PlaceClearance"] = "custbody_brl_tran_l_place_clearance";
        TransactionFields["AdditionSequentialNumber"] = "custbody_brl_tran_t_add_seq_num";
        TransactionFields["AdditionNumber"] = "custbody_brl_tran_t_addition_num";
        TransactionFields["ExporterCode"] = "custbody_brl_tran_t_exporter_code";
        TransactionFields["FCIControlNumber"] = "custbody_brl_tran_t_fci_control_num";
        TransactionFields["ForeignManufacturerCode"] = "custbody_brl_tran_t_foreign_man_cd";
        TransactionFields["ImportDeclarationNumber"] = "custbody_brl_tran_t_import_decl_num";
        TransactionFields["ImportDeclarationType"] = "custbody_brl_tran_l_import_decl_type";
        TransactionFields["ImportLicenseNumber"] = "custbody_brl_tran_t_import_lic_num";
        TransactionFields["NumberDrawbackConcessionAct"] = "custbody_brl_tran_t_num_draw_conact";
        TransactionFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
        TransactionFields["TranId"] = "tranid";
        TransactionFields["CreatedDate"] = "createddate";
        TransactionFields["ReferencedElectronicInvoice"] = "custbody_brl_tran_t_ref_einvoice";
        TransactionFields["Account"] = "account";
        TransactionFields["GnreReturnRecord"] = "custbody_brl_tran_hl_gnre_ret_rcrd";
        TransactionFields["GnrePdfFile"] = "custbody_brl_tran_dc_gnre_pdf";
        TransactionFields["GnreXmlFile"] = "custbody_brl_tran_dc_gnre_xml";
        TransactionFields["GnreEDocumentStatus"] = "custbody_brl_tran_l_gnre_edoc_status";
        TransactionFields["GnreEDocumentReturnMessage"] = "custbody_brl_tran_lt_gnre_return_msg";
        TransactionFields["DisableInventoryAdjustment"] = "custbody_brl_tran_f_disable_inventory";
        TransactionFields["PostIncomingEDocument"] = "custbody_brl_tran_f_post_incoming_edoc";
        TransactionFields["MarketplacePlatformIntermediary"] = "custbody_brl_tran_l_mktplc_plform_int";
        TransactionFields["ShippingCarrier"] = "shipcarrier";
        TransactionFields["SatCashReceiptDate"] = "custbody_brl_tran_dt_sat_date";
        TransactionFields["SatCashReceiptCofinsWithheld"] = "custbody_brl_tran_c_sat_cofins_wheld";
        TransactionFields["SatCashReceiptPisWithheld"] = "custbody_brl_tran_c_sat_pis_wheld";
        TransactionFields["SatCashReceiptAccessKey"] = "custbody_brl_tran_t_sat_access_key";
        TransactionFields["SatCashReceiptNumber"] = "custbody_brl_tran_t_sat_number";
        TransactionFields["SatCashReceiptSerialNumber"] = "custbody_brl_tran_t_sat_serial_number";
        TransactionFields["NossoNumero"] = "custbody_brl_tran_t_nosso_num";
        TransactionFields["NossoNumeroCheckDigit"] = "custbody_brl_tran_t_nosso_num_chk_dig";
        TransactionFields["BankSlipFileId"] = "custbody_brl_tran_i_bank_slip_file_id";
        TransactionFields["BarCode"] = "custbody_brl_tran_t_bar_code";
        TransactionFields["ShippingNatureIndication"] = "custbody_brl_tran_l_ship_nature_indic";
        TransactionFields["WithheldIrrfPjAmount"] = "custbody_brl_tran_n_withheld_irrfpj";
        TransactionFields["WithheldCsrfAmount"] = "custbody_brl_tran_n_withheld_csrf";
        TransactionFields["Posting"] = "posting";
        TransactionFields["Installment"] = "custbody_brl_tran_t_installment";
        TransactionFields["PaymentHold"] = "paymenthold";
        TransactionFields["OriginCode"] = "custbody_brl_tran_t_origin_code";
        TransactionFields["AcquirerFederalTaxRegistration"] = "custbody_brl_tran_t_acqu_fed_tx_reg";
        TransactionFields["StateOfTheAcquirer"] = "custbody_brl_tran_t_acquirer_state";
        TransactionFields["Currency"] = "currency";
        TransactionFields["BisBankAccount"] = "custbody_bis_tran_l_bank_acct_details";
        TransactionFields["BisPaymentMethod"] = "custbody_bis_tran_l_payment_method";
    })(TransactionFields = exports.TransactionFields || (exports.TransactionFields = {}));
    var TransactionCarrierInformationFields;
    (function (TransactionCarrierInformationFields) {
        TransactionCarrierInformationFields["ShippingVendor"] = "custbody_brl_tran_l_shipping_vendor";
        TransactionCarrierInformationFields["Name"] = "custbody_brl_tran_t_carr_info_name";
        TransactionCarrierInformationFields["ShippingServiceType"] = "custbody_brl_tran_l_ship_service_type";
        TransactionCarrierInformationFields["ANTTCode"] = "custbody_brl_tran_t_antt_code";
        TransactionCarrierInformationFields["LicensePlate"] = "custbody_brl_tran_t_license_plate";
        TransactionCarrierInformationFields["LicensePlateState"] = "custbody_brl_tran_t_state_lic_plate";
        TransactionCarrierInformationFields["FederalTaxRegistration"] = "custbody_brl_tran_t_carr_fed_tax_reg";
        TransactionCarrierInformationFields["Address"] = "custbody_brl_tran_t_carr_info_address";
        TransactionCarrierInformationFields["City"] = "custbody_brl_tran_l_carr_info_city";
        TransactionCarrierInformationFields["State"] = "custbody_brl_tran_t_carr_info_state";
        TransactionCarrierInformationFields["StateTaxRegistration"] = "custbody_brl_tran_t_carr_state_tax_reg";
    })(TransactionCarrierInformationFields = exports.TransactionCarrierInformationFields || (exports.TransactionCarrierInformationFields = {}));
    var TransactionShipmentInformationFields;
    (function (TransactionShipmentInformationFields) {
        TransactionShipmentInformationFields["Quantity"] = "custbody_brl_tran_n_ship_info_qty";
        TransactionShipmentInformationFields["Species"] = "custbody_brl_tran_t_ship_info_species";
        TransactionShipmentInformationFields["Brand"] = "custbody_brl_tran_t_ship_info_brand";
        TransactionShipmentInformationFields["Numbering"] = "custbody_brl_tran_t_ship_info_number";
        TransactionShipmentInformationFields["GrossWeight"] = "custbody_brl_tran_n_ship_info_gross_wt";
        TransactionShipmentInformationFields["NetWeight"] = "custbody_brl_tran_n_ship_info_net_wt";
    })(TransactionShipmentInformationFields = exports.TransactionShipmentInformationFields || (exports.TransactionShipmentInformationFields = {}));
    var TransactionEIFields;
    (function (TransactionEIFields) {
        TransactionEIFields["Template"] = "custbody_psg_ei_template";
        TransactionEIFields["Status"] = "custbody_psg_ei_status";
        TransactionEIFields["SendingMethod"] = "custbody_psg_ei_sending_method";
        TransactionEIFields["GeneratePdf"] = "custbody_edoc_gen_trans_pdf";
        TransactionEIFields["GeneratedPdfDocument"] = "custbody_edoc_generated_pdf";
        TransactionEIFields["GeneratedEDocument"] = "custbody_psg_ei_generated_edoc";
        TransactionEIFields["CertifiedEDocument"] = "custbody_psg_ei_certified_edoc";
        TransactionEIFields["EIContent"] = "custbody_psg_ei_content";
        TransactionEIFields["IsDigitallySigned"] = "custbody_ei_ds_txn_identifier";
        TransactionEIFields["Package"] = "custbody_psg_ei_trans_edoc_standard";
        TransactionEIFields["PDFFileReference"] = "custbody_psg_ei_pdf";
        TransactionEIFields["TemplateHelp"] = "custbody_psg_ei_template_inlinehelp";
    })(TransactionEIFields = exports.TransactionEIFields || (exports.TransactionEIFields = {}));
    var TransactionCustpageFields;
    (function (TransactionCustpageFields) {
        TransactionCustpageFields["CertifiedEDocumentLink"] = "custpage_brl_tran_hl_cert_edoc_link";
        TransactionCustpageFields["EDocumentCertificationReturnLink"] = "custpage_brl_tran_hl_ecs_return_record";
        TransactionCustpageFields["GnreCertificationReturnLink"] = "custpage_brl_tran_hl_gnre_return_record";
        TransactionCustpageFields["TransactionNature"] = "custpage_brl_tran_l_transaction_nature";
        TransactionCustpageFields["CertifiedDocumentSeries"] = "custpage_brl_tran_l_cert_doc_series";
        TransactionCustpageFields["RpsSeries"] = "custpage_brl_tran_l_rps_series";
        TransactionCustpageFields["EDocumentCategory"] = "custpage_brl_tran_l_def_edoc_category";
        TransactionCustpageFields["CertificationDate"] = "custpage_brl_tran_d_cert_date";
        TransactionCustpageFields["AccessKey"] = "custpage_brl_tran_t_access_key";
        TransactionCustpageFields["CertifiedDocumentSeriesPostIncoming"] = "custpage_brl_tran_l_cert_doc_series_post";
        TransactionCustpageFields["EDocumentModel"] = "custpage_brl_tran_t_edoc_model";
        TransactionCustpageFields["CertifiedDocumentNumber"] = "custpage_brl_tran_t_edoc_number";
        TransactionCustpageFields["CFOPCodeResaleBillableItem"] = "custpage_brl_l_cfop_code_sale_bill_item";
        TransactionCustpageFields["CFOPCodeResaleBillableExpense"] = "custpage_brl_l_cfop_code_sale_bill_cost";
        TransactionCustpageFields["CFOPCodeResaleBillableTime"] = "custpage_brl_l_cfop_code_sale_bill_time";
    })(TransactionCustpageFields = exports.TransactionCustpageFields || (exports.TransactionCustpageFields = {}));
    var TransactionFieldGroups;
    (function (TransactionFieldGroups) {
        TransactionFieldGroups["FIELD_GROUP_ID_RPS"] = "fldgrp_edoc_cert_rps_details";
        TransactionFieldGroups["FIELD_GROUP_ID_EDOC"] = "fldgrp_edoc_cert_edoc_details";
        TransactionFieldGroups["FIELD_GROUP_ID_GNRE"] = "fldgrp_gnre";
        TransactionFieldGroups["FIELD_GROUP_ADDITIONAL_INFORMATION"] = "fldgrp_additional_info";
        TransactionFieldGroups["FIELD_GROUP_CARRIER_INFORMATION"] = "fldgrp_carrier_information";
        TransactionFieldGroups["FIELD_GROUP_SHIPMENT_INFORMATION"] = "fldgrp_shipment_information";
        TransactionFieldGroups["FIELD_GROUP_SHIPMENT"] = "fldgrp_shipment";
        TransactionFieldGroups["FIELD_GROUP_CUSTOMS_CLEARANCE"] = "fldgrp_customs_clearance";
        TransactionFieldGroups["FIELD_GROUP_CNAB_PAYMENT"] = "fldgrp_cnab_payment";
        TransactionFieldGroups["FIELD_GROUP_SAT_CASH_RECEIPT"] = "fldgrp_sat_cash_receipt_details";
    })(TransactionFieldGroups = exports.TransactionFieldGroups || (exports.TransactionFieldGroups = {}));
    var TransactionSubtabs;
    (function (TransactionSubtabs) {
        TransactionSubtabs["SUBTAB_CERTIFICATION_EDOCUMENT"] = "custpage_cert_edocument";
        TransactionSubtabs["SUBTAB_GNRE"] = "custpage_gnre_subtab";
        TransactionSubtabs["SUBTAB_SHIPPING"] = "shipping";
        TransactionSubtabs["SUBTAB_BILLING"] = "billingtab";
        TransactionSubtabs["SUBTAB_TAX_DETAILS"] = "tax";
    })(TransactionSubtabs = exports.TransactionSubtabs || (exports.TransactionSubtabs = {}));
    var TransactionItemFields;
    (function (TransactionItemFields) {
        TransactionItemFields["Item"] = "item";
        TransactionItemFields["Line"] = "linesequencenumber";
        TransactionItemFields["LineNumber"] = "linenumber";
        TransactionItemFields["ItemType"] = "itemtype";
        TransactionItemFields["TransactionDiscountItem"] = "transactiondiscount";
        TransactionItemFields["Rate"] = "rate";
        TransactionItemFields["RatePercent"] = "ratepercent";
        TransactionItemFields["RateAmount"] = "rateamount";
        TransactionItemFields["Amount"] = "amount";
        TransactionItemFields["Quantity"] = "quantity";
        TransactionItemFields["Subsidiary"] = "subsidiary";
        TransactionItemFields["CFOP"] = "custcol_ftebr_l_cfop_code";
        TransactionItemFields["Memo"] = "memo";
        TransactionItemFields["Reference"] = "taxdetailsreference";
        TransactionItemFields["Location"] = "location";
        TransactionItemFields["CFOPCodeDisplay"] = "custcol_ftebr_l_cfop_codedisp";
        TransactionItemFields["Transaction"] = "transaction";
        TransactionItemFields["InventoryDetail"] = "inventorydetail";
        TransactionItemFields["SerialNumbers"] = "serialnumbers";
        TransactionItemFields["LineSequence"] = "custcol_fte_i_line_sequence";
        TransactionItemFields["OriginCode"] = "custcol_ftebr_t_origin_code";
        TransactionItemFields["AdditionSequentialNumber"] = "custcol_brl_t_addition_seq_number";
        TransactionItemFields["AdditionNumber"] = "custcol_brl_t_addition_number";
        TransactionItemFields["ForeignManufacturerCode"] = "custcol_brl_t_foreign_mfr_code";
        TransactionItemFields["Id"] = "id";
        TransactionItemFields["UnitOfMeasure"] = "units";
    })(TransactionItemFields = exports.TransactionItemFields || (exports.TransactionItemFields = {}));
    var TransactionBillablesFields;
    (function (TransactionBillablesFields) {
        TransactionBillablesFields["Apply"] = "apply";
        TransactionBillablesFields["Doc"] = "doc";
        TransactionBillablesFields["Line"] = "line";
        TransactionBillablesFields["UniqueKey"] = "custcol_brl_t_billable_unique_key";
    })(TransactionBillablesFields = exports.TransactionBillablesFields || (exports.TransactionBillablesFields = {}));
    var TaxDetailsFields;
    (function (TaxDetailsFields) {
        TaxDetailsFields["TaxRate"] = "taxrate";
        TaxDetailsFields["TaxType"] = "taxtype";
        TaxDetailsFields["TaxAmount"] = "taxamount";
        TaxDetailsFields["Transaction"] = "transaction";
        TaxDetailsFields["TaxCode"] = "taxcode";
        TaxDetailsFields["TaxBasis"] = "taxbasis";
        TaxDetailsFields["LineItem"] = "line";
        TaxDetailsFields["Reference"] = "taxdetailsreference";
        TaxDetailsFields["TaxDetailsOverride"] = "taxdetailsoverride";
    })(TaxDetailsFields = exports.TaxDetailsFields || (exports.TaxDetailsFields = {}));
    var TransactionAccountingLineFields;
    (function (TransactionAccountingLineFields) {
        TransactionAccountingLineFields["Debit"] = "debit";
        TransactionAccountingLineFields["Credit"] = "credit";
        TransactionAccountingLineFields["Account"] = "account";
        TransactionAccountingLineFields["Transaction"] = "transaction";
        TransactionAccountingLineFields["TransactionLine"] = "transactionline";
        TransactionAccountingLineFields["AccountingBook"] = "accountingbook";
    })(TransactionAccountingLineFields = exports.TransactionAccountingLineFields || (exports.TransactionAccountingLineFields = {}));
    exports.TransactionTable = "transaction";
    exports.TransactionLineTable = "transactionline";
    exports.TaxDetailsTable = "transactionTaxDetail";
    exports.TransactionShipmentTable = "transactionshipment";
    exports.TransactionAccountingLineTable = "transactionaccountingline";
    exports.IntermediaryFederalTaxRegistration = "intermediaryfederaltaxregistration";
    var TransactionStandardFields;
    (function (TransactionStandardFields) {
        TransactionStandardFields["Id"] = "id";
        TransactionStandardFields["InternalId"] = "internalid";
        TransactionStandardFields["Subsidiary"] = "subsidiary";
        TransactionStandardFields["TransactionNumber"] = "transactionnumber";
        TransactionStandardFields["Number"] = "number";
        TransactionStandardFields["TransactionId"] = "tranid";
        TransactionStandardFields["PONumber"] = "otherrefnum";
        TransactionStandardFields["Memo"] = "memo";
        TransactionStandardFields["RecordType"] = "recordtype";
        TransactionStandardFields["MainLine"] = "mainline";
        TransactionStandardFields["Entity"] = "entity";
        TransactionStandardFields["DueDate"] = "duedate";
        TransactionStandardFields["Terms"] = "terms";
        TransactionStandardFields["Account"] = "account";
        TransactionStandardFields["Location"] = "location";
        TransactionStandardFields["TransactionDate"] = "trandate";
        TransactionStandardFields["Voided"] = "voided";
        TransactionStandardFields["Type"] = "type";
        TransactionStandardFields["Total"] = "total";
        TransactionStandardFields["CreditAmount"] = "creditamount";
        TransactionStandardFields["ForeignCreditAmount"] = "creditfxamount";
        TransactionStandardFields["AmountRemaining"] = "amountremaining";
        TransactionStandardFields["ForeignCurrencyAmountRemaining"] = "fxamountremaining";
        TransactionStandardFields["ShippingMethod"] = "shipmethod";
        TransactionStandardFields["ShippingCost"] = "shippingcost";
        TransactionStandardFields["HandlingCost"] = "handlingcost";
        TransactionStandardFields["ItemFulfillment"] = "itemfulfillment";
        TransactionStandardFields["CreatedFrom"] = "createdfrom";
        TransactionStandardFields["ForeignTotal"] = "foreigntotal";
        TransactionStandardFields["InventoryDetail"] = "inventorydetail";
        TransactionStandardFields["ExchangeRate"] = "exchangerate";
    })(TransactionStandardFields = exports.TransactionStandardFields || (exports.TransactionStandardFields = {}));
    var TransactionLineStandardFields;
    (function (TransactionLineStandardFields) {
        TransactionLineStandardFields["Id"] = "id";
        TransactionLineStandardFields["Subsidiary"] = "subsidiary";
        TransactionLineStandardFields["Transaction"] = "transaction";
        TransactionLineStandardFields["Mainline"] = "mainline";
        TransactionLineStandardFields["ItemType"] = "itemtype";
        TransactionLineStandardFields["NetAmount"] = "netamount";
        TransactionLineStandardFields["GrossAmount"] = "grossamt";
        TransactionLineStandardFields["Item"] = "item";
        TransactionLineStandardFields["IsCOGS"] = "iscogs";
        TransactionLineStandardFields["UnitOfMeasure"] = "units";
        TransactionLineStandardFields["LineItem"] = "linesequencenumber";
        TransactionLineStandardFields["CreatedFrom"] = "createdfrom";
        TransactionLineStandardFields["Location"] = "location";
        TransactionLineStandardFields["Memo"] = "memo";
        TransactionLineStandardFields["DebitForeignAmount"] = "debitforeignamount";
        TransactionLineStandardFields["CreditForeignAmount"] = "creditforeignamount";
        TransactionLineStandardFields["ExpenseAccount"] = "expenseaccount";
        TransactionLineStandardFields["Category"] = "category";
        TransactionLineStandardFields["TransactionLineType"] = "transactionlinetype";
        TransactionLineStandardFields["IsInventoryAffecting"] = "isinventoryaffecting";
        TransactionLineStandardFields["IsCustomGLLine"] = "iscustomglline";
        TransactionLineStandardFields["DoNotDisplayLine"] = "donotdisplayline";
        TransactionLineStandardFields["AccountingLineType"] = "accountinglinetype";
        TransactionLineStandardFields["Amount"] = "amount";
        TransactionLineStandardFields["Quantity"] = "quantity";
    })(TransactionLineStandardFields = exports.TransactionLineStandardFields || (exports.TransactionLineStandardFields = {}));
    var TransactionShipmentFields;
    (function (TransactionShipmentFields) {
        TransactionShipmentFields["TransactionId"] = "doc";
        TransactionShipmentFields["ShippingRate"] = "shippingrate";
        TransactionShipmentFields["HandlingRate"] = "handlingrate";
        TransactionShipmentFields["ShippingMethod"] = "shippingmethod";
    })(TransactionShipmentFields = exports.TransactionShipmentFields || (exports.TransactionShipmentFields = {}));
    var TransactionCnabPaymentFields;
    (function (TransactionCnabPaymentFields) {
        TransactionCnabPaymentFields["PaymentMethod"] = "custbody_brl_tran_l_payment_method";
        TransactionCnabPaymentFields["BarCode"] = "custbody_brl_tran_t_bar_code";
        TransactionCnabPaymentFields["SubsidiaryBankingInformation"] = "custbody_brl_tran_l_subs_bank_info";
        TransactionCnabPaymentFields["BankingInformation"] = "custbody_brl_tran_l_banking_info";
        TransactionCnabPaymentFields["TypeOfPayment"] = "custbody_brl_tran_l_type_of_payment";
        TransactionCnabPaymentFields["TypeOfService"] = "custbody_brl_tran_l_type_of_service";
        TransactionCnabPaymentFields["CentralClearingHouse"] = "custbody_brl_tran_l_cent_clear_house";
        TransactionCnabPaymentFields["DocPurpose"] = "custbody_brl_tran_l_doc_purpose";
        TransactionCnabPaymentFields["TedPurpose"] = "custbody_brl_tran_l_ted_purpose";
        TransactionCnabPaymentFields["QrCode"] = "custbody_brl_tran_t_qr_code";
        TransactionCnabPaymentFields["DeliveryFile"] = "custbody_brl_tran_l_delivery_file";
        TransactionCnabPaymentFields["PaymentFileStatus"] = "custbody_brl_tran_l_paymnt_file_status";
        TransactionCnabPaymentFields["VendorPaymentPreferences"] = "custbody_brl_tran_l_vendor_paymt_pref";
        TransactionCnabPaymentFields["PixTransferMethod"] = "custbody_brl_tran_l_pix_transf_method";
        TransactionCnabPaymentFields["PixKey"] = "custbody_brl_tran_l_pix_key";
        TransactionCnabPaymentFields["DailyInterest"] = "custbody_brl_tran_p_daily_interest";
        TransactionCnabPaymentFields["Fine"] = "custbody_brl_tran_p_fine";
        TransactionCnabPaymentFields["FineAmount"] = "custbody_brl_tran_n_fine_amount";
        TransactionCnabPaymentFields["InterestAmount"] = "custbody_brl_tran_n_interest_amount";
    })(TransactionCnabPaymentFields = exports.TransactionCnabPaymentFields || (exports.TransactionCnabPaymentFields = {}));
    var TransactionCnabPaymentCustpageFields;
    (function (TransactionCnabPaymentCustpageFields) {
        TransactionCnabPaymentCustpageFields["BankSlipDownload"] = "custpage_brl_inst_u_bank_slip";
    })(TransactionCnabPaymentCustpageFields = exports.TransactionCnabPaymentCustpageFields || (exports.TransactionCnabPaymentCustpageFields = {}));
    var AccountingLineTypes;
    (function (AccountingLineTypes) {
        AccountingLineTypes["AccountsPayable"] = "ACCOUNTSPAYABLE";
    })(AccountingLineTypes = exports.AccountingLineTypes || (exports.AccountingLineTypes = {}));
    var TransactionDestination;
    (function (TransactionDestination) {
        TransactionDestination["Intrastate"] = "1";
        TransactionDestination["Interstate"] = "2";
        TransactionDestination["International"] = "3";
    })(TransactionDestination = exports.TransactionDestination || (exports.TransactionDestination = {}));
    var TransactionDirection;
    (function (TransactionDirection) {
        TransactionDirection[TransactionDirection["Incoming"] = 1] = "Incoming";
        TransactionDirection[TransactionDirection["Outgoing"] = 2] = "Outgoing";
    })(TransactionDirection = exports.TransactionDirection || (exports.TransactionDirection = {}));
    var TransactionEntityType;
    (function (TransactionEntityType) {
        TransactionEntityType[TransactionEntityType["Vendor"] = 1] = "Vendor";
        TransactionEntityType[TransactionEntityType["Customer"] = 2] = "Customer";
    })(TransactionEntityType = exports.TransactionEntityType || (exports.TransactionEntityType = {}));
    var TransactionDirectionDestination;
    (function (TransactionDirectionDestination) {
        TransactionDirectionDestination["IncomingIntrastate"] = "1";
        TransactionDirectionDestination["IncomingInterstate"] = "2";
        TransactionDirectionDestination["IncomingInternational"] = "3";
        TransactionDirectionDestination["OutgoingIntrastate"] = "5";
        TransactionDirectionDestination["OutgoingInterstate"] = "6";
        TransactionDirectionDestination["OutgoingInternational"] = "7";
    })(TransactionDirectionDestination = exports.TransactionDirectionDestination || (exports.TransactionDirectionDestination = {}));
    var TransactionLineTypeEnum;
    (function (TransactionLineTypeEnum) {
        TransactionLineTypeEnum["Item"] = "ITEM";
        TransactionLineTypeEnum["Shipping"] = "SHIPPING";
        TransactionLineTypeEnum["Receiveing"] = "RECEIVING";
        TransactionLineTypeEnum["InTransit"] = "INTRANSIT";
    })(TransactionLineTypeEnum = exports.TransactionLineTypeEnum || (exports.TransactionLineTypeEnum = {}));
    var TransactionSublists;
    (function (TransactionSublists) {
        TransactionSublists["Apply"] = "apply";
        TransactionSublists["Item"] = "item";
        TransactionSublists["BillableItem"] = "itemcost";
        TransactionSublists["Installments"] = "installment";
        TransactionSublists["Expense"] = "expense";
        TransactionSublists["BillableTime"] = "time";
        TransactionSublists["BillableExpense"] = "expcost";
    })(TransactionSublists = exports.TransactionSublists || (exports.TransactionSublists = {}));
    var TransactionItemSublistFields;
    (function (TransactionItemSublistFields) {
        TransactionItemSublistFields["Item"] = "item";
        TransactionItemSublistFields["Line"] = "line";
        TransactionItemSublistFields["OrderLine"] = "orderline";
    })(TransactionItemSublistFields = exports.TransactionItemSublistFields || (exports.TransactionItemSublistFields = {}));
    var TransactionApplySublistFields;
    (function (TransactionApplySublistFields) {
        TransactionApplySublistFields["Amount"] = "amount";
        TransactionApplySublistFields["Apply"] = "apply";
        TransactionApplySublistFields["InternalId"] = "internalid";
        TransactionApplySublistFields["InstallmentNumber"] = "installmentnumber";
        TransactionApplySublistFields["TransactionType"] = "trantype";
    })(TransactionApplySublistFields = exports.TransactionApplySublistFields || (exports.TransactionApplySublistFields = {}));
    var TransactionExpensesSublistFields;
    (function (TransactionExpensesSublistFields) {
        TransactionExpensesSublistFields["Category"] = "category";
        TransactionExpensesSublistFields["Amount"] = "amount";
    })(TransactionExpensesSublistFields = exports.TransactionExpensesSublistFields || (exports.TransactionExpensesSublistFields = {}));
    var SearchInstallmentsFormulas;
    (function (SearchInstallmentsFormulas) {
        SearchInstallmentsFormulas["DeliveryFile"] = "formulanumericdeliveryfile";
        SearchInstallmentsFormulas["Installment"] = "formulanumericinstallment";
    })(SearchInstallmentsFormulas = exports.SearchInstallmentsFormulas || (exports.SearchInstallmentsFormulas = {}));
    exports.TransactionTypes = {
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
        InventoryAdjustment: "inventoryadjustment",
        ItemReceipt: "itemreceipt",
        BrlOutboundDelivery: "customsale_brl_outbound_delivery",
        BrlInboundDelivery: "custompurchase_brl_inbound_delivery",
        BrlInboundDeliveryCredit: "custompurchase_brl_inbound_dlvry_cred",
        BrlImportBill: "custompurchase_brl_import_bill",
        FineInterestSale: "customsale_brl_fine_interest",
        FineInterestPurchase: "custompurchase_brl_fine_interest",
        DeliveryJournal: "customtransaction_brl_delivery_journal"
    };
    exports.VendorBillCnab240Fields = [
        TransactionCnabPaymentFields.PaymentMethod,
        TransactionCnabPaymentFields.BarCode,
        TransactionCnabPaymentFields.SubsidiaryBankingInformation,
        TransactionCnabPaymentFields.TypeOfPayment,
        TransactionCnabPaymentFields.TypeOfService,
        TransactionCnabPaymentFields.CentralClearingHouse,
        TransactionCnabPaymentFields.TedPurpose,
        TransactionCnabPaymentFields.DocPurpose,
        TransactionCnabPaymentFields.QrCode,
        TransactionCnabPaymentFields.DeliveryFile,
        TransactionCnabPaymentFields.PaymentFileStatus,
        TransactionCnabPaymentFields.VendorPaymentPreferences
    ];
    exports.VendorPrepaymentCnab240Fields = [
        TransactionCnabPaymentFields.PaymentMethod,
        TransactionCnabPaymentFields.BarCode,
        TransactionCnabPaymentFields.SubsidiaryBankingInformation,
        TransactionCnabPaymentFields.TypeOfPayment,
        TransactionCnabPaymentFields.TypeOfService,
        TransactionCnabPaymentFields.CentralClearingHouse,
        TransactionCnabPaymentFields.TedPurpose,
        TransactionCnabPaymentFields.DocPurpose,
        TransactionCnabPaymentFields.QrCode,
        TransactionCnabPaymentFields.DeliveryFile,
        TransactionCnabPaymentFields.PaymentFileStatus,
        TransactionCnabPaymentFields.VendorPaymentPreferences
    ];
    exports.ExpenseReportCnab240Fields = [
        TransactionCnabPaymentFields.PaymentMethod,
        TransactionCnabPaymentFields.BarCode,
        TransactionCnabPaymentFields.SubsidiaryBankingInformation,
        TransactionCnabPaymentFields.TypeOfPayment,
        TransactionCnabPaymentFields.TypeOfService,
        TransactionCnabPaymentFields.CentralClearingHouse,
        TransactionCnabPaymentFields.TedPurpose,
        TransactionCnabPaymentFields.DocPurpose,
        TransactionCnabPaymentFields.QrCode,
        TransactionCnabPaymentFields.DeliveryFile,
        TransactionCnabPaymentFields.PaymentFileStatus
    ];
    exports.InvoiceCnab400and750Fields = [
        TransactionCnabPaymentFields.SubsidiaryBankingInformation,
        TransactionCnabPaymentFields.PaymentMethod,
        TransactionCnabPaymentFields.DeliveryFile,
        TransactionCnabPaymentFields.PaymentFileStatus,
        TransactionCnabPaymentFields.PixTransferMethod,
        TransactionCnabPaymentFields.PixKey,
        TransactionCnabPaymentFields.Fine,
        TransactionCnabPaymentFields.DailyInterest
    ];
});
// Stryker restore all
