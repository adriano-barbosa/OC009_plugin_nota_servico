/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabDeliveryFileDAO", "../dao/dao", "../dao/cnabStandardDAO", "./cnabDeliveryFileStatusEntity", "../lib/clientCacheLib", "../entrypoints/spa/constants", "../types/cnabDeliveryFile", "../types/cnabDeliveryFileStatus", "../types/cnabStandard"], function (require, exports, cnabDeliveryFileDAO_1, dao_1, cnabStandardDAO_1, cnabDeliveryFileStatusEntity_1, clientCacheLib_1, constants_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isGeneratingCNABFileStatus = exports.isCnabDeliveryFileEndStatus = exports.isCnabDeliveryFileStartStatus = exports.getCnabDeliveryFileDataLogById = exports.updateCnabDeliveryStatusAndGeneratedFile = exports.updateCnabDeliveryFields = exports.getCnabDeliveryFileById = exports.submitCnabDeliveryFields = exports.getCnabStandardIdByScriptId = exports.getCnabStandardValue = exports.getCnabDeliveryFileStatusById = exports.getCnabDeliveryFileStatusMappingByTransactionTypeAndId = exports.getCnabDataByInvoiceId = exports.getCnabDeliveryFilesByStatus = void 0;
    var getCnabDeliveryFileStatusTextByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabStandardIdByScriptIdCache = new clientCacheLib_1.ClientCache();
    var getCnabDeliveryFileByIdCache = new clientCacheLib_1.ClientCache();
    var getCnabDeliveryFilesByStatus = function (status) {
        return (0, cnabDeliveryFileDAO_1.queryCnabDeliveryFilesByStatus)(status);
    };
    exports.getCnabDeliveryFilesByStatus = getCnabDeliveryFilesByStatus;
    var getCnabDataByInvoiceId = function (invoiceId) {
        return (0, cnabDeliveryFileDAO_1.searchCnabDataByInvoiceId)(invoiceId);
    };
    exports.getCnabDataByInvoiceId = getCnabDataByInvoiceId;
    var getCnabDeliveryFileStatusMappingByTransactionTypeAndId = function (transactionType, transactionId) {
        return (0, cnabDeliveryFileDAO_1.queryCnabDeliveryFileStatusMappingByTransactionTypeAndId)(transactionType, transactionId);
    };
    exports.getCnabDeliveryFileStatusMappingByTransactionTypeAndId = getCnabDeliveryFileStatusMappingByTransactionTypeAndId;
    var getCnabDeliveryFileStatusById = function (id) {
        if (!id)
            return null;
        return getCnabDeliveryFileStatusTextByIdCache.get({
            key: id.toString(),
            loader: function () { return (0, cnabDeliveryFileDAO_1.queryCnabDeliveryFileStatusById)(id); }
        });
    };
    exports.getCnabDeliveryFileStatusById = getCnabDeliveryFileStatusById;
    var getCnabStandardValue = function (standard) {
        var _a;
        var standardMap = (_a = {},
            _a[constants_1.CnabStandard["240"]] = cnabStandard_1.CnabStandardValues.CNAB240,
            _a[constants_1.CnabStandard["400"]] = cnabStandard_1.CnabStandardValues.CNAB400,
            _a[constants_1.CnabStandard["750"]] = cnabStandard_1.CnabStandardValues.CNAB750,
            _a);
        return standardMap[standard];
    };
    exports.getCnabStandardValue = getCnabStandardValue;
    var getCnabStandardIdByScriptId = function (standard) {
        return getCnabStandardIdByScriptIdCache.get({
            key: standard,
            loader: function () { return (0, cnabStandardDAO_1.queryCnabStandardIdByScriptId)(standard); }
        });
    };
    exports.getCnabStandardIdByScriptId = getCnabStandardIdByScriptId;
    var submitCnabDeliveryFields = function (recordId, fieldValues) {
        var cnabDeliveryFileWrapper = new dao_1.RecordWrapper(constants_1.CnabDeliveryFileRecordType);
        cnabDeliveryFileWrapper.submitFields(recordId, fieldValues);
    };
    exports.submitCnabDeliveryFields = submitCnabDeliveryFields;
    var getCnabDeliveryFileById = function (id) {
        return getCnabDeliveryFileByIdCache.get({
            key: id,
            loader: function () { return (0, cnabDeliveryFileDAO_1.queryCnabDeliveryFileById)(id); }
        });
    };
    exports.getCnabDeliveryFileById = getCnabDeliveryFileById;
    var updateCnabDeliveryFields = function (recordId, totalAmount, installmentsIds, paymentData) {
        var fieldsToUpdate = [{ id: cnabDeliveryFile_1.CnabDeliveryFileFields.TotalAmount, value: totalAmount }];
        if (installmentsIds === "" || !!installmentsIds) {
            fieldsToUpdate.push({ id: cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds, value: installmentsIds });
        }
        if (paymentData) {
            fieldsToUpdate.push({ id: cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData, value: paymentData });
        }
        (0, exports.submitCnabDeliveryFields)(recordId, fieldsToUpdate);
    };
    exports.updateCnabDeliveryFields = updateCnabDeliveryFields;
    var updateCnabDeliveryStatusAndGeneratedFile = function (cnabDeliveryFileId, status, fileId) {
        var _a;
        (0, exports.submitCnabDeliveryFields)(cnabDeliveryFileId, [
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.Status,
                value: (_a = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(status)) === null || _a === void 0 ? void 0 : _a.id
            },
            {
                id: cnabDeliveryFile_1.CnabDeliveryFileFields.File,
                value: fileId
            }
        ]);
    };
    exports.updateCnabDeliveryStatusAndGeneratedFile = updateCnabDeliveryStatusAndGeneratedFile;
    var getCnabDeliveryFileDataLogById = function (cnabDeliveryFileId) {
        return (0, cnabDeliveryFileDAO_1.queryCnabDeliveryFileDataLogById)(cnabDeliveryFileId);
    };
    exports.getCnabDeliveryFileDataLogById = getCnabDeliveryFileDataLogById;
    function isCnabDeliveryFileStartStatus(status) {
        var statusScriptId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(status);
        return statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingCNABFile || statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingBankSlips;
    }
    exports.isCnabDeliveryFileStartStatus = isCnabDeliveryFileStartStatus;
    function isCnabDeliveryFileEndStatus(status) {
        var statusScriptId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(status);
        return (statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated ||
            statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated ||
            statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed);
    }
    exports.isCnabDeliveryFileEndStatus = isCnabDeliveryFileEndStatus;
    function isGeneratingCNABFileStatus(status) {
        var statusScriptId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(status);
        return statusScriptId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile;
    }
    exports.isGeneratingCNABFileStatus = isGeneratingCNABFileStatus;
});
