/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentTemplateFields = exports.EDocumentSendingMethodFields = exports.CustomerAddressFields = exports.CustomerSubsidiaryRelationshipFields = exports.CustomerSubsidiaryRelationshipTable = exports.EDocumentTemplateTable = exports.EDocumentSendingMethodTable = exports.CustomerAddressTable = exports.CustomerTable = exports.CustomerFields = void 0;
    var CustomerFields;
    (function (CustomerFields) {
        CustomerFields["FederalTaxRegistration"] = "custentity_brl_entity_t_fed_tax_reg";
        CustomerFields["StateTaxRegistration"] = "custentity_brl_entity_t_state_tx_reg";
        CustomerFields["MunicipalTaxRegistration"] = "custentity_brl_entity_t_municip_tx_reg";
        CustomerFields["InternationalTaxRegistration"] = "custentity_brl_entity_t_int_tax_reg";
        CustomerFields["Type"] = "isperson";
        CustomerFields["Subsidiary"] = "subsidiary";
        CustomerFields["Id"] = "id";
        CustomerFields["InternalId"] = "internalid";
        CustomerFields["Email"] = "email";
        CustomerFields["CompanyName"] = "companyname";
        CustomerFields["FirstName"] = "firstname";
        CustomerFields["LastName"] = "lastname";
        CustomerFields["Phone"] = "phone";
        CustomerFields["DefaultBillingAddress"] = "defaultbillingaddress";
        CustomerFields["DefaultShippingAddress"] = "defaultshippingaddress";
        CustomerFields["EDocumentPackageId"] = "custentity_psg_ei_entity_edoc_standard";
        CustomerFields["DefaultPaymentMethod"] = "custentity_brl_entity_l_def_pay_method";
        CustomerFields["IsInactive"] = "isinactive";
        CustomerFields["MiddleName"] = "middlename";
        CustomerFields["BillCity"] = "billcity";
        CustomerFields["BillingAddress1"] = "billaddress1";
        CustomerFields["BillingAddress2"] = "billaddress2";
        CustomerFields["BillingAddress3"] = "billaddress3";
        CustomerFields["SuframaRegistration"] = "custentity_brl_entity_t_suframa_reg";
        // Virtual field: Used on n/search
        CustomerFields["NameFormula"] = "formulatextcustomername";
    })(CustomerFields = exports.CustomerFields || (exports.CustomerFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CustomerTable = "customer";
    exports.CustomerAddressTable = "EntityAddress";
    exports.EDocumentSendingMethodTable = "customrecord_ei_sending_method";
    exports.EDocumentTemplateTable = "customrecord_psg_ei_template";
    exports.CustomerSubsidiaryRelationshipTable = "CustomerSubsidiaryRelationship";
    // Stryker restore all
    var CustomerSubsidiaryRelationshipFields;
    (function (CustomerSubsidiaryRelationshipFields) {
        CustomerSubsidiaryRelationshipFields["Entity"] = "entity";
        CustomerSubsidiaryRelationshipFields["Subsidiary"] = "subsidiary";
    })(CustomerSubsidiaryRelationshipFields = exports.CustomerSubsidiaryRelationshipFields || (exports.CustomerSubsidiaryRelationshipFields = {}));
    var CustomerAddressFields;
    (function (CustomerAddressFields) {
        CustomerAddressFields["Id"] = "nkey";
        CustomerAddressFields["City"] = "custrecord_brl_addr_form_city";
        CustomerAddressFields["Address1"] = "addr1";
        CustomerAddressFields["Address2"] = "addr2";
        CustomerAddressFields["Address3"] = "addr3";
        CustomerAddressFields["ZipCode"] = "zip";
    })(CustomerAddressFields = exports.CustomerAddressFields || (exports.CustomerAddressFields = {}));
    var EDocumentSendingMethodFields;
    (function (EDocumentSendingMethodFields) {
        EDocumentSendingMethodFields["EDocumentPackageId"] = "custrecord_psg_ei_edoc_standard";
        EDocumentSendingMethodFields["SendingMethodId"] = "id";
    })(EDocumentSendingMethodFields = exports.EDocumentSendingMethodFields || (exports.EDocumentSendingMethodFields = {}));
    var EDocumentTemplateFields;
    (function (EDocumentTemplateFields) {
        EDocumentTemplateFields["EDocumentPackageId"] = "custrecord_psg_ei_template_edoc_standard";
        EDocumentTemplateFields["TemplateId"] = "id";
    })(EDocumentTemplateFields = exports.EDocumentTemplateFields || (exports.EDocumentTemplateFields = {}));
});
