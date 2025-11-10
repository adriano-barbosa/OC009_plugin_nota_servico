/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/eDocumentCertificationSettings"], function (require, exports, query_1, dao_1, eDocumentCertificationSettings_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryFolderIdFromEDocCertificationSettings = void 0;
    var queryFolderIdFromEDocCertificationSettings = function (subsidiaryId, categoryId) {
        var result = null;
        var queryWrapper = new dao_1.QueryWrapper(eDocumentCertificationSettings_1.CertificationSettingsRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: eDocumentCertificationSettings_1.EDocumentCertificationSettingsFields.EDocumentFolderId
            })
        ];
        var firstCondition = queryWrapper.query.createCondition({
            fieldId: eDocumentCertificationSettings_1.EDocumentCertificationSettingsFields.EDocumentCategory,
            operator: query_1.Operator.ANY_OF,
            values: categoryId
        });
        var secondCondition = queryWrapper.query.createCondition({
            fieldId: eDocumentCertificationSettings_1.EDocumentCertificationSettingsFields.Subsidiary,
            operator: query_1.Operator.ANY_OF,
            values: subsidiaryId
        });
        var condition = queryWrapper.query.and(firstCondition, secondCondition);
        var queryResults = queryWrapper.run(condition, columns);
        if (queryResults && queryResults.length > 0) {
            result = queryResults[0][eDocumentCertificationSettings_1.EDocumentCertificationSettingsFields.EDocumentFolderId];
        }
        return result;
    };
    exports.queryFolderIdFromEDocCertificationSettings = queryFolderIdFromEDocCertificationSettings;
});
