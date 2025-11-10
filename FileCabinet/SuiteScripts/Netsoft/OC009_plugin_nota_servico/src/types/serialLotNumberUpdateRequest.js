/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UpdateSerialLotNumberStatusValues = exports.UpdateSerialLotNumberStatusFields = exports.UpdateSerialLotNumberFields = exports.UpdateSerialLotNumberMapReduceDeploymentId = exports.SerialLotNumberUpdateMapReduceScriptId = exports.SerialLotNumberUpdateStatusList = exports.SerialLotNumberUpdateRequestType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SerialLotNumberUpdateRequestType = "customrecord_brl_serial_lot_num_upd_req";
    exports.SerialLotNumberUpdateStatusList = "customlist_brl_ser_lot_num_upd_status";
    exports.SerialLotNumberUpdateMapReduceScriptId = "customscript_brl_mr_ser_lot_upd_req";
    exports.UpdateSerialLotNumberMapReduceDeploymentId = "customdeploy_brl_mr_ser_lot_upd_req";
    exports.UpdateSerialLotNumberFields = {
        Id: "id",
        InventoryNumberData: "custrecord_brl_slnr_lt_inv_numb_data",
        Status: "custrecord_brl_slnr_l_status",
        Transaction: "custrecord_slnr_l_transaction"
    };
    exports.UpdateSerialLotNumberStatusFields = {
        Id: "id",
        ScriptId: "scriptid"
    };
    var UpdateSerialLotNumberStatusValues;
    (function (UpdateSerialLotNumberStatusValues) {
        UpdateSerialLotNumberStatusValues["Pending"] = "SERIAL_LOT_UPDATE_STATUS_PENDING";
        UpdateSerialLotNumberStatusValues["Processing"] = "SERIAL_LOT_UPDATE_STATUS_PROCESSING";
        UpdateSerialLotNumberStatusValues["Completed"] = "SERIAL_LOT_UPDATE_STATUS_COMPLETED";
        UpdateSerialLotNumberStatusValues["Failed"] = "SERIAL_LOT_UPDATE_STATUS_FAILED";
    })(UpdateSerialLotNumberStatusValues = exports.UpdateSerialLotNumberStatusValues || (exports.UpdateSerialLotNumberStatusValues = {}));
});
// Stryker restore all
