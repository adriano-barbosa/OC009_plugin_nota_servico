/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Constants = void 0;
    var Constants = /** @class */ (function () {
        function Constants() {
        }
        Constants.SUITEAPP_NAME = "Brazil Localization";
        Constants.SUITEAPP_VERSION = "1.3.7"; // replaced by gulp step replaceSuiteAppVersionConst
        Constants.SUITEAPP_ID = "com.netsuite.brazillocalization";
        Constants.DEFAULT_TRANSLATION_COLLECTION = "custcollection_brl";
        Constants.ECS_API_BRL_NAME = "brl";
        Constants.LFB_API_BRL_NAME = "brl";
        Constants.ECS_API_BRL_UUID = "5b85f7de-a072-4954-9ee7-a6e853d72f0c";
        Constants.SLE_API_BRL_UUID = "8db3a590-ea59-40cd-ac83-337fe17d11d5";
        Constants.LFB_API_BRL_UUID = "0235e8a2-c996-4ce7-92c1-07ffbbb5d046";
        Constants.LOCALE_PT_BR = "pt_BR";
        Constants.LOCALE_ES_AR = "es_AR";
        Constants.LOCALE_EN_US = "en_US ";
        Constants.CUSTOM_RECORD_PREFIX = "custrecord";
        Constants.AUTO_LOT_NUMBERING_SUITEAPP_ID = "com.netsuite.autolotnumbering";
        Constants.BANKING_INTEGRATION_SERVICE_SUITEAPP_ID = "com.netsuite.bankingintegrationservice";
        // URLs
        Constants.CUSTOM_RECORD_ENTRY = "custrecordentry";
        Constants.CUSTOM_RECORD_ENTRY_LIST = "custrecordentrylist";
        Constants.CUSTOM_SALE_TRANSACTION_ENTRY = "cutrsale";
        Constants.CUSTOM_PURCHASE_TRANSACTION_ENTRY = "cutrprch";
        Constants.TRANSACTION_LIST_URL = "transactionlist";
        Constants.CUSTOM_TYPE_URL_PARAM = "customtype=";
        Constants.CUSTOM_SALE_TRANSACTION_URL_PARAM = "Transaction_TYPE=CuTrSale";
        Constants.CUSTOM_PURCHASE_TRANSACTION_URL_PARAM = "Transaction_TYPE=CuTrPrch";
        Constants.CORRECTION_LETTER_TERMS = "A Carta de Corre\u00E7\u00E3o \u00E9 disciplinada pelo par\u00E1grafo 1\u00BA do art. 7\u00BA do Conv\u00EAnio S/N, de 15 de Dezembro de 1970 e pode ser utilizada para regulariza\u00E7\u00E3o de erro ocorrido na emiss\u00E3o de documento fiscal, desde que o erro n\u00E3o esteja relacionado com:</br>\n    I - as vari\u00E1veis que determinam o valor do imposto, tais como: base de c\u00E1lculo, al\u00EDquota, diferen\u00E7a de pre\u00E7o, quantidade, valor da opera\u00E7\u00E3o ou da presta\u00E7\u00E3o.</br>\n    II - a corre\u00E7\u00E3o de dados cadastrais que impliquem mudan\u00E7a do remetente ou do destinat\u00E1rio.</br>\n    III - a data de emiss\u00E3o ou de sa\u00EDda.";
        Constants.PURCHASE_RECORD_TYPES = [
            "purchaseorder",
            "vendorbill",
            "vendorcredit",
            "vendorreturnauthorization",
            "custompurchase_brl_inbound_delivery",
            "custompurchase_brl_inbound_dlvry_cred",
            "custompurchase_brl_import_bill",
            "custompurchase_brl_fine_interest"
        ];
        Constants.CANCELATION_ACCOUNT_NOT_FOUND = "CANCELATION_ACCOUNT_NOT_FOUND";
        Constants.RETURN_GOODS_ACCOUNT_NOT_FOUND = "RETURN_GOODS_ACCOUNT_NOT_FOUND";
        Constants.FINE_INTEREST_SPA_URL = "/spa-app/com.netsuite.brazillocalization/fine-interest-charges";
        Constants.CNAB_DELIVERY_FILE_SPA_URL = "/spa-app/com.netsuite.brazillocalization/cnab";
        Constants.SALES_DISCOUNT_SPA_URL = "/spa-app/com.netsuite.brazillocalization/sales-discount";
        Constants.RECORD_SEARCH_URL = "/app/common/search/search.nl?searchtype=Custom&rectype={1}";
        Constants.TRANSACTION_SALE_SEARCH_URL = "/app/common/search/search.nl?searchtype=Transaction&Transaction_TYPE=CuTrSale{1}";
        Constants.TRANSACTION_PURCHASE_SEARCH_URL = "/app/common/search/search.nl?searchtype=Transaction&Transaction_TYPE=CuTrPrch{1}";
        Constants.TAX_DETAILS_PARAMETER_TYPE = "TAX_DETAILS";
        Constants.ASSIGN_NEW_NUMBER_PARAM_NAME = "brl_mc";
        Constants.ASSIGN_NEW_NUMBER_PARAM_VALUE = "brl.assignnewnumber";
        Constants.BRL_TAX_SUBS_REG_SUBLIST_ID = "custpage_brl_subs_tax_subs_reg_sublist";
        Constants.BRL_TAX_SUBS_REG_SUBLIST_STATE_FIELD_ID = "custpage_brl_subs_tax_subs_reg_state";
        Constants.BRL_TAX_SUBS_REG_SUBLIST_TAX_REG_FIELD_ID = "custpage_brl_subs_tax_subs_reg_tax_reg";
        Constants.EDOCUMENT_NUMBER_VOIDING_SPA_URL = "/spa-app/com.netsuite.brazillocalization/edoc-number-voiding";
        Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS = 50;
        Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID = "custpage_brl_cnab_dlvr_instll_sublist";
        Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID = "custpage_brl_cnab_dlvr_chk_rmv";
        Constants.BRL_INSTALLMENTS_SUBLIST_TRLINK_ID = "custpage_brl_installments_sublist_trlink";
        Constants.BRL_INSTALLMENTS_SUBLIST_TRANID_ID = "custpage_brl_installments_sublist_tranid";
        Constants.BRL_INSTALLMENTS_SUBLIST_TRNUM_ID = "custpage_brl_installments_sublist_trnum";
        Constants.BRL_INSTALLMENTS_SUBLIST_REFNUM_ID = "custpage_brl_installments_sublist_refnum";
        Constants.BRL_INSTALLMENTS_SUBLIST_TRTYP_ID = "custpage_brl_installments_sublist_trtyp";
        Constants.BRL_INSTALLMENTS_SUBLIST_SUBS_NAME = "brl_installments_sublist_subs_name";
        Constants.BRL_INSTALLMENTS_SUBLIST_ENTITY_ID = "custpage_brl_installments_sublist_entity";
        Constants.BRL_INSTALLMENTS_SUBLIST_INSTALLMENT_ID = "custpage_brl_installments_sublist_installment";
        Constants.BRL_INSTALLMENTS_SUBLIST_AMOUNT_ID = "custpage_brl_installments_sublist_amount";
        Constants.BRL_INSTALLMENTS_SUBLIST_DUE_DATE_ID = "custpage_brl_installments_sublist_due_date";
        Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_NAME_ID = "custpage_brl_installments_sublist_status_name";
        Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_ID_ID = "custpage_brl_installments_sublist_status_id";
        Constants.BRL_SALES_DISCOUNT_INSTALLMENTS_SUBLIST_ID = "custpage_brl_sales_discount_installments_sublist";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_ID = "custpage_brl_sldisc_installments_sublist_invoice";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INVOICE_NUMBER = "custpage_brl_sldisc_installments_sublist_invoice_number";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_ID = "custpage_brl_sldisc_installments_sublist_customer";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_CUSTOMER_NAME = "custpage_brl_sldisc_installments_sublist_customer_name";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_INSTALLMENT_ID = "custpage_brl_sldisc_installments_sublist_installment";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_DISCOUNT_ID = "custpage_brl_sldisc_installments_sublist_discount";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_AMOUNT_AFTER_DISCOUNT_ID = "custpage_brl_sldisc_installments_sublist_amount_after_discount";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_ID = "custpage_brl_sldisc_installments_sublist_status";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_SALES_DISCOUNT_STATUS_ID = "custpage_brl_sldisc_installments_sublist_sales_discount_status";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_STATUS_DETAILS = "custpage_brl_sldisc_installments_sublist_status_details";
        Constants.BRL_SLDISC_INSTALLMENTS_SUBLIST_SALE_DISCOUNT_ID = "custpage_brl_sldisc_installments_sublist_sale_discount";
        Constants.TRANSACTION_APPROVED_STATUS = 2;
        Constants.IMPORT_BILL_DEFAULT_ACCOUNT_NOT_FOUND = "IMPORT_BILL_DEFAULT_ACCOUNT_NOT_FOUND";
        Constants.IMPORT_BILL_TRANSFORM_NO_LOCATION = "IMPORT_BILL_TRANSFORM_NO_LOCATION";
        Constants.DEFAULT_ACCOUNT_PREFERENCE_PREFIX = "CUSTOMTRANSACTION_MAINACCOUNT";
        Constants.BRL_ASSEMBLY_BUILD_LOT_DATA_SUBLIST_ID = "custpage_brl_assembly_build_lot_data_sublist";
        Constants.BRL_LOT_DATA_SUBLIST_ITEM_NAME = "custpage_brl_lot_data_sublist_item_name";
        Constants.BRL_LOT_DATA_SUBLIST_LOT_NUMBER = "custpage_brl_lot_data_sublist_lot_number";
        Constants.BRL_LOT_DATA_SUBLIST_EXP_DATE = "custpage_brl_lot_data_sublist_exp_date";
        Constants.BRL_LOT_DATA_SUBLIST_ORIGIN = "custpage_brl_lot_data_origin";
        Constants.BRL_LOT_DATA_SUBLIST_QUANTITY = "custpage_brl_lot_data_quantity";
        Constants.RCRD_HAS_BEEN_CHANGED_ERROR = "RCRD_HAS_BEEN_CHANGED";
        return Constants;
    }());
    exports.Constants = Constants;
});
