/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EmployeeEntityAddressFields = exports.EmployeeAddressBookFields = exports.EmployeeStandardFields = exports.EmployeeFields = exports.EmployeeEntityAddressTable = exports.EmployeeAddressBookTable = exports.EmployeeTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EmployeeTable = "employee";
    exports.EmployeeAddressBookTable = "employeeAddressbook";
    exports.EmployeeEntityAddressTable = "employeeAddressbookEntityAddress";
    // Stryker restore all
    var EmployeeFields;
    (function (EmployeeFields) {
        EmployeeFields["FederalTaxRegistration"] = "custentity_brl_entity_t_fed_tax_reg";
        EmployeeFields["Subsidiary"] = "subsidiary";
        EmployeeFields["DefaultPaymentMethod"] = "custentity_brl_entity_l_def_pay_method";
        EmployeeFields["EntityId"] = "entityid";
        EmployeeFields["Id"] = "id";
        EmployeeFields["InternalId"] = "internalid";
        EmployeeFields["Email"] = "email";
        EmployeeFields["DefaultAccountForCorporateCardExpress"] = "defaultacctcorpcardexp";
        EmployeeFields["TypeOfPaymentInformation"] = "custentity_brl_employee_l_type_pay_info";
        EmployeeFields["Bank"] = "custentity_brl_employee_l_bank";
        EmployeeFields["BranchNumber"] = "custentity_brl_employee_t_branch_number";
        EmployeeFields["BranchCheckDigit"] = "custentity_brl_employee_t_branch_chk_dig";
        EmployeeFields["AccountNumber"] = "custentity_brl_employee_t_acct_number";
        EmployeeFields["AccountCheckDigit"] = "custentity_brl_employee_t_acct_chk_dig";
        EmployeeFields["TypeOfPixKey"] = "custentity_brl_employee_l_type_pix_key";
        EmployeeFields["PixKey"] = "custentity_brl_employee_t_pix_key";
        EmployeeFields["IsInactive"] = "isinactive";
        EmployeeFields["RolesForSearch"] = "rolesForSearch";
    })(EmployeeFields = exports.EmployeeFields || (exports.EmployeeFields = {}));
    var EmployeeStandardFields;
    (function (EmployeeStandardFields) {
        EmployeeStandardFields["BirthDate"] = "birthdate";
        EmployeeStandardFields["AccountNumber"] = "accountnumber";
    })(EmployeeStandardFields = exports.EmployeeStandardFields || (exports.EmployeeStandardFields = {}));
    var EmployeeAddressBookFields;
    (function (EmployeeAddressBookFields) {
        EmployeeAddressBookFields["Entity"] = "entity";
        EmployeeAddressBookFields["Address"] = "addressbookaddress";
        EmployeeAddressBookFields["DefaultBilling"] = "defaultbilling";
    })(EmployeeAddressBookFields = exports.EmployeeAddressBookFields || (exports.EmployeeAddressBookFields = {}));
    var EmployeeEntityAddressFields;
    (function (EmployeeEntityAddressFields) {
        EmployeeEntityAddressFields["Id"] = "nkey";
        EmployeeEntityAddressFields["Address"] = "addressbookaddress";
        EmployeeEntityAddressFields["City"] = "city";
        EmployeeEntityAddressFields["Street"] = "addr1";
        EmployeeEntityAddressFields["District"] = "addr2";
        EmployeeEntityAddressFields["Number"] = "addr3";
        EmployeeEntityAddressFields["State"] = "dropdownstate";
        EmployeeEntityAddressFields["Zip"] = "zip";
        EmployeeEntityAddressFields["Country"] = "country";
        EmployeeEntityAddressFields["CityBrl"] = "custrecord_brl_addr_form_city";
        EmployeeEntityAddressFields["Complement"] = "custrecord_brl_addrform_t_complement";
    })(EmployeeEntityAddressFields = exports.EmployeeEntityAddressFields || (exports.EmployeeEntityAddressFields = {}));
});
