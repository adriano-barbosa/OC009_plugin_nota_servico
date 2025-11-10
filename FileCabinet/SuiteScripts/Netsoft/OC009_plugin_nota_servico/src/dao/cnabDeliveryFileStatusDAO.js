/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabDeliveryFileStatus", "./dao"], function (require, exports, cnabDeliveryFileStatus_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabDeliveryFileStatusScriptIdById = exports.queryCnabDeliveryFileStatusByScriptId = void 0;
    var queryCnabDeliveryFileStatusByScriptId = function (cnabDeliveryFileStatusScriptId) {
        if (!cnabDeliveryFileStatusScriptId) {
            return null;
        }
        var CnabDeliveryFileStatus = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id, ",\n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, "\n        FROM \n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList, "\n        WHERE \n            ").concat(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId, " = '").concat(cnabDeliveryFileStatusScriptId, "'\n    "));
        if (queryResults && queryResults.length > 0) {
            CnabDeliveryFileStatus = {
                id: queryResults[0][cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.Id],
                scriptId: queryResults[0][cnabDeliveryFileStatus_1.CnabDeliveryFileStatusFields.ScriptId]
            };
        }
        return CnabDeliveryFileStatus;
    };
    exports.queryCnabDeliveryFileStatusByScriptId = queryCnabDeliveryFileStatusByScriptId;
    var queryCnabDeliveryFileStatusScriptIdById = function (id) {
        if (!id) {
            return null;
        }
        var customListWrapper = new dao_1.CustomListWrapper(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusList);
        return customListWrapper.getCustomListOptionScriptId(id);
    };
    exports.queryCnabDeliveryFileStatusScriptIdById = queryCnabDeliveryFileStatusScriptIdById;
});
