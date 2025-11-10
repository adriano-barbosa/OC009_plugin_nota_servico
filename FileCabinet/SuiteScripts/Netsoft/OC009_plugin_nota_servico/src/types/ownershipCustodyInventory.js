/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OwnershipCustodyInventoryValues = exports.OwnershipCustodyInventoryList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.OwnershipCustodyInventoryList = "customlist_brl_owner_custody_inventory";
    var OwnershipCustodyInventoryValues;
    (function (OwnershipCustodyInventoryValues) {
        OwnershipCustodyInventoryValues["SubsidiaryInventory"] = "BRL_OWN_CUST_SUBS_INV";
        OwnershipCustodyInventoryValues["SubsidiaryInventoryCustodyThirdParty"] = "BRL_OWN_CUST_SUBS_INV_CUST_THIRD_PARTY";
        OwnershipCustodyInventoryValues["ThirdPartyInventoryCustodySubsidiary"] = "BRL_OWN_CUST_THIRD_PARTY_INV_CUST_SUBS";
    })(OwnershipCustodyInventoryValues = exports.OwnershipCustodyInventoryValues || (exports.OwnershipCustodyInventoryValues = {}));
});
