/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabDeliveryFileStatusFields = exports.CnabDeliveryFileStatusEnum = exports.CnabDeliveryFileStatusList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabDeliveryFileStatusList = "customlist_brl_cnab_file_status";
    var CnabDeliveryFileStatusEnum;
    (function (CnabDeliveryFileStatusEnum) {
        CnabDeliveryFileStatusEnum["PendingGeneration"] = "CNAB_STATUS_PENDING_GENERATION";
        CnabDeliveryFileStatusEnum["GeneratingBankSlips"] = "CNAB_STATUS_GEN_BANK_SLIPS";
        CnabDeliveryFileStatusEnum["BankSlipsGenerated"] = "CNAB_STATUS_BANK_SLIPS_GEN";
        CnabDeliveryFileStatusEnum["BankSlipsGenerationFailedPartially"] = "CNAB_STATUS_BANK_SLIPS_GEN_FAIL_PART";
        CnabDeliveryFileStatusEnum["BankSlipsGenerationFailed"] = "CNAB_STATUS_BANK_SLIPS_GEN_FAIL";
        CnabDeliveryFileStatusEnum["PartialCNABFileGenerated"] = "CNAB_STATUS_PART_FILE_GEN";
        CnabDeliveryFileStatusEnum["PendingCNABFile"] = "CNAB_STATUS_PEND_CNAB_FILE";
        CnabDeliveryFileStatusEnum["GeneratingCNABFile"] = "CNAB_STATUS_GEN_FILE";
        CnabDeliveryFileStatusEnum["CNABFileGenerated"] = "CNAB_STATUS_FILE_GEN";
        CnabDeliveryFileStatusEnum["CNABFileGenerationFailed"] = "CNAB_STATUS_FILE_GEN_FAIL";
        CnabDeliveryFileStatusEnum["RemovingInstallmentsFromDeliveryFile"] = "CNAB_STATUS_RMV_INST_FROM_FILE";
        CnabDeliveryFileStatusEnum["ReadyToBeGeneratedAgain"] = "CNAB_STATUS_READY_GENERATE_AGAIN";
    })(CnabDeliveryFileStatusEnum = exports.CnabDeliveryFileStatusEnum || (exports.CnabDeliveryFileStatusEnum = {}));
    var CnabDeliveryFileStatusFields;
    (function (CnabDeliveryFileStatusFields) {
        CnabDeliveryFileStatusFields["Id"] = "id";
        CnabDeliveryFileStatusFields["ScriptId"] = "scriptid";
        CnabDeliveryFileStatusFields["Name"] = "name";
    })(CnabDeliveryFileStatusFields = exports.CnabDeliveryFileStatusFields || (exports.CnabDeliveryFileStatusFields = {}));
});
