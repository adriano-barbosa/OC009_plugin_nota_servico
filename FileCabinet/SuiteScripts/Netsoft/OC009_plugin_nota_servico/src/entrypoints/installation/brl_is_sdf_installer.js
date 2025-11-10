/**
 * * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType sdfinstallationscript
 */
define(["require", "exports", "N/log", "N/task", "../../types/transaction", "../../entity/customTransactionEntity", "../../lib/eiRegisterAPILib", "../../types/inboundDelivery", "../../types/cancellationJournal", "../../types/correctionLetter", "../../types/eDocumentCancellation", "../../types/goodsReturn", "../../types/importBill", "../../types/outboundDelivery"], function (require, exports, log, task, transaction_1, customTransactionEntity_1, eiRegisterAPILib_1, inboundDelivery_1, cancellationJournal_1, correctionLetter_1, eDocumentCancellation_1, goodsReturn_1, importBill_1, outboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addFieldsToCustomTransactions = exports.registerCustomTransactionsToEI = exports.createScheduledDefaultDataInstallationTask = exports.run = void 0;
    /**
     * Defines what is executed when the script is specified by the SDF deployment(in the deploy.xml file of an SDF project).
     * @param {fromVersion} scriptContext.fromVersion - The version of the SuiteApp currently installed on the account. Specify null if this is a new installation.
     * @param {toVersion} scriptContext.toVersion - The version of the SuiteApp that will be installed on the account.
     */
    var run = function (_scriptContext) {
        log.audit("Brazil Localization Installer", "Starting");
        try {
            var taskId = (0, exports.createScheduledDefaultDataInstallationTask)();
            log.audit("Brazil Localization Installer", "Completed TaskID: ".concat(taskId));
        }
        catch (exception) {
            log.error("Brazil Localization Installation Error", "Error while create the task of Scheduled Script to create the default data ".concat(exception.message));
        }
        (0, exports.registerCustomTransactionsToEI)();
        (0, exports.addFieldsToCustomTransactions)();
    };
    exports.run = run;
    /**
     * Create the task for the Scheduled Script
     */
    var createScheduledDefaultDataInstallationTask = function () {
        return task
            .create({
            taskType: task.TaskType.SCHEDULED_SCRIPT,
            scriptId: "customscript_brl_sc_sdf_installer",
            deploymentId: "customdeploy_brl_sc_sdf_installer"
        })
            .submit();
    };
    exports.createScheduledDefaultDataInstallationTask = createScheduledDefaultDataInstallationTask;
    var registerCustomTransactionsToEI = function () {
        var customTransactionsToRegister = [
            outboundDelivery_1.OutboundDeliveryCustomTransactionType,
            eDocumentCancellation_1.EDocumentCancellationCustomTransactionType,
            correctionLetter_1.CorrectionLetterCustomTransactionType,
            goodsReturn_1.GoodsReturnCustomTransactionType,
            importBill_1.ImportBillTransactionType,
            inboundDelivery_1.InboundDeliveryCustomTransactionType,
            inboundDelivery_1.InboundDeliveryCreditCustomTransactionType,
            cancellationJournal_1.CancellationJournalTransactionType
        ];
        (0, eiRegisterAPILib_1.registerCustomTransactionToElectronicInvoicing)(customTransactionsToRegister);
    };
    exports.registerCustomTransactionsToEI = registerCustomTransactionsToEI;
    var addFieldsToCustomTransactions = function () {
        var customColumnIds = [transaction_1.TransactionItemFields.CFOP, transaction_1.TransactionItemFields.LineSequence, transaction_1.TransactionItemFields.OriginCode];
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(outboundDelivery_1.OutboundDeliveryCustomTransactionType, customColumnIds);
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(eDocumentCancellation_1.EDocumentCancellationCustomTransactionType, customColumnIds);
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(goodsReturn_1.GoodsReturnCustomTransactionType, customColumnIds);
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(inboundDelivery_1.InboundDeliveryCustomTransactionType, customColumnIds);
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(inboundDelivery_1.InboundDeliveryCreditCustomTransactionType, customColumnIds);
        (0, customTransactionEntity_1.addCustomTransactionColumnFields)(importBill_1.ImportBillTransactionType, customColumnIds);
    };
    exports.addFieldsToCustomTransactions = addFieldsToCustomTransactions;
});
