/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabReturnOccurrenceCode", "./dao", "../types/cnabStandard", "../types/cnabReturnOccurrenceCodeAction", "../types/bank"], function (require, exports, cnabReturnOccurrenceCode_1, dao_1, cnabStandard_1, cnabReturnOccurrenceCodeAction_1, bank_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = exports.queryCnabReturnOccurenceCodeByCodeBanksAndStandard = void 0;
    var queryCnabReturnOccurenceCodeByCodeBanksAndStandard = function (code, bankIds, cnabStandard, cnabReturnOccurrenceCodeIdToIgnore) {
        if (!code || !cnabStandard || !bankIds || bankIds.length === 0) {
            return [];
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var cnabReturnOccurrenceCodeIds = [];
        //prettier-ignore
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMapFields.CNABReturnOccurrenceCodeId, " AS id\n        FROM \n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, "\n        JOIN\n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, " ON ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Id, " = ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMapFields.CNABReturnOccurrenceCodeId, " AND\n                                           ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code, " = '").concat(code, "' AND\n                                           ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.CnabStandard, " = ").concat(cnabStandard, "\n                                           ").concat(cnabReturnOccurrenceCodeIdToIgnore ? " AND ".concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Id, " <> ").concat(cnabReturnOccurrenceCodeIdToIgnore) : '', "\n        WHERE \n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMapFields.BankId, " IN (").concat(bankIds, ")            \n    "));
        queryResults.forEach(function (result) {
            cnabReturnOccurrenceCodeIds.push(result["id"]);
        });
        return cnabReturnOccurrenceCodeIds;
    };
    exports.queryCnabReturnOccurenceCodeByCodeBanksAndStandard = queryCnabReturnOccurenceCodeByCodeBanksAndStandard;
    var queryCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = function (cnabStandard, bankExternalId) {
        if (!cnabStandard || !bankExternalId) {
            return {};
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var occurrenceCodes = {};
        //prettier-ignore
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Id, ",\n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code, ",\n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Description, ",\n            UPPER(").concat(cnabReturnOccurrenceCodeAction_1.CnabReturnOccurrenceCodeAction, ".").concat(cnabReturnOccurrenceCodeAction_1.CnabReturnOccurrenceCodeActionFields.ScriptId, ") as ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Action, "\n        FROM\n            ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, "\n                JOIN ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, "\n                     ON ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".id = ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMapFields.CNABReturnOccurrenceCodeId, "\n                JOIN ").concat(bank_1.BankRecordType, "\n                     ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMap, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeBankMapFields.BankId, "\n                JOIN ").concat(cnabStandard_1.CnabStandardCustomList, "\n                     ON ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.Id, " = ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.CnabStandard, "\n                JOIN ").concat(cnabReturnOccurrenceCodeAction_1.CnabReturnOccurrenceCodeAction, "\n                     ON ").concat(cnabReturnOccurrenceCodeAction_1.CnabReturnOccurrenceCodeAction, ".").concat(cnabReturnOccurrenceCodeAction_1.CnabReturnOccurrenceCodeActionFields.Id, " = ").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCode, ".").concat(cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Action, "\n        WHERE\n            ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.ScriptId, " = UPPER('").concat(cnabStandard, "') AND\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.ExternalId, " = '").concat(bankExternalId, "'\n    "));
        queryResults.forEach(function (result) {
            occurrenceCodes[result[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code]] = {
                id: result[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Id],
                code: result[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code],
                description: result[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Description],
                cnabStandard: cnabStandard,
                bankExternalId: bankExternalId,
                action: result[cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Action]
            };
        });
        return occurrenceCodes;
    };
    exports.queryCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = queryCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId;
});
