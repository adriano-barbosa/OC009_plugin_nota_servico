/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/ownershipCustodyInventory", "./dao"], function (require, exports, ownershipCustodyInventory_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryInventoryOwnershipAndCustodyScriptIdById = void 0;
    var queryInventoryOwnershipAndCustodyScriptIdById = function (id) {
        if (!id) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(ownershipCustodyInventory_1.OwnershipCustodyInventoryList);
        return customListWrapper.getCustomListOptionScriptId(id);
    };
    exports.queryInventoryOwnershipAndCustodyScriptIdById = queryInventoryOwnershipAndCustodyScriptIdById;
});
