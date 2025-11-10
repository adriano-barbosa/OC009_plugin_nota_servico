/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CnabDeliveryFileMapReduceParameters = exports.CnabDeliveryFileFields = exports.PaymentFileStatusEnum = exports.DeliveryFileLogFields = exports.DeliveryFileLogRecordType = exports.CnabRemoveInstallmentFromDeliveryFileDeploymentId = exports.CnabDeliveryFileDeploymentId = exports.CnabRemoveInstallmentFromDeliveryFileScriptId = exports.CnabDeliveryFileScriptId = exports.CnabDeliveryFileRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CnabDeliveryFileRecordType = "customrecord_brl_cnab_delivery_file";
    exports.CnabDeliveryFileScriptId = "customscript_brl_mr_cnab_delivery_file";
    exports.CnabRemoveInstallmentFromDeliveryFileScriptId = "customscript_brl_mr_rminst_dlvr_file";
    exports.CnabDeliveryFileDeploymentId = "customdeploy_brl_mr_cnab_delivery_file";
    exports.CnabRemoveInstallmentFromDeliveryFileDeploymentId = "customdeploy_brl_mr_rminst_dlvr_file";
    exports.DeliveryFileLogRecordType = "customrecord_brl_delivery_file_log";
    // Stryker restore all
    var DeliveryFileLogFields;
    (function (DeliveryFileLogFields) {
        DeliveryFileLogFields["CnabDeliveryFile"] = "custrecord_brl_dlvfllog_l_cnabdlvfl";
        DeliveryFileLogFields["Invoice"] = "custrecord_brl_dlvfllog_l_invoice";
        DeliveryFileLogFields["Installment"] = "custrecord_brl_dlvfllog_i_installment";
        DeliveryFileLogFields["Details"] = "custrecord_brl_dlvfllog_ta_details";
    })(DeliveryFileLogFields = exports.DeliveryFileLogFields || (exports.DeliveryFileLogFields = {}));
    var PaymentFileStatusEnum;
    (function (PaymentFileStatusEnum) {
        PaymentFileStatusEnum["ReadyForGeneration"] = "BANK_SLIP_STATUS_READY_FOR_GENERATION";
        PaymentFileStatusEnum["Generated"] = "BANK_SLIP_STATUS_GENERATED";
        PaymentFileStatusEnum["Registered"] = "BANK_SLIP_STATUS_REGISTERED";
        PaymentFileStatusEnum["Paid"] = "BANK_SLIP_STATUS_PAID";
        PaymentFileStatusEnum["Rejected"] = "BANK_SLIP_STATUS_REJECTED";
        PaymentFileStatusEnum["WrittenOff"] = "BANK_SLIP_STATUS_WRITTEN_OFF";
        PaymentFileStatusEnum["PendingBankProcessing"] = "BANK_SLIP_STATUS_PENDING_BANK_PROCESSING";
    })(PaymentFileStatusEnum = exports.PaymentFileStatusEnum || (exports.PaymentFileStatusEnum = {}));
    var CnabDeliveryFileFields;
    (function (CnabDeliveryFileFields) {
        CnabDeliveryFileFields["Id"] = "id";
        CnabDeliveryFileFields["Subsidiary"] = "custrecord_brl_cnab_dlvfl_l_subsidiary";
        CnabDeliveryFileFields["BankingInformation"] = "custrecord_brl_cnab_dlvfl_l_banking_info";
        CnabDeliveryFileFields["TotalAmount"] = "custrecord_brl_cnab_dlvfl_n_total_amount";
        CnabDeliveryFileFields["Status"] = "custrecord_brl_cnab_dlvfl_l_status";
        CnabDeliveryFileFields["StatusDetails"] = "custrecord_brl_cnab_dlvfl_ta_status_det";
        CnabDeliveryFileFields["ShowBannerMessage"] = "custrecord_brl_cnab_dlvfl_c_show_banner";
        // 2884-1|2884-2|2884-3|2885-2|2885-3
        CnabDeliveryFileFields["InstallmentAndTransactionIds"] = "custrecord_brl_cnab_dlvfl_lt_instmnt_ids";
        // 2884-1|2884-2|2884-3|2885-2|2885-3
        CnabDeliveryFileFields["RemovedInstallmentAndTransactionIds"] = "custrecord_brl_cnab_dlvfl_lt_rminst_ids";
        CnabDeliveryFileFields["PaymentData"] = "custrecord_brl_cnab_dlvfl_lt_paymt_date";
        CnabDeliveryFileFields["File"] = "custrecord_brl_cnab_dlvfl_dc_file";
        CnabDeliveryFileFields["FileLayout"] = "custrecord_brl_cnab_dlvfl_l_file_layout";
        CnabDeliveryFileFields["StartDate"] = "custrecord_brl_cnab_dlvfl_d_start_date";
        CnabDeliveryFileFields["EndDate"] = "custrecord_brl_cnab_dlvfl_d_end_date";
        CnabDeliveryFileFields["Standard"] = "custrecord_brl_cnab_dlvfl_l_standard";
        CnabDeliveryFileFields["GenerationPurpose"] = "custrecord_brl_cnab_dlvfl_l_purpose";
        CnabDeliveryFileFields["Inactive"] = "isinactive";
    })(CnabDeliveryFileFields = exports.CnabDeliveryFileFields || (exports.CnabDeliveryFileFields = {}));
    var CnabDeliveryFileMapReduceParameters;
    (function (CnabDeliveryFileMapReduceParameters) {
        CnabDeliveryFileMapReduceParameters["BatchSize"] = "custscript_brl_i_process_batch_size";
    })(CnabDeliveryFileMapReduceParameters = exports.CnabDeliveryFileMapReduceParameters || (exports.CnabDeliveryFileMapReduceParameters = {}));
});
