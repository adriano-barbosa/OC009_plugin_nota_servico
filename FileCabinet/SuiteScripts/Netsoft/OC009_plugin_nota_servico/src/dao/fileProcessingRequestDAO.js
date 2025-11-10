/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/fileProcessingRequest", "./dao"], function (require, exports, fileProcessingRequest_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setRequestParams = exports.querySourceRecordIdByFileProcessingRequest = void 0;
    var querySourceRecordIdByFileProcessingRequest = function (requestId) {
        var sql = "SELECT TOP 1 ".concat(fileProcessingRequest_1.FileProcessingRequestTable, ".").concat(fileProcessingRequest_1.FileProcessingRequestFields.SourceRecordId, " \n                 FROM ").concat(fileProcessingRequest_1.FileProcessingRequestTable, " \n                 WHERE ").concat(fileProcessingRequest_1.FileProcessingRequestTable, ".").concat(fileProcessingRequest_1.FileProcessingRequestFields.InternalId, " = ").concat(requestId);
        var sourceRecord = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (sourceRecord && sourceRecord.length > 0) {
            return sourceRecord[0][fileProcessingRequest_1.FileProcessingRequestFields.SourceRecordId];
        }
        return null;
    };
    exports.querySourceRecordIdByFileProcessingRequest = querySourceRecordIdByFileProcessingRequest;
    var setRequestParams = function (requestId, requestParams) {
        var fileProcessingRequestWrapper = new dao_1.RecordWrapper(fileProcessingRequest_1.FileProcessingRequestRecordType);
        fileProcessingRequestWrapper.submitFields(requestId, [
            {
                id: fileProcessingRequest_1.FileProcessingRequestFields.RequestParameters,
                value: requestParams
            }
        ]);
    };
    exports.setRequestParams = setRequestParams;
});
