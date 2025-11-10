/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/serialLotNumberUpdateRequest", "./dao"], function (require, exports, serialLotNumberUpdateRequest_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateSerialLotNumberStatus = exports.queryPendingSerialLotNumberUpdateRequest = exports.queryUpdateSerialLotNumberStatusByScriptId = exports.createSerialLotNumberUpdateRequest = void 0;
    var createSerialLotNumberUpdateRequest = function (fieldValues) {
        var recordWrapper = new dao_1.RecordWrapper(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType);
        recordWrapper.create(fieldValues, false, true);
    };
    exports.createSerialLotNumberUpdateRequest = createSerialLotNumberUpdateRequest;
    var queryUpdateSerialLotNumberStatusByScriptId = function (scriptId) {
        if (!scriptId) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateStatusList);
        return customListWrapper.getCustomListByScriptId(scriptId).id;
    };
    exports.queryUpdateSerialLotNumberStatusByScriptId = queryUpdateSerialLotNumberStatusByScriptId;
    var queryPendingSerialLotNumberUpdateRequest = function () {
        var pendingRequest = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var results = queryWrapper.runSuiteQLPaged("\n        SELECT\n            TOP 1\n            ".concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Id, ",\n            ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.InventoryNumberData, ",\n        FROM\n            ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType, "\n        JOIN \n            ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateStatusList, " ON ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateStatusList, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusFields.Id, " = ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Status, "\n        WHERE\n            ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateStatusList, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusFields.ScriptId, " = '").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberStatusValues.Pending, "'\n        ORDER BY\n            ").concat(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType, ".").concat(serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Id, "\n    "));
        if (results && results.length > 0) {
            pendingRequest = {
                id: results[0][serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Id],
                inventoryNumberData: results[0][serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.InventoryNumberData]
            };
        }
        return pendingRequest;
    };
    exports.queryPendingSerialLotNumberUpdateRequest = queryPendingSerialLotNumberUpdateRequest;
    var updateSerialLotNumberStatus = function (serialLotNumberUpdateId, status) {
        var recordWrapper = new dao_1.RecordWrapper(serialLotNumberUpdateRequest_1.SerialLotNumberUpdateRequestType);
        recordWrapper.submitFields(serialLotNumberUpdateId, [{ id: serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Status, value: status }]);
    };
    exports.updateSerialLotNumberStatus = updateSerialLotNumberStatus;
});
