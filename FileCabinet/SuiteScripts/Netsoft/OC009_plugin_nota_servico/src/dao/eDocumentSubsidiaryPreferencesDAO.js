/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/eDocumentSubsidiaryPreferences", "./dao"], function (require, exports, eDocumentSubsidiaryPreferences_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryEDocumentSenderBySubsidiary = void 0;
    function queryEDocumentSenderBySubsidiary(subsidiaryId) {
        if (!subsidiaryId) {
            return null;
        }
        var results = new dao_1.QueryWrapper().runSuiteQL("\n        SELECT \n            ".concat(eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesTable, ".").concat(eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesFields.EDocumentSender, "\n        FROM\n            ").concat(eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesTable, "\n        WHERE\n            ").concat(eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesTable, ".").concat(eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesFields.Subsidiary, " = ").concat(subsidiaryId, "\n    "));
        var sender = null;
        if (results && results.length > 0) {
            sender = results[0][eDocumentSubsidiaryPreferences_1.EDocumentSubsidiaryPreferencesFields.EDocumentSender];
        }
        return sender;
    }
    exports.queryEDocumentSenderBySubsidiary = queryEDocumentSenderBySubsidiary;
});
