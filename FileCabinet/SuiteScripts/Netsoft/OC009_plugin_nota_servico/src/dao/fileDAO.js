/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "N/query", "N/file", "N/query", "../types/file"], function (require, exports, dao_1, query, file, query_1, file_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryFileSizeById = exports.queryFileUrlFromId = exports.getFileUrlFromId = exports.getFilePathFromId = exports.queryFileNameById = exports.getFileId = void 0;
    function getFileId(fileName) {
        var fileId = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.FILE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: file_1.FileFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: file_1.FileFields.Name,
            operator: query.Operator.IS,
            values: fileName
        });
        queryWrapper.run(condition, columns).forEach(function (result) {
            fileId = result.id;
        });
        return fileId;
    }
    exports.getFileId = getFileId;
    function queryFileNameById(id) {
        var queryWrapper = new dao_1.QueryWrapper(query.Type.FILE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: file_1.FileFields.Name
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: file_1.FileFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][file_1.FileFields.Name];
        }
        return null;
    }
    exports.queryFileNameById = queryFileNameById;
    var getFilePathFromId = function (id) {
        var _a;
        return (_a = file.load({ id: id })) === null || _a === void 0 ? void 0 : _a.path;
    };
    exports.getFilePathFromId = getFilePathFromId;
    var getFileUrlFromId = function (id) {
        var _a;
        return (_a = file.load({ id: id })) === null || _a === void 0 ? void 0 : _a.url;
    };
    exports.getFileUrlFromId = getFileUrlFromId;
    var queryFileUrlFromId = function (id) {
        var fileUrl = null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.FILE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: file_1.FileFields.Url
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: file_1.FileFields.Id,
            operator: query.Operator.EQUAL,
            values: [id]
        });
        queryWrapper.run(condition, columns).forEach(function (result) {
            fileUrl = result[file_1.FileFields.Url];
        });
        return fileUrl;
    };
    exports.queryFileUrlFromId = queryFileUrlFromId;
    function queryFileSizeById(id) {
        var queryWrapper = new dao_1.QueryWrapper(query.Type.FILE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: file_1.FileFields.Size
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: file_1.FileFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][file_1.FileFields.Size];
        }
        return 0;
    }
    exports.queryFileSizeById = queryFileSizeById;
});
