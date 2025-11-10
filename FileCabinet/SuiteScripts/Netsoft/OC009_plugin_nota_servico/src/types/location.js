/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LocationFields = exports.LocationMainAddressTable = exports.LocationTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.LocationTable = "location";
    exports.LocationMainAddressTable = "locationMainAddress";
    var LocationFields;
    (function (LocationFields) {
        LocationFields["Id"] = "id";
        LocationFields["CustomerOrVendor"] = "custrecord_brl_loc_l_customer_vendor";
        LocationFields["CustomerOrVendorFederalTaxRegistration"] = "custrecord_brl_loc_t_cus_ven_fed_tax_reg";
        LocationFields["InventoryOwnershipAndCustody"] = "custrecord_brl_loc_l_inv_owner_custody";
        LocationFields["Subsidiary"] = "subsidiary";
        LocationFields["MainAddress"] = "mainaddress";
    })(LocationFields = exports.LocationFields || (exports.LocationFields = {}));
});
