/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/gnreSubsidiaryPreferencesDAO"], function (require, exports, gnreSubsidiaryPreferencesDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.hasGnreSubsidiaryPreferences = exports.getGnreSubsidiaryPreferencesBySubsidiaryId = void 0;
    var getGnreSubsidiaryPreferencesBySubsidiaryId = function (subsidiaryId) {
        if (!subsidiaryId)
            return null;
        return (0, gnreSubsidiaryPreferencesDAO_1.queryGnreSubsidiaryPreferencesBySubsidiaryId)(subsidiaryId);
    };
    exports.getGnreSubsidiaryPreferencesBySubsidiaryId = getGnreSubsidiaryPreferencesBySubsidiaryId;
    var hasGnreSubsidiaryPreferences = function (subsidiaryId) {
        return (0, gnreSubsidiaryPreferencesDAO_1.queryGnreSubsidiaryPreferencesBySubsidiaryId)(subsidiaryId) !== null;
    };
    exports.hasGnreSubsidiaryPreferences = hasGnreSubsidiaryPreferences;
});
