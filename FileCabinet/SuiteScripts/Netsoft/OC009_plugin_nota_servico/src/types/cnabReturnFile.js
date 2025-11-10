/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabReturnFileFields = exports.CnabDeliveryFileDeploymentId = exports.CnabReturnFileRecordType = exports.CnabReturnFileTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabReturnFileTable = "customrecord_brl_cnab_return_file";
    exports.CnabReturnFileRecordType = "customrecord_brl_cnab_return_file";
    exports.CnabDeliveryFileDeploymentId = "customdeploy_brl_mr_cnab_return_file";
    // Stryker restore all
    var CnabReturnFileFields;
    (function (CnabReturnFileFields) {
        CnabReturnFileFields["Id"] = "id";
        CnabReturnFileFields["CreatedDate"] = "created";
        CnabReturnFileFields["BankingInfo"] = "custrecord_brl_cnab_retfl_l_banking_info";
        CnabReturnFileFields["Subsidiary"] = "custrecord_brl_cnab_retfl_l_subsidiary";
        CnabReturnFileFields["Layout"] = "custrecord_brl_cnab_retfl_l_file_layout";
        CnabReturnFileFields["Standard"] = "custrecord_brl_cnab_retfl_l_standard";
        CnabReturnFileFields["File"] = "custrecord_brl_cnab_retfl_dc_file";
        CnabReturnFileFields["Memo"] = "custrecord_brl_cnab_retfl_ta_memo";
        CnabReturnFileFields["Status"] = "custrecord_brl_cnab_retfl_l_status";
        CnabReturnFileFields["StatusDetails"] = "custrecord_brl_cnab_retfl_ta_status_det";
    })(CnabReturnFileFields = exports.CnabReturnFileFields || (exports.CnabReturnFileFields = {}));
});
