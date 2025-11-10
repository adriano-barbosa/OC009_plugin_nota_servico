/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define([
    "require",
    "exports",
    "N/search",
    "../src/enum/certifiedEDocumentStatusEnum",
    "../src/lib/logUtilsLib",
    "../src/lib/transactionLib",
    "../src/types/address",
    "../src/types/cest",
    "../src/types/cfop",
    "../src/types/city",
    "../src/types/crtCode",
    "../src/types/customer",
    "../src/dao/dao",
    "../src/types/dao",
    "../src/types/eDocumentCategory",
    "../src/types/estimatedTax",
    "../src/types/goodsReturn",
    "../src/types/ipiLegalFramingCode",
    "../src/types/itemCode",
    "../src/types/item",
    "../src/types/itemOrigin",
    "../src/types/shippingServiceType",
    "../src/types/subsidiary",
    "../src/types/taxMapping",
    "../src/types/taxType",
    "../src/types/transactionNature",
    "../src/types/vendor",
    "../src/types/modeOfImport",
    "../src/types/importBill",
    "../src/types/internationalTransportationMethod",
    "../src/types/lineOfBusiness",
    "../src/types/unitsOfMeasure",
    "../src/types/countryCodeMapping",
    "../src/types/country"
], function (
    require,
    exports,
    search,
    certifiedEDocumentStatusEnum_1,
    logUtilsLib_1,
    transactionLib_1,
    address_1,
    cest_1,
    cfop_1,
    city_1,
    crtCode_1,
    customer_1,
    dao_1,
    dao_2,
    eDocumentCategory_1,
    estimatedTax_1,
    goodsReturn_1,
    ipiLegalFramingCode_1,
    itemCode_1,
    item_1,
    itemOrigin_1,
    shippingServiceType_1,
    subsidiary_1,
    taxMapping_1,
    taxType_1,
    transactionNature_1,
    vendor_1,
    modeOfImport_1,
    importBill_1,
    internationalTransportationMethod_1,
    lineOfBusiness_1,
    unitsOfMeasure_1,
    countryCodeMapping_1,
    country_1
) {
    exports.InvoiceRecordType = "invoice";
    exports.CashSaleRecordType = "cashsale";
    exports.TransactionRecordType = "transaction";
    exports.TaxDetailsSublistId = "taxdetails";
    exports.ItemSublistId = "item";
    var TransactionBodyCustomFieldRecordType = "transactionbodycustomfield";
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
        TransactionItemFields["ItemType"] = "itemtype";
        TransactionItemFields["TransactionDiscountItem"] = "transactiondiscount";
        TransactionItemFields["Rate"] = "rate";
        TransactionItemFields["RatePercent"] = "ratepercent";
        TransactionItemFields["RateAmount"] = "rateamount";
        TransactionItemFields["Quantity"] = "quantity";
        TransactionItemFields["Subsidiary"] = "subsidiary";
        TransactionItemFields["CFOP"] = "custcol_ftebr_l_cfop_code";
        TransactionItemFields["Memo"] = "memo";
        TransactionItemFields["Reference"] = "taxdetailsreference";
        TransactionItemFields["Location"] = "location";
        TransactionItemFields["CFOPCodeDisplay"] = "custcol_ftebr_l_cfop_codedisp";
        TransactionItemFields["Transaction"] = "transaction";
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
        TransactionLineStandardFields["unitOfMeasure"] = "units";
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
        BrlOutboundDelivery: "customsale_brl_outbound_delivery",
        BrlInboundDelivery: "custompurchase_brl_inbound_delivery",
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

    var queryTransactionCustomDataSourceFieldsSuiteQL = function (transactionId, transactionType) {
        try{
              var multiplier = transactionType == goodsReturn_1.GoodsReturnCustomTransactionType || transactionType == importBill_1.ImportBillTransactionType ? "1" : "-1";
              var isIncomingTransaction = (0, transactionLib_1.getTransactionEntityType)(transactionType) === TransactionEntityType.Vendor;
              var entityTable = isIncomingTransaction ? vendor_1.VendorTable : customer_1.CustomerTable;
              var entityFields = isIncomingTransaction ? vendor_1.VendorFields : customer_1.CustomerFields;
              var sql = `
              SELECT ${exports.TransactionTable}.${TransactionStandardFields.Id},
                     NVL(${exports.TransactionTable}.${TransactionStandardFields.TransactionNumber}, ${exports.TransactionTable}.${TransactionStandardFields.Number}) AS transactionnumber,
                     ${exports.TransactionTable}.${TransactionStandardFields.RecordType},
                     ${exports.TransactionTable}.${TransactionFields.SubsidiaryFederalTaxRegistration},
                     ${exports.TransactionTable}.${TransactionFields.CustomerFederalTaxRegistration},
                     ${exports.TransactionTable}.${TransactionFields.EDocumentBulkNumber},
                     ${exports.TransactionTable}.${TransactionFields.RpsNumber},
                     ${exports.TransactionTable}.${TransactionFields.RpsSeries},
                     ${exports.TransactionTable}.${TransactionFields.CertifiedDocumentNumber},
                     ${exports.TransactionTable}.${TransactionFields.CertifiedDocumentSeries},
                     ${exports.TransactionTable}.${TransactionFields.AdditionalInformation},
                     ${certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId}.${dao_2.CustomListFields.ScriptId} as ${certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias},
                     ${exports.TransactionTable}.${TransactionFields.EDocumentCategory},
                     ${exports.TransactionTable}.${TransactionFields.AccessKey},
                     ${exports.TransactionTable}.${TransactionFields.CertificationProtocol},
                     ${exports.TransactionTable}.${TransactionFields.ReferencedElectronicInvoice},
                     TO_CHAR(${exports.TransactionTable}.${TransactionFields.CertificationDate}, 'YYYY-MM-DD"T"HH24:MI:SS') as ${TransactionFields.CertificationDate},
                     TO_CHAR(${exports.TransactionTable}.${TransactionFields.CreatedDate}, 'YYYY-MM-DD"T"HH24:MI:SS') as ${TransactionFields.CreatedDate},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.Name},
                     ${shippingServiceType_1.ShippingServiceTypeTable}.${shippingServiceType_1.ShippingServiceTypeFields.Name} AS shippingservicetype,
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.ANTTCode},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.LicensePlate},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.LicensePlateState},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.FederalTaxRegistration},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.Address},
                     carrierAddressCity.${city_1.CityFields.Name} AS carriercityname,
                     carrierAddressCity.${city_1.CityFields.SiafiCode} AS carrierSiafiCityCode,
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.State},
                     ${exports.TransactionTable}.${TransactionCarrierInformationFields.StateTaxRegistration},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.Quantity},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.Species},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.Brand},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.Numbering},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.GrossWeight},
                     ${exports.TransactionTable}.${TransactionShipmentInformationFields.NetWeight},
                     TO_CHAR(${exports.TransactionTable}.${TransactionFields.RpsDate}, 'YYYY-MM-DD"T"HH24:MI:SS') as ${TransactionFields.RpsDate},
                     ${exports.TransactionTable}.${TransactionFields.TransactionNature},
                     ${exports.TransactionTable}.${TransactionFields.MarketplacePlatformIntermediary},
                     marketpacePlatformIntermediary.${vendor_1.VendorFields.FederalTaxRegistration} AS ${exports.IntermediaryFederalTaxRegistration},
                     marketpacePlatformIntermediary.${vendor_1.VendorFields.SubsidiaryIdInMarketplace},
                     ${transactionNature_1.TransactionNatureTable}.${transactionNature_1.TransactionNatureFields.Name},
                     ${transactionNature_1.TransactionNatureTable}.${transactionNature_1.TransactionNatureFields.ExternalId},
                     ${exports.TransactionLineTable}.${TransactionItemFields.Line},
                     ${exports.TransactionLineTable}.${TransactionItemFields.Line} AS originallinesequence,
                     ${unitsOfMeasure_1.UnitsOfMeasureTable}.${unitsOfMeasure_1.UnitsOfMeasureFields.Abbreviation} AS units,
                     ${cfop_1.CFOPTable}.${cfop_1.CFOPFields.Name} AS cfop,
                     ${exports.TransactionLineTable}.${TransactionItemFields.Subsidiary},
                     ${exports.TransactionLineTable}.${TransactionItemFields.ItemType},
                     ${exports.TransactionLineTable}.${TransactionBillablesFields.UniqueKey},
                     ${exports.TransactionLineTable}.${TransactionItemFields.Rate},
                     ${exports.TransactionLineTable}.${TransactionItemFields.RateAmount},
                     (${exports.TransactionLineTable}.${TransactionItemFields.Quantity} * ${multiplier}) AS ${TransactionItemFields.Quantity},
                     COALESCE(${exports.TransactionLineTable}.${TransactionItemFields.Memo}, ${item_1.ItemTable}.${item_1.ItemFields.Description}, ${item_1.ItemTable}.${item_1.ItemFields.ItemName}) as itemdescription,
                     ${exports.TransactionLineTable}.${TransactionItemFields.TransactionDiscountItem},
                     ${exports.TransactionLineTable}.${TransactionItemFields.RatePercent},
                     ${item_1.ItemTable}.${item_1.ItemFields.ItemName},
                     item.custitem_fte_item_l_itemcode,
                     ${item_1.ItemTable}.${item_1.ItemFields.DisplayName},
                     ${item_1.ItemTable}.${item_1.ItemFields.Id} as iteminternalid,
                     ${itemCode_1.ItemCodeTable}.${itemCode_1.ItemCodeFields.Code},
                     ${itemCode_1.ItemCodeTable}.${itemCode_1.ItemCodeFields.Name} as itemcodedescription,
                     ${itemOrigin_1.ItemOriginTable}.${itemOrigin_1.ItemOriginFields.Name} as itemorigin,
                     ${ipiLegalFramingCode_1.IpiLegalFramingCodeTable}.${ipiLegalFramingCode_1.IpiLegalFramingCodeFields.Code} as ipilegalframingcode,
                     (${exports.TransactionLineTable}.${TransactionLineStandardFields.NetAmount} * ${multiplier}) AS ${TransactionLineStandardFields.NetAmount},
                     (${exports.TransactionLineTable}.${TransactionLineStandardFields.GrossAmount} * ${multiplier}) AS ${TransactionLineStandardFields.GrossAmount},
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.CreatedFrom},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.FederalTaxRegistration},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.StateTaxRegistration},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.CulturalSponsor},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.SuiteTaxLatamTaxRegime},
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.Fax},
                     ${crtCode_1.CrtCodeTable}.${crtCode_1.CrtCodeFields.CrtCode},
                     NVL(${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.LegalName}, ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.Name}) AS subsidiaryname,
                     ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxRate},
                     ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxType},
                     (${exports.TaxDetailsTable}.${TaxDetailsFields.TaxAmount} * ${multiplier}) AS ${TaxDetailsFields.TaxAmount},
                     ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxCode},
                     ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxBasis},
                     ${taxType_1.TaxTypeTable}.${taxType_1.TaxTypeFields.isWithHolding},
                     ${taxType_1.TaxTypeTable}.${taxType_1.TaxTypeFields.TaxInNetAmount},
                     ${taxMapping_1.TaxAliasTable}.${taxMapping_1.TaxAliasFields.TaxAlias},
                     ${entityTable}.${entityFields.CompanyName},
                     ${entityTable}.${entityFields.FirstName},
                     ${entityTable}.${entityFields.LastName},
                     ${entityTable}.${entityFields.FederalTaxRegistration},
                     ${entityTable}.${entityFields.StateTaxRegistration},
                     ${entityTable}.${entityFields.MunicipalTaxRegistration},
                     ${entityTable}.${entityFields.Type},
                     ${entityTable}.${entityFields.Email},
                     ${entityTable}.${entityFields.Phone},
                     ${entityTable}.${entityFields.SuframaRegistration},
                     ${cest_1.CestTable}.${cest_1.CestFields.Code},
                     shippingAddress.${address_1.AddressFields.Zip} AS shippingzip,
                     shippingAddress.${address_1.AddressFields.Street} AS shippingstreet,
                     shippingAddress.${address_1.AddressFields.District} AS shippingdistrict,
                     shippingAddress.${address_1.AddressFields.State} AS shippingstate,
                     shippingAddress.${address_1.AddressFields.Number} AS shippingnumber,
                     shippingAddress.${address_1.AddressFields.Country} AS shippingcountry,
                     shippingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Code} AS shippingcountrycode,
                     shippingAddressCity.${city_1.CityFields.IbgeCode} AS shippingcitycode,
                     shippingAddressCity.${city_1.CityFields.Name} AS shippingcityname,
                     shippingAddressCity.${city_1.CityFields.SiafiCode} AS shippingSiafiCityCode,
                     billingAddress.${address_1.AddressFields.Zip} AS billingzip,
                     billingAddress.${address_1.AddressFields.Street} AS billingstreet,
                     billingAddress.${address_1.AddressFields.District} AS billingdistrict,
                     billingAddress.${address_1.AddressFields.State} AS billingstate,
                     billingAddress.${address_1.AddressFields.Number} AS billingnumber,
                     billingAddress.${address_1.AddressFields.Country} AS billingcountry,
                     billingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Code} AS billingcountrycode,
                     billingAddressCity.${city_1.CityFields.IbgeCode} AS billingcitycode,
                     NVL(billingAddressCity.${city_1.CityFields.Name}, billingAddress.${address_1.AddressFields.City}) AS billingcityname,
                     billingAddressCity.${city_1.CityFields.SiafiCode} AS billingSiafiCityCode,
                     subsidiaryAddressTable.${address_1.AddressFields.Zip} AS subsidiaryzip,
                     subsidiaryAddressTable.${address_1.AddressFields.Street} AS subsidiarystreet,
                     subsidiaryAddressTable.${address_1.AddressFields.District} AS subsidiarydistrict,
                     subsidiaryAddressTable.${address_1.AddressFields.State} AS subsidiarystate,
                     subsidiaryAddressTable.${address_1.AddressFields.Number} AS subsidiarynumber,
                     subsidiaryAddressTable.${address_1.AddressFields.Country} AS subsidiarycountry,
                     subsidiaryAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Code} AS subsidiarycountrycode,
                     subsidiaryAddressTable.${address_1.AddressFields.Phone} AS subsidiaryphone,
                     subsidiaryAddressCity.${city_1.CityFields.IbgeCode} AS subsidiarycitycode,
                     subsidiaryAddressCity.${city_1.CityFields.Name} AS subsidiarycityname,
                     subsidiaryAddressCity.${city_1.CityFields.SiafiCode} AS subsidiarySiafiCityCode,
                     subsidiaryShippingAddress.${address_1.AddressFields.Zip} AS subsidiaryshippingzip,
                     subsidiaryShippingAddress.${address_1.AddressFields.Street} AS subsidiaryshippingstreet,
                     subsidiaryShippingAddress.${address_1.AddressFields.District} AS subsidiaryshippingdistrict,
                     subsidiaryShippingAddress.${address_1.AddressFields.State} AS subsidiaryshippingstate,
                     subsidiaryShippingAddress.${address_1.AddressFields.Number} AS subsidiaryshippingnumber,
                     subsidiaryShippingAddress.${address_1.AddressFields.Country} AS subsidiaryshippingcountry,
                     subsidiaryShippingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Code} AS subsidiaryshippingcountrycode,
                     subsidiaryShippingAddress.${address_1.AddressFields.Phone} AS subsidiaryshippingphone,
                     subsidiaryShippingAddressCity.${city_1.CityFields.IbgeCode} AS subsidiaryshippingcitycode,
                     subsidiaryShippingAddressCity.${city_1.CityFields.Name} AS subsidiaryshippingcityname,
                     subsidiaryShippingAddressCity.${city_1.CityFields.SiafiCode} AS subsidiaryshippingSiafiCityCode,
                     ${exports.TransactionShipmentTable}.${TransactionShipmentFields.ShippingRate},
                     ${exports.TransactionShipmentTable}.${TransactionShipmentFields.HandlingRate},
                     ${eDocumentCategory_1.EDocumentCategoryTable}.${eDocumentCategory_1.EDocumentCategoryFields.ExternalId} AS categoryexternalid,
                     NVL(estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem}, estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem}) as ${estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem},
                     NVL(estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem}, estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem}) as ${estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem},
                     NVL(estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.StateTaxRate}, estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.StateTaxRate}) as ${estimatedTax_1.EstimatedTaxFields.StateTaxRate},
                     NVL(estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate}, estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate}) as ${estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate},
                     ${exports.TransactionTable}.${TransactionFields.ImportDeclarationNumber},
                     TO_CHAR(${exports.TransactionTable}.${TransactionFields.ImportRegistrationDate}, 'YYYY-MM-DD"T"HH24:MI:SS') AS ${TransactionFields.ImportRegistrationDate},
                     ${exports.TransactionTable}.${TransactionFields.PlaceClearance},
                     TO_CHAR(${exports.TransactionTable}.${TransactionFields.ClearanceDate}, 'YYYY-MM-DD"T"HH24:MI:SS') AS ${TransactionFields.ClearanceDate},
                     ${exports.TransactionTable}.${TransactionFields.InternationalTransportationMethod},
                     ${internationalTransportationMethod_1.InternationalTransportationMethodListId}.${internationalTransportationMethod_1.InternationalTransportationMethodFields.ScriptId} AS internationaltransportationmethodexternalid,
                     ${exports.TransactionTable}.${TransactionFields.ModeImport},
                     ${modeOfImport_1.ModeOfImportTable}.${modeOfImport_1.ModeOfImportFields.ScriptId} AS modeimportexternalid,
                     ${exports.TransactionTable}.${TransactionFields.ExporterCode},
                     ${exports.TransactionTable}.${TransactionFields.AdditionNumber},
                     ${exports.TransactionTable}.${TransactionFields.AdditionSequentialNumber},
                     ${exports.TransactionTable}.${TransactionFields.ForeignManufacturerCode},
                     ${exports.TransactionTable}.${TransactionFields.NumberDrawbackConcessionAct},
                     ${exports.TransactionTable}.${TransactionFields.FCIControlNumber},
                     placeClearance.${city_1.CityFields.Name} AS placeclearance,
                     subsidiarylob.${lineOfBusiness_1.LineOfBusinessFields.ExternalId} AS subsidiarylob
              FROM   ${exports.TransactionTable} (NOLOCK)
              INNER JOIN ${transactionNature_1.TransactionNatureTable} (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.TransactionNature} = ${transactionNature_1.TransactionNatureTable}.${transactionNature_1.TransactionNatureFields.Id})
              INNER JOIN ${exports.TransactionLineTable} (NOLOCK) ON (
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.Transaction} = ${exports.TransactionTable}.${TransactionLineStandardFields.Id} AND
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.Mainline} = 'F' AND
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.IsCOGS} = 'F' AND
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.DoNotDisplayLine} = 'F' AND
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.IsCustomGLLine} = 'F' AND (
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.ItemType} NOT IN ('TaxItem', 'ShipItem') OR
                     (${exports.TransactionLineTable}.${TransactionLineStandardFields.ItemType} IS NULL AND transactionline.${TransactionBillablesFields.UniqueKey} IS NOT NULL)
                     ))
              INNER JOIN ${subsidiary_1.SubsidiaryTable} (NOLOCK) ON (
                     ${exports.TransactionLineTable}.${TransactionItemFields.Subsidiary} = ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.Id})
              INNER JOIN ${address_1.SubsidiaryMainAddressTable} as subsidiaryAddressTable (NOLOCK) ON (
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.MainAddress} = subsidiaryAddressTable.${address_1.AddressFields.Id})
              LEFT JOIN ${country_1.CountryTable} AS subsidiaryMainAddressCountry (NOLOCK) ON (
                     subsidiaryMainAddressCountry.${country_1.CountryFields.Code} = subsidiaryAddressTable.${address_1.AddressFields.Country})
              LEFT JOIN ${countryCodeMapping_1.CountryCodeMappingRecordType} AS subsidiaryAddressCountryCode (NOLOCK) ON (
                     subsidiaryAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Country} = subsidiaryMainAddressCountry.${country_1.CountryFields.Id})
              LEFT JOIN ${address_1.SubsidiaryShippingAddressTable} (NOLOCK) subsidiaryShippingAddress ON (
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.ShippingAddress} = subsidiaryShippingAddress.${address_1.AddressFields.Id})
              LEFT JOIN ${country_1.CountryTable} AS subsidiaryShippingCountry (NOLOCK) ON (
                     subsidiaryShippingCountry.${country_1.CountryFields.Code} = subsidiaryShippingAddress.${address_1.AddressFields.Country})
              LEFT JOIN ${countryCodeMapping_1.CountryCodeMappingRecordType} AS subsidiaryShippingAddressCountryCode (NOLOCK) ON (
                     subsidiaryShippingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Country} = subsidiaryShippingCountry.${country_1.CountryFields.Id})
              INNER JOIN ${entityTable} (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.Entity} = ${entityTable}.${entityFields.Id})
              INNER JOIN ${address_1.EntityAddressTable} AS billingAddress (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.BillingAddress} = billingAddress.${address_1.AddressFields.Id})
              LEFT JOIN ${country_1.CountryTable} AS billingAddressCountry (NOLOCK) ON (
                     billingAddressCountry.${country_1.CountryFields.Code} = billingAddress.${address_1.AddressFields.Country})
              LEFT JOIN ${countryCodeMapping_1.CountryCodeMappingRecordType} AS billingAddressCountryCode (NOLOCK) ON (
                     billingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Country} = billingAddressCountry.${country_1.CountryFields.Id})
              LEFT JOIN ${item_1.ItemTable} (NOLOCK) ON (
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.Item} = ${item_1.ItemTable}.${item_1.ItemFields.Id})
              LEFT JOIN ${address_1.EntityAddressTable} AS shippingAddress (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.ShippingAddress} = shippingAddress.${address_1.AddressFields.Id})
              LEFT JOIN ${country_1.CountryTable} AS shippingAddressCountry (NOLOCK) ON (
                     shippingAddressCountry.${country_1.CountryFields.Code} = shippingAddress.${address_1.AddressFields.Country})
              LEFT JOIN ${countryCodeMapping_1.CountryCodeMappingRecordType} AS shippingAddressCountryCode (NOLOCK) ON (
                     shippingAddressCountryCode.${countryCodeMapping_1.CountryCodeMappingFields.Country} = shippingAddressCountry.${country_1.CountryFields.Id})
              LEFT JOIN ${city_1.CityTable} AS subsidiaryAddressCity (NOLOCK) ON (
                     subsidiaryAddressCity.${city_1.CityFields.Id} = subsidiaryAddressTable.${address_1.AddressFields.CityBRL})
              LEFT JOIN ${city_1.CityTable} AS subsidiaryShippingAddressCity (NOLOCK) ON (
                     subsidiaryShippingAddressCity.${city_1.CityFields.Id} = subsidiaryShippingAddress.${address_1.AddressFields.CityBRL})
              LEFT JOIN ${city_1.CityTable} AS billingAddressCity (NOLOCK) ON (
                     billingAddressCity.${city_1.CityFields.Id} = billingAddress.${address_1.AddressFields.CityBRL})
              LEFT JOIN ${city_1.CityTable} AS shippingAddressCity (NOLOCK) ON (
                     shippingAddressCity.${city_1.CityFields.Id} = shippingAddress.${address_1.AddressFields.CityBRL})
              LEFT JOIN ${city_1.CityTable} AS carrierAddressCity (NOLOCK) ON (
                     carrierAddressCity.${city_1.CityFields.Id} = ${exports.TransactionTable}.${TransactionCarrierInformationFields.City})
              LEFT JOIN ${cfop_1.CFOPTable} (NOLOCK) ON (
                     ${cfop_1.CFOPTable}.${cfop_1.CFOPFields.Id} = ${exports.TransactionLineTable}.${TransactionItemFields.CFOP})
              LEFT JOIN ${exports.TaxDetailsTable} (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionStandardFields.Id} = ${exports.TaxDetailsTable}.${TaxDetailsFields.Transaction} AND
                     ${exports.TransactionLineTable}.${TransactionLineStandardFields.Id} = ${exports.TaxDetailsTable}.${TaxDetailsFields.LineItem})
              LEFT JOIN ${taxType_1.TaxTypeTable} (NOLOCK) ON (
                     ${taxType_1.TaxTypeTable}.${taxType_1.TaxTypeFields.Id} = ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxType} AND ${taxType_1.TaxTypeTable}.${taxType_1.TaxTypeFields.isInactive} = 'F')
              LEFT JOIN ${taxMapping_1.TaxAliasTable} (NOLOCK) ON (
                     ${taxMapping_1.TaxAliasTable}.${taxMapping_1.TaxAliasFields.TaxCode} = ${exports.TaxDetailsTable}.${TaxDetailsFields.TaxCode})
              LEFT JOIN ${itemCode_1.ItemCodeTable} (NOLOCK) ON (
                     ${itemCode_1.ItemCodeTable}.${itemCode_1.ItemCodeFields.Id} = item.custitem_fte_item_l_itemcode)
              LEFT JOIN ${shippingServiceType_1.ShippingServiceTypeTable} (NOLOCK) ON (
                     ${shippingServiceType_1.ShippingServiceTypeTable}.${shippingServiceType_1.ShippingServiceTypeFields.Id} = ${exports.TransactionTable}.${TransactionCarrierInformationFields.ShippingServiceType})
              LEFT JOIN ${exports.TransactionLineTable} as goodsreturntranline (NOLOCK) ON (
                     goodsreturntranline.${TransactionLineStandardFields.Id} = ${exports.TransactionLineTable}.${TransactionLineStandardFields.Id} AND goodsreturntranline.${TransactionLineStandardFields.Transaction} = ${exports.TransactionTable}.${TransactionStandardFields.Id} AND goodsreturntranline.${TransactionLineStandardFields.Mainline} = 'F' AND goodsreturntranline.${TransactionLineStandardFields.IsCOGS} = 'F' AND goodsreturntranline.${TransactionLineStandardFields.ItemType} NOT IN ('TaxItem', 'ShipItem') and goodsreturntranline.${TransactionLineStandardFields.CreatedFrom} IS NOT NULL)
              LEFT JOIN ${itemOrigin_1.ItemOriginTable} (NOLOCK) ON (
                     ${itemOrigin_1.ItemOriginTable}.${itemOrigin_1.ItemOriginFields.Id} = ${item_1.ItemTable}.${item_1.ItemFields.Origin})
              LEFT JOIN ${ipiLegalFramingCode_1.IpiLegalFramingCodeTable} (NOLOCK) ON (
                     ${ipiLegalFramingCode_1.IpiLegalFramingCodeTable}.${ipiLegalFramingCode_1.IpiLegalFramingCodeFields.Id} = ${item_1.ItemTable}.${item_1.ItemFields.IpiLegalFramingCode})
              LEFT JOIN ${exports.TransactionShipmentTable} (NOLOCK) ON (
                     ${exports.TransactionShipmentTable}.${TransactionShipmentFields.TransactionId} = ${exports.TransactionTable}.${TransactionStandardFields.Id})
              LEFT JOIN ${cest_1.CestTable} (NOLOCK) ON (
                     ${item_1.ItemTable}.${item_1.ItemFields.CestCode} = ${cest_1.CestTable}.${cest_1.CestFields.Id})
              LEFT JOIN ${crtCode_1.CrtCodeTable} (NOLOCK) ON (
                     ${subsidiary_1.SubsidiaryTable}.${subsidiary_1.SubsidiaryFields.CrtCode} = ${crtCode_1.CrtCodeTable}.${crtCode_1.CrtCodeFields.Id})
              LEFT JOIN ${eDocumentCategory_1.EDocumentCategoryTable} (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.EDocumentCategory} = ${eDocumentCategory_1.EDocumentCategoryTable}.${eDocumentCategory_1.EDocumentCategoryFields.Id})
              LEFT JOIN ${certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId} (NOLOCK) ON (
                     ${exports.TransactionTable}.${TransactionFields.EDocumentStatus} = ${certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId}.${dao_2.CustomListFields.Id})
              LEFT JOIN ${estimatedTax_1.EstimatedTaxRecordType} as estimatedtaxes_item (NOLOCK) ON (
                     estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.Item} = ${item_1.ItemTable}.${item_1.ItemFields.Id} AND
                     estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.ItemCode} = ${itemCode_1.ItemCodeTable}.${itemCode_1.ItemCodeFields.Id}) AND (
                     estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.EffectiveFrom} <= ${exports.TransactionTable}.${TransactionStandardFields.TransactionDate} AND
                     estimatedtaxes_item.${estimatedTax_1.EstimatedTaxFields.EffetiveUntil} >= ${exports.TransactionTable}.${TransactionStandardFields.TransactionDate})
              LEFT JOIN ${estimatedTax_1.EstimatedTaxRecordType} as estimatedtaxes_itemcode (NOLOCK) ON (
                     estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.ItemCode} = ${itemCode_1.ItemCodeTable}.${itemCode_1.ItemCodeFields.Id} AND
                     estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.Item} IS NULL) AND (
                     estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.EffectiveFrom} <= ${exports.TransactionTable}.${TransactionStandardFields.TransactionDate} AND
                     estimatedtaxes_itemcode.${estimatedTax_1.EstimatedTaxFields.EffetiveUntil} >= ${exports.TransactionTable}.${TransactionStandardFields.TransactionDate})
              LEFT JOIN ${internationalTransportationMethod_1.InternationalTransportationMethodListId} (NOLOCK) ON (
                     ${internationalTransportationMethod_1.InternationalTransportationMethodListId}.${internationalTransportationMethod_1.InternationalTransportationMethodFields.Id} = ${exports.TransactionTable}.${TransactionFields.InternationalTransportationMethod})
              LEFT JOIN ${modeOfImport_1.ModeOfImportTable} (NOLOCK) ON (
                     ${modeOfImport_1.ModeOfImportTable}.${modeOfImport_1.ModeOfImportFields.Id} = ${exports.TransactionTable}.${TransactionFields.ModeImport})
              LEFT JOIN ${city_1.CityTable} AS placeClearance (NOLOCK) ON (
                     placeClearance.${city_1.CityFields.Id} = ${exports.TransactionTable}.${TransactionFields.PlaceClearance})
              LEFT JOIN ${vendor_1.VendorTable} AS marketpacePlatformIntermediary (NOLOCK) ON (
                     marketpacePlatformIntermediary.${vendor_1.VendorFields.Id} = ${exports.TransactionTable}.${TransactionFields.MarketplacePlatformIntermediary})
              LEFT JOIN ${lineOfBusiness_1.LineOfBusinessRecordType} AS subsidiarylob (NOLOCK) ON (
                     subsidiarylob.${lineOfBusiness_1.LineOfBusinessFields.Id} = subsidiary.${subsidiary_1.SubsidiaryFields.LineOfBusiness})
              LEFT JOIN ${unitsOfMeasure_1.UnitsOfMeasureTable} (NOLOCK) ON (
                     ${unitsOfMeasure_1.UnitsOfMeasureTable}.${unitsOfMeasure_1.UnitsOfMeasureFields.InternalId} = ${exports.TransactionLineTable}.${TransactionLineStandardFields.unitOfMeasure})
              WHERE ${exports.TransactionTable}.${TransactionStandardFields.Id} = ${transactionId} AND ((transactionline.mainLine = 'T' OR transactionline. itemtype = 'Discount' ) OR transactionline.custcol_nts_emite_nfs = 'T')
       `;
              (0, logUtilsLib_1.logLargeText)(sql, logUtilsLib_1.LogType.Debug, "queryTransactionCustomDataSourceFieldsSuiteQL sql pt");
              return new dao_1.QueryWrapper().runSuiteQL(sql);
       }catch(err){
              log.error("Error executing", err)
       }
    };
    exports.queryTransactionCustomDataSourceFieldsSuiteQL = queryTransactionCustomDataSourceFieldsSuiteQL;
});