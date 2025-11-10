/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/serialLotNumberUpdateRequestDAO", "../types/serialLotNumberUpdateRequest"], function (require, exports, serialLotNumberUpdateRequestDAO_1, serialLotNumberUpdateRequest_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setUpdateSerialLotNumberStatus = exports.getPendingSerialLotNumberUpdateRequest = exports.getUpdateSerialLotNumberStatusByScriptId = exports.addSerialLotNumberUpdateRequest = void 0;
    var addSerialLotNumberUpdateRequest = function (inventoryNumbersData, statusId, transactionId) {
        (0, serialLotNumberUpdateRequestDAO_1.createSerialLotNumberUpdateRequest)([
            { id: serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.InventoryNumberData, value: inventoryNumbersData },
            { id: serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Status, value: statusId },
            { id: serialLotNumberUpdateRequest_1.UpdateSerialLotNumberFields.Transaction, value: transactionId }
        ]);
    };
    exports.addSerialLotNumberUpdateRequest = addSerialLotNumberUpdateRequest;
    var getUpdateSerialLotNumberStatusByScriptId = function (statusScriptId) {
        return (0, serialLotNumberUpdateRequestDAO_1.queryUpdateSerialLotNumberStatusByScriptId)(statusScriptId);
    };
    exports.getUpdateSerialLotNumberStatusByScriptId = getUpdateSerialLotNumberStatusByScriptId;
    var getPendingSerialLotNumberUpdateRequest = function () {
        return (0, serialLotNumberUpdateRequestDAO_1.queryPendingSerialLotNumberUpdateRequest)();
    };
    exports.getPendingSerialLotNumberUpdateRequest = getPendingSerialLotNumberUpdateRequest;
    var setUpdateSerialLotNumberStatus = function (serialLotNumberUpdateId, status) {
        return (0, serialLotNumberUpdateRequestDAO_1.updateSerialLotNumberStatus)(serialLotNumberUpdateId, status);
    };
    exports.setUpdateSerialLotNumberStatus = setUpdateSerialLotNumberStatus;
});
