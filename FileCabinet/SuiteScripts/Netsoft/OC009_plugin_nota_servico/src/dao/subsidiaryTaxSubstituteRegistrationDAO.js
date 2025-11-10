/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/brazilState", "./dao", "../types/subsidiary", "../types/subsidiaryTaxSubstituteRegistration"], function (require, exports, brazilState_1, dao_1, subsidiary_1, subsidiaryTaxSubstituteRegistration_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.querySubsidiaryTaxSubstituteBySubsidiaryAndState = exports.deleteSubsidiaryTaxSubstituteRegistration = exports.editSubsidiaryTaxSubstituteRegistration = exports.createSubsidiaryTaxSubstituteRegistration = exports.querySubsidiaryTaxSubstituteRegistrations = void 0;
    function querySubsidiaryTaxSubstituteRegistrations(subsidiaryId) {
        if (subsidiaryId == null)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Id, ",\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, ",\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, ",\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration, "\n\n        FROM ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, "\n        WHERE ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, " = ").concat(subsidiaryId, "\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult.map(function (result) {
                return {
                    id: result[subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Id],
                    subsidiaryId: result[subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary],
                    stateId: result[subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State],
                    taxRegistration: result[subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration]
                };
            });
        }
        return null;
    }
    exports.querySubsidiaryTaxSubstituteRegistrations = querySubsidiaryTaxSubstituteRegistrations;
    function createSubsidiaryTaxSubstituteRegistration(fieldValues, saveRecord) {
        var recordWrapperObj = new dao_1.RecordWrapper(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationRecordType);
        recordWrapperObj.create(fieldValues, false, saveRecord);
        return recordWrapperObj;
    }
    exports.createSubsidiaryTaxSubstituteRegistration = createSubsidiaryTaxSubstituteRegistration;
    function editSubsidiaryTaxSubstituteRegistration(id, fieldValues) {
        var recordWrapperObj = new dao_1.RecordWrapper(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationRecordType);
        recordWrapperObj.submitFields(id, fieldValues);
    }
    exports.editSubsidiaryTaxSubstituteRegistration = editSubsidiaryTaxSubstituteRegistration;
    function deleteSubsidiaryTaxSubstituteRegistration(id) {
        var recordWrapperObj = new dao_1.RecordWrapper(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationRecordType);
        recordWrapperObj.delete(id);
    }
    exports.deleteSubsidiaryTaxSubstituteRegistration = deleteSubsidiaryTaxSubstituteRegistration;
    var querySubsidiaryTaxSubstituteBySubsidiaryAndState = function (subsidiaryId, stateId) {
        if (subsidiaryId == null || stateId == null)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT \n            ".concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Id, ",\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, ",\n            ").concat(brazilState_1.BrazilStateTable, ".").concat(brazilState_1.BrazilStateFields.Name, " as statename,\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, ",\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, ",\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration, "\n        FROM\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, " (NOLOCK)\n        JOIN\n            ").concat(brazilState_1.BrazilStateRecordType, " ON ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, " = ").concat(brazilState_1.BrazilStateRecordType, ".").concat(brazilState_1.BrazilStateFields.Id, "\n        JOIN\n            ").concat(subsidiary_1.SubsidiaryTable, " ON ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, "\n        WHERE\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State, " = ").concat(stateId, "\n            AND\n            ").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationTable, ".").concat(subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary, " = ").concat(subsidiaryId, "\n        ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Id],
                stateId: queryResult[0][subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.State],
                stateName: queryResult[0]["statename"],
                subsidiaryId: queryResult[0][subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.Subsidiary],
                subsidiaryName: queryResult[0][subsidiary_1.SubsidiaryFields.Name],
                taxRegistration: queryResult[0][subsidiaryTaxSubstituteRegistration_1.SubsidiaryTaxSubstituteRegistrationFields.TaxRegistration]
            };
        }
        return null;
    };
    exports.querySubsidiaryTaxSubstituteBySubsidiaryAndState = querySubsidiaryTaxSubstituteBySubsidiaryAndState;
});
