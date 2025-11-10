define(["require", "exports", "../dao/fileProcessingRequestDAO"], function (require, exports, fileProcessingRequestDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateRequestParams = exports.getSourceRecordIdByFileProcessingRequest = void 0;
    var getSourceRecordIdByFileProcessingRequest = function (requestId) {
        return (0, fileProcessingRequestDAO_1.querySourceRecordIdByFileProcessingRequest)(requestId);
    };
    exports.getSourceRecordIdByFileProcessingRequest = getSourceRecordIdByFileProcessingRequest;
    var updateRequestParams = function (requestId, requestParams) {
        (0, fileProcessingRequestDAO_1.setRequestParams)(requestId, requestParams);
    };
    exports.updateRequestParams = updateRequestParams;
});
