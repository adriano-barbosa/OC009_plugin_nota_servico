/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabReturnFileStatusList = exports.CnabReturnFileStatusFields = exports.CnabReturnFileStatusTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabReturnFileStatusTable = "customlist_brl_cnab_ret_file_status";
    var CnabReturnFileStatusFields;
    (function (CnabReturnFileStatusFields) {
        CnabReturnFileStatusFields["Id"] = "id";
        CnabReturnFileStatusFields["ExternalId"] = "scriptid";
        CnabReturnFileStatusFields["Name"] = "Name";
    })(CnabReturnFileStatusFields = exports.CnabReturnFileStatusFields || (exports.CnabReturnFileStatusFields = {}));
    var CnabReturnFileStatusList;
    (function (CnabReturnFileStatusList) {
        CnabReturnFileStatusList["Pending"] = "CNAB_RET_FILE_STATUS_PENDING";
        CnabReturnFileStatusList["Processing"] = "CNAB_RET_FILE_STATUS_PROCESSING";
        CnabReturnFileStatusList["Processed"] = "CNAB_RET_FILE_STATUS_PROCESSED";
        CnabReturnFileStatusList["Failed"] = "CNAB_RET_FILE_STATUS_FAILED";
    })(CnabReturnFileStatusList = exports.CnabReturnFileStatusList || (exports.CnabReturnFileStatusList = {}));
});
