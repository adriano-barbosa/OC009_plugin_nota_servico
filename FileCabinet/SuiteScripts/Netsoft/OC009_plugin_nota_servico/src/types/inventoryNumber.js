/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InventoryNumberFields = exports.InventoryNumberTable = exports.InventoryNumberRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InventoryNumberRecordType = "inventorynumber";
    exports.InventoryNumberTable = "inventorynumber";
    var InventoryNumberFields;
    (function (InventoryNumberFields) {
        InventoryNumberFields["ManufacturedDate"] = "custitemnumber_aln_manufactured_date";
        InventoryNumberFields["Id"] = "id";
        InventoryNumberFields["InventoryNumber"] = "inventorynumber";
        InventoryNumberFields["OriginCode"] = "custitemnumber_brl_l_item_origin";
        InventoryNumberFields["FCIControlNumber"] = "custitemnumber_brl_t_fci_control_number";
        InventoryNumberFields["Item"] = "item";
        InventoryNumberFields["InternalId"] = "internalid";
        InventoryNumberFields["SerialLotNumber"] = "issueinventorynumber";
        InventoryNumberFields["TotalQuantityAvailable"] = "totalquantityavailable";
        InventoryNumberFields["Quantity"] = "quantity";
    })(InventoryNumberFields = exports.InventoryNumberFields || (exports.InventoryNumberFields = {}));
});
// Stryker restore all
