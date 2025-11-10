/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VendorRecordInternalId = exports.VendorPaymentPreferencesSublistId = exports.VendorTaxSubstituteRegSublistId = exports.VendorSubsidiaryRelationshipTable = exports.VendorType = exports.VendorTable = exports.VendorSubsidiaryRelationshipFields = exports.VendorFields = void 0;
    var VendorFields;
    (function (VendorFields) {
        VendorFields["Id"] = "id";
        VendorFields["InternalId"] = "internalid";
        VendorFields["FederalTaxRegistration"] = "custentity_brl_entity_t_fed_tax_reg";
        VendorFields["StateTaxRegistration"] = "custentity_brl_entity_t_state_tx_reg";
        VendorFields["MunicipalTaxRegistration"] = "custentity_brl_entity_t_municip_tx_reg";
        VendorFields["InternationalTaxRegistration"] = "custentity_brl_entity_t_int_tax_reg";
        VendorFields["Type"] = "isperson";
        VendorFields["FirstName"] = "firstname";
        VendorFields["MiddleName"] = "middlename";
        VendorFields["LastName"] = "lastname";
        VendorFields["Email"] = "email";
        VendorFields["CompanyName"] = "companyname";
        VendorFields["Subsidiary"] = "subsidiary";
        VendorFields["Phone"] = "phone";
        VendorFields["DefaultShippingAddress"] = "defaultshippingaddress";
        VendorFields["DefaultBillingAddress"] = "defaultbillingaddress";
        VendorFields["DefaultPaymentMethod"] = "custentity_brl_entity_l_def_pay_method";
        VendorFields["SuframaRegistration"] = "custentity_brl_entity_t_suframa_reg";
        VendorFields["EDocumentPackageId"] = "custentity_psg_ei_entity_edoc_standard";
        VendorFields["IsInactive"] = "isinactive";
        VendorFields["EntityId"] = "entityid";
        VendorFields["MarketplacePlatformIntermediary"] = "custentity_brl_vendor_f_mktplc_plfm_int";
        VendorFields["SubsidiaryIdInMarketplace"] = "custentity_brl_vendor_t_sub_id_mktplc";
        VendorFields["Category"] = "category";
    })(VendorFields = exports.VendorFields || (exports.VendorFields = {}));
    var VendorSubsidiaryRelationshipFields;
    (function (VendorSubsidiaryRelationshipFields) {
        VendorSubsidiaryRelationshipFields["Entity"] = "entity";
        VendorSubsidiaryRelationshipFields["Subsidiary"] = "subsidiary";
    })(VendorSubsidiaryRelationshipFields = exports.VendorSubsidiaryRelationshipFields || (exports.VendorSubsidiaryRelationshipFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VendorTable = "vendor";
    var VendorType;
    (function (VendorType) {
        VendorType["Company"] = "Company";
        VendorType["Individual"] = "Individual";
    })(VendorType = exports.VendorType || (exports.VendorType = {}));
    exports.VendorSubsidiaryRelationshipTable = "VendorSubsidiaryRelationship";
    exports.VendorTaxSubstituteRegSublistId = "recmachcustrecord_brl_vtsbr_l_vendor";
    exports.VendorPaymentPreferencesSublistId = "recmachcustrecord_brl_venpaytpref_l_vendor";
    exports.VendorRecordInternalId = -3;
});
// Stryker restore all
