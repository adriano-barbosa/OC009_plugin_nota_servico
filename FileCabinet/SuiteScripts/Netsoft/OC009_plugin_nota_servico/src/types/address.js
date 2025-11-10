/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AddressFields = exports.TransactionShippingAddressTable = exports.TransactionBillingAddressTable = exports.SubsidiaryMainAddressTable = exports.SubsidiaryShippingAddressTable = exports.EntityAddressTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EntityAddressTable = "entityAddress";
    exports.SubsidiaryShippingAddressTable = "subsidiaryShippingAddress";
    exports.SubsidiaryMainAddressTable = "subsidiaryMainAddress";
    exports.TransactionBillingAddressTable = "transactionbillingaddress";
    exports.TransactionShippingAddressTable = "transactionshippingaddress";
    // Stryker restore all
    var AddressFields;
    (function (AddressFields) {
        AddressFields["Id"] = "nkey";
        AddressFields["City"] = "city";
        AddressFields["Street"] = "addr1";
        AddressFields["District"] = "addr2";
        AddressFields["Number"] = "addr3";
        AddressFields["State"] = "dropdownstate";
        AddressFields["StateFormField"] = "state";
        AddressFields["Zip"] = "zip";
        AddressFields["Country"] = "country";
        AddressFields["CityBRL"] = "custrecord_brl_addr_form_city";
        AddressFields["Phone"] = "addrphone";
        AddressFields["Complement"] = "custrecord_brl_addrform_t_complement";
    })(AddressFields = exports.AddressFields || (exports.AddressFields = {}));
});
