/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/voidingRequestStatus", "./dao"], function (require, exports, voidingRequestStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryVoidingRequestStatusIdByExternalId = exports.queryVoidingRequestStatusExternalIdById = void 0;
    function queryVoidingRequestStatusExternalIdById(id) {
        if (!id)
            return null;
        var customListWrapper = new dao_1.CustomListWrapper(voidingRequestStatus_1.VoidingRequestStatusList);
        return customListWrapper.getCustomListOptionScriptId(id);
    }
    exports.queryVoidingRequestStatusExternalIdById = queryVoidingRequestStatusExternalIdById;
    function queryVoidingRequestStatusIdByExternalId(externalId) {
        if (!externalId)
            return null;
        var customListWrapper = new dao_1.CustomListWrapper(voidingRequestStatus_1.VoidingRequestStatusList);
        return customListWrapper.getCustomListOptionId(externalId);
    }
    exports.queryVoidingRequestStatusIdByExternalId = queryVoidingRequestStatusIdByExternalId;
});
