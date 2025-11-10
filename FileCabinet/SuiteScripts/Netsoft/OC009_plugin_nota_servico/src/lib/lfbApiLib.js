/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/fileDAO", "../const/constants", "../entity/fileEntity", "../lib/requireLib"], function (require, exports, fileDAO_1, constants_1, fileEntity_1, requireLib) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createLFBFileProcessingRequest = exports.loadModule = exports.FileProcessingRequestStatusEnum = exports.LfbRequestType = exports.LfbFileImporterMapReduceScriptDeploymentId = void 0;
    exports.LfbFileImporterMapReduceScriptDeploymentId = "customdeploy_lfb_mr_file_importer";
    var LfbRequestType;
    (function (LfbRequestType) {
        LfbRequestType["Import"] = "FILEIMPORT";
        LfbRequestType["Build"] = "FILEBUILD";
    })(LfbRequestType = exports.LfbRequestType || (exports.LfbRequestType = {}));
    var FileProcessingRequestStatusEnum;
    (function (FileProcessingRequestStatusEnum) {
        FileProcessingRequestStatusEnum["Pending"] = "LFB_FLEPRCREQSTATUS_PENDING";
        FileProcessingRequestStatusEnum["Processing"] = "LFB_FLEPRCREQSTATUS_PROCESSING";
        FileProcessingRequestStatusEnum["Completed"] = "LFB_FLEPRCREQSTATUS_COMPLETED";
        FileProcessingRequestStatusEnum["Failed"] = "LFB_FLEPRCREQSTATUS_FAILED";
    })(FileProcessingRequestStatusEnum = exports.FileProcessingRequestStatusEnum || (exports.FileProcessingRequestStatusEnum = {}));
    var LFB_API_NAME = "lfb_api.js";
    var BRL_UUID = "19bb6f1e-dc94-4814-b535-c2a98d48c215";
    var loadModule = function (functionName) {
        var uuidFileId = (0, fileEntity_1.getFileIdByName)(constants_1.Constants.LFB_API_BRL_UUID + ".bin");
        if (!uuidFileId)
            return null;
        var uuidPath = (0, fileDAO_1.getFilePathFromId)(uuidFileId);
        return requireLib.getScriptModule(uuidPath.replace(constants_1.Constants.LFB_API_BRL_UUID + ".bin", functionName));
    };
    exports.loadModule = loadModule;
    var createLFBFileProcessingRequest = function (context) {
        var lfbApi = (0, exports.loadModule)(LFB_API_NAME);
        var token = lfbApi.getToken("brl", BRL_UUID);
        return lfbApi.createFileProcessingRequest(context, token);
    };
    exports.createLFBFileProcessingRequest = createLFBFileProcessingRequest;
});
