/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/salesDiscountRequestStatus", "./dao"], function (require, exports, salesDiscountRequestStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySalesDiscountRequestStatusByScriptId = exports.querySalesDiscountRequestStatusExternalId = exports.querySalesDiscountRequestStatusExternalIdMapping = void 0;
    var querySalesDiscountRequestStatusExternalIdMapping = function () {
        var customListWrapper = new dao_1.CustomListWrapper(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList);
        return customListWrapper.getCustomListExternalIdMapping();
    };
    exports.querySalesDiscountRequestStatusExternalIdMapping = querySalesDiscountRequestStatusExternalIdMapping;
    var querySalesDiscountRequestStatusExternalId = function (externalId) {
        if (!externalId)
            return null;
        var customListWrapper = new dao_1.CustomListWrapper(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList);
        return customListWrapper.getCustomListOptionId(externalId);
    };
    exports.querySalesDiscountRequestStatusExternalId = querySalesDiscountRequestStatusExternalId;
    var querySalesDiscountRequestStatusByScriptId = function (scriptId) {
        var customListWrapper = new dao_1.CustomListWrapper(salesDiscountRequestStatus_1.SalesDiscountRequestStatusList);
        return customListWrapper.getCustomListByScriptId(scriptId);
    };
    exports.querySalesDiscountRequestStatusByScriptId = querySalesDiscountRequestStatusByScriptId;
});
