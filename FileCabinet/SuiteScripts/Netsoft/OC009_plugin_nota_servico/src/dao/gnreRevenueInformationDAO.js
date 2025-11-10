/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./dao", "../types/gnreRevenueBreakdown", "../types/gnreRevenueInformation"], function (require, exports, dao_1, gnreRevenueBreakdown_1, gnreRevenueInformation_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.deleteRevenueInformation = exports.editRevenueInformation = exports.createRevenueInformation = exports.queryRevenueInformationForSubsidiaryPreference = void 0;
    function queryRevenueInformationForSubsidiaryPreference(subsidiaryPreferId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.Id, ",\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences, ",\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.State, ",\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode, ",\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueBreakdown, ",\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, ".").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Name, " AS revenuebeakdowndescription,\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.ProductCode, ",\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode, "\n\n        FROM ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, "\n\n        LEFT JOIN\n            ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, " (NOLOCK) ON (\n                ").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownTable, ".").concat(gnreRevenueBreakdown_1.GnreRevenueBreakdownFields.Id, " = ").concat(gnreRevenueInformation_1.GnreRevenueInformationTable, ".").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueBreakdown, ")\n\n        WHERE\n            ").concat(gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences, " = ").concat(subsidiaryPreferId, "\n    "));
        if (queryResult) {
            return queryResult.map(function (result) {
                return {
                    id: result[gnreRevenueInformation_1.GnreRevenueInformationFields.Id],
                    subsidiaryPreferencesId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.SubsidiaryPreferences],
                    stateId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.State],
                    revenueCodeId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueCode],
                    revenueBeakdownId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.RevenueBreakdown],
                    revenueBeakdownDescription: result["revenuebeakdowndescription"],
                    productCodeId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.ProductCode],
                    cfopCodeId: result[gnreRevenueInformation_1.GnreRevenueInformationFields.CfopCode]
                };
            });
        }
        return [];
    }
    exports.queryRevenueInformationForSubsidiaryPreference = queryRevenueInformationForSubsidiaryPreference;
    function createRevenueInformation(fieldValues, saveRecord) {
        var recordWrapperobj = new dao_1.RecordWrapper(gnreRevenueInformation_1.GnreRevenueInformationRecordType);
        recordWrapperobj.create(fieldValues, false, saveRecord);
        return recordWrapperobj.getRecordObj();
    }
    exports.createRevenueInformation = createRevenueInformation;
    function editRevenueInformation(id, fieldValues) {
        var recordWrapperobj = new dao_1.RecordWrapper(gnreRevenueInformation_1.GnreRevenueInformationRecordType);
        recordWrapperobj.submitFields(id, fieldValues);
        return recordWrapperobj.getRecordObj();
    }
    exports.editRevenueInformation = editRevenueInformation;
    function deleteRevenueInformation(id) {
        var recordWrapperobj = new dao_1.RecordWrapper(gnreRevenueInformation_1.GnreRevenueInformationRecordType);
        recordWrapperobj.delete(id);
        return recordWrapperobj.getRecordObj();
    }
    exports.deleteRevenueInformation = deleteRevenueInformation;
});
