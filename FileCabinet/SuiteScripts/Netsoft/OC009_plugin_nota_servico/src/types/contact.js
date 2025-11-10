/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ContactTable = exports.ContactFields = void 0;
    var ContactFields;
    (function (ContactFields) {
        ContactFields["Id"] = "id";
        ContactFields["FullName"] = "entitytitle";
        ContactFields["Email"] = "email";
        ContactFields["FirstName"] = "firstname";
        ContactFields["LastName"] = "lastname";
        ContactFields["Phone"] = "phone";
        ContactFields["Subsidiary"] = "subsidiary";
        ContactFields["AccountingLicense"] = "custentity_brl_entity_t_acct_license";
        ContactFields["FederalTaxRegistration"] = "custentity_brl_entity_t_fed_tax_reg";
    })(ContactFields = exports.ContactFields || (exports.ContactFields = {}));
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ContactTable = "contact";
});
