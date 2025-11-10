/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SubsidiaryTaxRegistrationFields = exports.SubsidiaryTaxRegistrationTable = exports.SubsidiaryRecordInternalId = exports.SubsidiaryTable = exports.TaxRegimeEnum = exports.SubsidiaryFields = void 0;
    var SubsidiaryFields;
    (function (SubsidiaryFields) {
        SubsidiaryFields["FederalTaxRegistration"] = "custrecord_brl_subsd_t_fed_tx_reg";
        SubsidiaryFields["StateTaxRegistration"] = "custrecord_brl_subsd_t_state_tx_reg";
        SubsidiaryFields["MunicipalTaxRegistration"] = "custrecord_brl_subsd_t_municip_tx_reg";
        SubsidiaryFields["CulturalSponsor"] = "custrecord_ftebr_subsidiary_f_cultspons";
        SubsidiaryFields["SuiteTaxLatamTaxRegime"] = "custrecord_fte_subsidiary_l_taxregime";
        SubsidiaryFields["Name"] = "name";
        SubsidiaryFields["NameNoHierarchy"] = "namenohierarchy";
        SubsidiaryFields["LegalName"] = "legalname";
        SubsidiaryFields["Id"] = "id";
        SubsidiaryFields["MainAddress"] = "mainaddress";
        SubsidiaryFields["EDocumentCategory"] = "custrecord_brl_subsd_l_def_edoc_category";
        SubsidiaryFields["Edition"] = "edition";
        SubsidiaryFields["ShippingAddress"] = "shippingaddress";
        SubsidiaryFields["EDocumentEmailCustomizationTemplate"] = "custrecord_psg_ei_email_custom";
        SubsidiaryFields["EDocumentSender"] = "custrecord_psg_ei_sender";
        SubsidiaryFields["CanceledSalesAccount"] = "custrecord_brl_subsd_l_cancel_sales_acct";
        SubsidiaryFields["CrtCode"] = "custrecord_ftebr_subsidiary_l_crt";
        SubsidiaryFields["IsInactive"] = "isinactive";
        SubsidiaryFields["Address1"] = "address1";
        SubsidiaryFields["Address2"] = "address2";
        SubsidiaryFields["Address3"] = "address3";
        SubsidiaryFields["City"] = "city";
        SubsidiaryFields["ZipCode"] = "zip";
        SubsidiaryFields["PrimaryCNAE"] = "custrecord_brl_subsd_l_prim_cnae";
        SubsidiaryFields["SecondaryCNAE"] = "custrecord_brl_subsd_l_sec_cnae";
        SubsidiaryFields["Fax"] = "fax";
        SubsidiaryFields["SuframaRegistration"] = "custrecord_brl_subsd_t_suframa_reg";
        SubsidiaryFields["InventoryAdjustmentAccount"] = "custrecord_brl_subsd_l_inv_adjst_account";
        SubsidiaryFields["LineOfBusiness"] = "custrecord_fte_subsidiary_l_lob";
        SubsidiaryFields["InternalId"] = "internalid";
        SubsidiaryFields["IsElimination"] = "iselimination";
        SubsidiaryFields["SpecialTaxRegime"] = "custrecord_ftebr_subsidiary_l_spc_taxreg";
        SubsidiaryFields["TaxAssessmentOnSimplesNacional"] = "custrecord_ftebr_subs_l_taxassmnt_spl";
        SubsidiaryFields["ReturnEmailAddress"] = "email";
        SubsidiaryFields["ImportsAccount"] = "custrecord_brl_subsd_l_imports_account";
        SubsidiaryFields["Currency"] = "currency";
    })(SubsidiaryFields = exports.SubsidiaryFields || (exports.SubsidiaryFields = {}));
    var TaxRegimeEnum;
    (function (TaxRegimeEnum) {
        TaxRegimeEnum[TaxRegimeEnum["SimplesNacionalOption"] = 3] = "SimplesNacionalOption";
    })(TaxRegimeEnum = exports.TaxRegimeEnum || (exports.TaxRegimeEnum = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SubsidiaryTable = "subsidiary";
    exports.SubsidiaryRecordInternalId = -117;
    exports.SubsidiaryTaxRegistrationTable = "subsidiaryTaxRegistration";
    // Stryker restore all
    var SubsidiaryTaxRegistrationFields;
    (function (SubsidiaryTaxRegistrationFields) {
        SubsidiaryTaxRegistrationFields["Subsidiary"] = "subsidiary";
        SubsidiaryTaxRegistrationFields["Country"] = "country";
        SubsidiaryTaxRegistrationFields["TaxEngine"] = "taxengine";
        SubsidiaryTaxRegistrationFields["Nexus"] = "nexus";
        SubsidiaryTaxRegistrationFields["EffectiveFrom"] = "effectivefrom";
        SubsidiaryTaxRegistrationFields["ValidUntil"] = "validuntil";
        SubsidiaryTaxRegistrationFields["isTaxExempt"] = "istaxexempt";
    })(SubsidiaryTaxRegistrationFields = exports.SubsidiaryTaxRegistrationFields || (exports.SubsidiaryTaxRegistrationFields = {}));
});
