/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/requireLib", "../entity/fileEntity", "../const/constants", "../runtime/runtime"], function (require, exports, requireLib, fileEntity_1, constants_1, runtime_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateTransactionEIStatus = exports.loadEIApi = exports.EIStatusEnum = void 0;
    var UUID_FILE_NAME = "76678e24-ba70-11e8-96f8-529269fb1459";
    var API_FILE_NAME = "manage_status_audit_trail";
    var globalEIApi = null;
    var EIStatusEnum;
    (function (EIStatusEnum) {
        EIStatusEnum["FOR_GENERATION"] = "1";
        EIStatusEnum["READY_FOR_SENDING"] = "3";
        EIStatusEnum["CERTIFICATION_IN_PROGRESS"] = "20";
        EIStatusEnum["CERTIFICATION_DATA_ERROR"] = "21";
        EIStatusEnum["CERTIFICATION_FAILED"] = "22";
    })(EIStatusEnum = exports.EIStatusEnum || (exports.EIStatusEnum = {}));
    var loadEIApi = function (apiFilePath) {
        if (!globalEIApi) {
            globalEIApi = requireLib.getScriptModule(apiFilePath);
        }
        return globalEIApi;
    };
    exports.loadEIApi = loadEIApi;
    var updateTransactionEIStatus = function (context) {
        if (context == null)
            return;
        var apiFilePath = (0, fileEntity_1.getApiFilePath)(UUID_FILE_NAME, API_FILE_NAME);
        var EIApi = (0, exports.loadEIApi)(apiFilePath);
        var eiStatus = {
            transactionId: context.transactionId,
            transactionType: context.transactionType,
            eDocStatus: context.eDocStatus,
            eventType: context.eventType,
            details: context.details,
            owner: runtime_1.Runtime.getCurrentUserID().toString(),
            isUpdateFields: context.isUpdateFields,
            extraFieldsForUpdate: context.extraFieldsForUpdate,
            bundleId: constants_1.Constants.SUITEAPP_ID,
            bundleName: constants_1.Constants.SUITEAPP_NAME
        };
        if (context.entity) {
            eiStatus.entity = context.entity;
        }
        EIApi.insertAuditTrail(eiStatus);
    };
    exports.updateTransactionEIStatus = updateTransactionEIStatus;
});
