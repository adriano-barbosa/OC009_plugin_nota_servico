/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/folder", "./dao", "N/query"], function (require, exports, folder_1, dao_1, query_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryFolderNameById = void 0;
    var queryFolderNameById = function (id) {
        var queryWrapper = new dao_1.QueryWrapper(folder_1.FolderTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: folder_1.FolderFields.Name
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: folder_1.FolderFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][folder_1.FolderFields.Name];
        }
        return null;
    };
    exports.queryFolderNameById = queryFolderNameById;
});
