/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InventoryAdjustmentInventoryFields = exports.InventorySublists = exports.InventoryAdjustmentSublists = exports.InventoryAdjustmentFields = void 0;
    var InventoryAdjustmentFields;
    (function (InventoryAdjustmentFields) {
        InventoryAdjustmentFields["Id"] = "id";
        InventoryAdjustmentFields["AdjustmentLocation"] = "adjlocation";
        InventoryAdjustmentFields["CreatedFrom"] = "custbody_brl_tran_l_created_from";
        InventoryAdjustmentFields["OriginTransaction"] = "custbody_brl_tran_i_origin_transaction";
    })(InventoryAdjustmentFields = exports.InventoryAdjustmentFields || (exports.InventoryAdjustmentFields = {}));
    var InventoryAdjustmentSublists;
    (function (InventoryAdjustmentSublists) {
        InventoryAdjustmentSublists["Inventory"] = "inventory";
    })(InventoryAdjustmentSublists = exports.InventoryAdjustmentSublists || (exports.InventoryAdjustmentSublists = {}));
    var InventorySublists;
    (function (InventorySublists) {
        InventorySublists["InventoryDetail"] = "inventoryassignment";
    })(InventorySublists = exports.InventorySublists || (exports.InventorySublists = {}));
    var InventoryAdjustmentInventoryFields;
    (function (InventoryAdjustmentInventoryFields) {
        InventoryAdjustmentInventoryFields["Item"] = "item";
        InventoryAdjustmentInventoryFields["AdjustQuantityBy"] = "adjustqtyby";
        InventoryAdjustmentInventoryFields["Location"] = "location";
        InventoryAdjustmentInventoryFields["InventoryDetail"] = "inventorydetail";
        InventoryAdjustmentInventoryFields["SerialNumbers"] = "serialnumbers";
        InventoryAdjustmentInventoryFields["UnitOfMeasure"] = "units";
    })(InventoryAdjustmentInventoryFields = exports.InventoryAdjustmentInventoryFields || (exports.InventoryAdjustmentInventoryFields = {}));
});
