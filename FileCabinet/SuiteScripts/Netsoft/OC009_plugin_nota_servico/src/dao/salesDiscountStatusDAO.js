/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/salesDiscountStatus", "./dao"], function (require, exports, salesDiscountStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySalesDiscountStatusIdByScriptId = exports.querySalesDiscountStatusByScriptId = exports.querySalesDiscountStatusExternalIdMapping = void 0;
    var querySalesDiscountStatusExternalIdMapping = function () {
        var customListWrapper = new dao_1.CustomListWrapper(salesDiscountStatus_1.SalesDiscountStatusList);
        return customListWrapper.getCustomListExternalIdMapping();
    };
    exports.querySalesDiscountStatusExternalIdMapping = querySalesDiscountStatusExternalIdMapping;
    var querySalesDiscountStatusByScriptId = function (salesDiscountStatusScriptId) {
        if (!salesDiscountStatusScriptId) {
            return null;
        }
        var salesDiscountStatus = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(salesDiscountStatus_1.SalesDiscountStatusFields.Id, ",\n            ").concat(salesDiscountStatus_1.SalesDiscountStatusFields.ScriptId, ",\n            ").concat(salesDiscountStatus_1.SalesDiscountStatusFields.Name, "\n        FROM \n            ").concat(salesDiscountStatus_1.SalesDiscountStatusList, "\n        WHERE \n            ").concat(salesDiscountStatus_1.SalesDiscountStatusFields.ScriptId, " = '").concat(salesDiscountStatusScriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            salesDiscountStatus = {
                id: queryResults[0][salesDiscountStatus_1.SalesDiscountStatusFields.Id],
                scriptId: queryResults[0][salesDiscountStatus_1.SalesDiscountStatusFields.ScriptId],
                name: queryResults[0][salesDiscountStatus_1.SalesDiscountStatusFields.Name]
            };
        }
        return salesDiscountStatus;
    };
    exports.querySalesDiscountStatusByScriptId = querySalesDiscountStatusByScriptId;
    function querySalesDiscountStatusIdByScriptId(scriptid) {
        if (!scriptid)
            return null;
        var customListWrapper = new dao_1.CustomListWrapper(salesDiscountStatus_1.SalesDiscountStatusList);
        return customListWrapper.getCustomListOptionId(scriptid);
    }
    exports.querySalesDiscountStatusIdByScriptId = querySalesDiscountStatusIdByScriptId;
});
