/**
 * Copyright (c) 2020, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/fileDAO"], function (require, exports, fileDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFileSizeById = exports.getApiFilePath = exports.getFileNameById = exports.getFileIdByName = void 0;
    var getFileIdByName = function (fileName) {
        if (!fileName)
            return null;
        return (0, fileDAO_1.getFileId)(fileName);
    };
    exports.getFileIdByName = getFileIdByName;
    function getFileNameById(id) {
        return (0, fileDAO_1.queryFileNameById)(id);
    }
    exports.getFileNameById = getFileNameById;
    var getApiFilePath = function (uuid, apiFileName) {
        var uuidFileId = (0, exports.getFileIdByName)(uuid);
        if (!uuidFileId)
            return null;
        var uuidPath = (0, fileDAO_1.getFilePathFromId)(uuidFileId);
        return uuidPath.replace(uuid + ".bin", apiFileName);
    };
    exports.getApiFilePath = getApiFilePath;
    var getFileSizeById = function (id) {
        return (0, fileDAO_1.queryFileSizeById)(id);
    };
    exports.getFileSizeById = getFileSizeById;
});
