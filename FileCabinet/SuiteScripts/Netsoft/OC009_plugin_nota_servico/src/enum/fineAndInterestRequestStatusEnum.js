/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/clientCacheLib", "../dao/dao"], function (require, exports, clientCacheLib_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFineAndInterestRequestStatusScriptIdById = exports.getFineAndInterestRequestStatusIdByScriptId = exports.FineAndInterestRequestStatusEnum = exports.FineAndInterestRequestStatusListId = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FineAndInterestRequestStatusListId = "customlist_brl_request_status";
    var FineAndInterestRequestStatusEnum;
    (function (FineAndInterestRequestStatusEnum) {
        FineAndInterestRequestStatusEnum["Pending"] = "CUSTOMLIST_BRL_REQUEST_STATUS_PENDING";
        FineAndInterestRequestStatusEnum["Processing"] = "CUSTOMLIST_BRL_REQUEST_STATUS_PROCESSING";
        FineAndInterestRequestStatusEnum["Completed"] = "CUSTOMLIST_BRL_REQUEST_STATUS_COMPLETED";
        FineAndInterestRequestStatusEnum["Failed"] = "CUSTOMLIST_BRL_REQUEST_STATUS_FAILED";
    })(FineAndInterestRequestStatusEnum = exports.FineAndInterestRequestStatusEnum || (exports.FineAndInterestRequestStatusEnum = {}));
    var requestStatusCache = new clientCacheLib_1.ClientCache();
    var requestStatusScriptIdCache = new clientCacheLib_1.ClientCache();
    function getFineAndInterestRequestStatusIdByScriptId(scriptid) {
        return requestStatusCache.get({
            key: scriptid,
            loader: function () { return new dao_1.CustomListWrapper(exports.FineAndInterestRequestStatusListId).getCustomListOptionId(scriptid); }
        });
    }
    exports.getFineAndInterestRequestStatusIdByScriptId = getFineAndInterestRequestStatusIdByScriptId;
    function getFineAndInterestRequestStatusScriptIdById(id) {
        if (!id)
            return null;
        return requestStatusScriptIdCache.get({
            key: id.toString(),
            loader: function () { return new dao_1.CustomListWrapper(exports.FineAndInterestRequestStatusListId).getCustomListOptionScriptId(id); }
        });
    }
    exports.getFineAndInterestRequestStatusScriptIdById = getFineAndInterestRequestStatusScriptIdById;
});
