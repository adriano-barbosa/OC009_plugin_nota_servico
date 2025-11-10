/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/eDocumentCancellationDAO", "../enum/certifiedEDocumentStatusEnum"], function (require, exports, eDocumentCancellationDAO_1, certifiedEDocumentStatusEnum_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isCancellationEditable = exports.getTransactionCustomDataSourceCancelFields = void 0;
    var getTransactionCustomDataSourceCancelFields = function (transactionId) {
        return (0, eDocumentCancellationDAO_1.queryTransactionCustomDataSourceCancelFieldsSuiteQL)(transactionId);
    };
    exports.getTransactionCustomDataSourceCancelFields = getTransactionCustomDataSourceCancelFields;
    var isCancellationEditable = function (statusId) {
        var statusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || statusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isCancellationEditable = isCancellationEditable;
});
