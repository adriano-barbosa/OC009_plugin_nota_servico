/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/fileLayout", "./dao"], function (require, exports, fileLayout_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPluginImplementationByFileLayoutId = void 0;
    var queryPluginImplementationByFileLayoutId = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n            SELECT \n                ".concat(fileLayout_1.FileLayoutRecordType, ".").concat(fileLayout_1.FileLayoutFields.PluginImplementation, "\n            FROM \n                ").concat(fileLayout_1.FileLayoutRecordType, " \n            WHERE \n                ").concat(fileLayout_1.FileLayoutRecordType, ".").concat(fileLayout_1.FileLayoutFields.Id, " = ").concat(id, "\n        ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][fileLayout_1.FileLayoutFields.PluginImplementation];
        }
        return null;
    };
    exports.queryPluginImplementationByFileLayoutId = queryPluginImplementationByFileLayoutId;
});
