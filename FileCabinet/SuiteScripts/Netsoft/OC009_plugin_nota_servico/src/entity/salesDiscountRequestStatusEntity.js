/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/salesDiscountRequestStatusDAO", "../types/salesDiscountRequestStatus"], function (require, exports, salesDiscountRequestStatusDAO_1, salesDiscountRequestStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isSalesDiscountStatusProcessed = exports.getSalesDiscountRequestStatusIdByScriptId = exports.getSalesDiscountRequestStatusExternalIdMapping = void 0;
    var getSalesDiscountRequestStatusExternalIdMapping = function () {
        return (0, salesDiscountRequestStatusDAO_1.querySalesDiscountRequestStatusExternalIdMapping)();
    };
    exports.getSalesDiscountRequestStatusExternalIdMapping = getSalesDiscountRequestStatusExternalIdMapping;
    var getSalesDiscountRequestStatusIdByScriptId = function (scriptId) {
        var status = (0, salesDiscountRequestStatusDAO_1.querySalesDiscountRequestStatusByScriptId)(scriptId);
        if (status == null)
            return null;
        return (0, salesDiscountRequestStatusDAO_1.querySalesDiscountRequestStatusByScriptId)(scriptId).id;
    };
    exports.getSalesDiscountRequestStatusIdByScriptId = getSalesDiscountRequestStatusIdByScriptId;
    var isSalesDiscountStatusProcessed = function (statusId) {
        var salesDiscountRequestStatusExternalIdMapping = (0, exports.getSalesDiscountRequestStatusExternalIdMapping)();
        return salesDiscountRequestStatusExternalIdMapping[statusId] === salesDiscountRequestStatus_1.SalesDiscountRequestStatusOptions.Processed;
    };
    exports.isSalesDiscountStatusProcessed = isSalesDiscountStatusProcessed;
});
