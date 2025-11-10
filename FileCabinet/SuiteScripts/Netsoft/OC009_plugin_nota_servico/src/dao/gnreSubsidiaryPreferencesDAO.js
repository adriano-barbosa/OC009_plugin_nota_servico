/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/gnreSubsidiaryPreferences", "../types/subsidiary", "./dao"], function (require, exports, gnreSubsidiaryPreferences_1, subsidiary_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryGnreSubsidiaryPreferencesBySubsidiaryId = void 0;
    var queryGnreSubsidiaryPreferencesBySubsidiaryId = function (subsidiaryId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id, ",\n            ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, "\n        FROM ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, "\n        JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary, "\n        WHERE\n            ").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesTable, ".").concat(gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary, " = ").concat(subsidiaryId, "\n        ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Id],
                subsidiaryId: queryResult[0][gnreSubsidiaryPreferences_1.GnreSubsidiaryPreferencesFields.Subsidiary],
                subsidiaryName: queryResult[0][subsidiary_1.SubsidiaryFields.Name]
            };
        }
        return null;
    };
    exports.queryGnreSubsidiaryPreferencesBySubsidiaryId = queryGnreSubsidiaryPreferencesBySubsidiaryId;
});
