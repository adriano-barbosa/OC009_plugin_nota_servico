/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CustomerSubsidiaryRelationshipFields = exports.EmployeeSubsidiaryRelationshipFields = exports.VendorSubsidiaryRelationshipFields = exports.CustomerSubsidiaryRelationshipTable = exports.EmployeeSubsidiaryRelationshipTable = exports.VendorSubsidiaryRelationshipTable = exports.EntityFields = exports.AddressBookFields = exports.AddressBookSubRecord = exports.EntityTypesScriptId = exports.EntityTypes = exports.EntityTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EntityTable = "entity";
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EntityTypes = {
        Customer: "customer",
        Vendor: "vendor",
        Subsidiary: "subsidiary"
    };
    exports.EntityTypesScriptId = {
        Customer: "CustJob",
        Vendor: "Vendor",
        Employee: "Employee",
        Job: "Job"
    };
    exports.AddressBookSubRecord = "addressbook";
    exports.AddressBookFields = {
        Address: "addressbookaddress"
    };
    // Stryker restore all
    var EntityFields;
    (function (EntityFields) {
        EntityFields["Id"] = "id";
        EntityFields["EntityId"] = "entityid";
        EntityFields["IsInactive"] = "isinactive";
        EntityFields["Type"] = "type";
    })(EntityFields = exports.EntityFields || (exports.EntityFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VendorSubsidiaryRelationshipTable = "VendorSubsidiaryRelationship";
    exports.EmployeeSubsidiaryRelationshipTable = "EmployeeSubsidiaryRelationship";
    exports.CustomerSubsidiaryRelationshipTable = "CustomerSubsidiaryRelationship";
    // Stryker restore all
    var VendorSubsidiaryRelationshipFields;
    (function (VendorSubsidiaryRelationshipFields) {
        VendorSubsidiaryRelationshipFields["Entity"] = "entity";
        VendorSubsidiaryRelationshipFields["Subsidiary"] = "subsidiary";
    })(VendorSubsidiaryRelationshipFields = exports.VendorSubsidiaryRelationshipFields || (exports.VendorSubsidiaryRelationshipFields = {}));
    var EmployeeSubsidiaryRelationshipFields;
    (function (EmployeeSubsidiaryRelationshipFields) {
        EmployeeSubsidiaryRelationshipFields["Entity"] = "entity";
        EmployeeSubsidiaryRelationshipFields["Subsidiary"] = "subsidiary";
    })(EmployeeSubsidiaryRelationshipFields = exports.EmployeeSubsidiaryRelationshipFields || (exports.EmployeeSubsidiaryRelationshipFields = {}));
    var CustomerSubsidiaryRelationshipFields;
    (function (CustomerSubsidiaryRelationshipFields) {
        CustomerSubsidiaryRelationshipFields["Entity"] = "entity";
        CustomerSubsidiaryRelationshipFields["Subsidiary"] = "subsidiary";
    })(CustomerSubsidiaryRelationshipFields = exports.CustomerSubsidiaryRelationshipFields || (exports.CustomerSubsidiaryRelationshipFields = {}));
});
