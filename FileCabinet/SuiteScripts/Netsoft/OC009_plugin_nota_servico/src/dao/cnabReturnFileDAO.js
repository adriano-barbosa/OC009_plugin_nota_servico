/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/cnabReturnFileStatus", "./dao", "../types/bank", "../types/bankingInformation", "../types/cnabStandard", "N/query", "../const/translationKeys", "../translator/translator", "../types/cnabReturnFile", "./cnabReturnFileStatusDAO", "../types/customRecordType", "../types/fileLayout", "../types/returnFileLog", "../types/returnFileOccurrence", "../types/subsidiary", "../types/systemNote"], function (require, exports, cnabReturnFileStatus_1, dao_1, bank_1, bankingInformation_1, cnabStandard_1, query, translationKeys_1, translator_1, cnabReturnFile_1, cnabReturnFileStatusDAO_1, customRecordType_1, fileLayout_1, returnFileLog_1, returnFileOccurrence_1, subsidiary_1, systemNote_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabReturnFileDataLogById = exports.updateCnabReturnFileWithStatus = void 0;
    function updateCnabReturnFileWithStatus(cnabReturnFileId, status) {
        var _a;
        var cnabReturnFileWrapper = new dao_1.RecordWrapper(cnabReturnFile_1.CnabReturnFileRecordType);
        cnabReturnFileWrapper.submitFields(cnabReturnFileId, [
            {
                id: cnabReturnFile_1.CnabReturnFileFields.Status,
                value: (_a = (0, cnabReturnFileStatusDAO_1.queryCnabReturnFileStatusByScriptId)(status)) === null || _a === void 0 ? void 0 : _a.id
            }
        ]);
    }
    exports.updateCnabReturnFileWithStatus = updateCnabReturnFileWithStatus;
    function queryCnabReturnFileDataLogById(cnabReturnFileId) {
        var logData = null;
        if (!cnabReturnFileId)
            return logData;
        var processingStatus = (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RET_FILE_STATUS_PROCESSING);
        var queryWrapper = new dao_1.QueryWrapper();
        var sql = "\n        SELECT\n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Name, " AS bank,\n            ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.ScriptId, " AS standard,\n            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, " AS subsidiary,\n            ").concat(fileLayout_1.FileLayoutRecordType, ".").concat(bankingInformation_1.FileLayoutFields.Name, " AS layout,\n            TO_CHAR(").concat(systemNote_1.SystemNoteTable, ".").concat(systemNote_1.SystemNoteFields.Date, ", 'YYYY\"-\"MM\"-\"DD\"T\"HH24\":\"MI\":\"sstzh:tzm') AS datetime,\n            ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.ExternalId, " AS status,\n            (SELECT COUNT(*) FROM ").concat(returnFileOccurrence_1.ReturnFileOccurrenceRecordType, " WHERE ").concat(returnFileOccurrence_1.ReturnFileOccurrenceRecordType, ".").concat(returnFileOccurrence_1.ReturnFileOccurrenceFields.CnabReturnFile, " = '").concat(cnabReturnFileId, "') as occurrencecount,\n            (SELECT COUNT(*) FROM ").concat(returnFileLog_1.ReturnFileLogRecordType, " WHERE ").concat(returnFileLog_1.ReturnFileLogRecordType, ".").concat(returnFileLog_1.ReturnFileLogFields.CnabReturnFile, " = '").concat(cnabReturnFileId, "') as processinglogscount\n        FROM\n            ").concat(cnabReturnFile_1.CnabReturnFileTable, "\n            JOIN ").concat(bankingInformation_1.BankingInformationRecordType, " ON\n                ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.BankingInfo, "\n            JOIN ").concat(bank_1.BankRecordType, " ON\n                ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(bankingInformation_1.BankingInformationRecordType, ".").concat(bankingInformation_1.BankingInformationFields.Bank, "\n            JOIN ").concat(query.Type.CUSTOM_RECORD_TYPE, " ON\n                ").concat(query.Type.CUSTOM_RECORD_TYPE, ".").concat(customRecordType_1.CustomRecordTypeFields.ScriptId, " = UPPER('").concat(cnabReturnFile_1.CnabReturnFileTable, "')\n            JOIN ").concat(subsidiary_1.SubsidiaryTable, " ON\n                ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.Subsidiary, "\n            JOIN ").concat(fileLayout_1.FileLayoutRecordType, " ON\n                ").concat(fileLayout_1.FileLayoutRecordType, ".").concat(bankingInformation_1.FileLayoutFields.Id, " = ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.Layout, "\n            JOIN ").concat(cnabStandard_1.CnabStandardCustomList, " ON\n                ").concat(cnabStandard_1.CnabStandardCustomList, ".").concat(cnabStandard_1.CnabStandardFields.Id, " = ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.Standard, "\n            JOIN ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, " ON\n                ").concat(cnabReturnFileStatus_1.CnabReturnFileStatusTable, ".").concat(cnabReturnFileStatus_1.CnabReturnFileStatusFields.Id, " = ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.Status, "\n            JOIN ").concat(systemNote_1.SystemNoteTable, " ON\n                ").concat(systemNote_1.SystemNoteTable, ".").concat(systemNote_1.SystemNoteFields.RecordTypeId, " = ").concat(query.Type.CUSTOM_RECORD_TYPE, ".").concat(customRecordType_1.CustomRecordTypeFields.Id, " AND\n                ").concat(systemNote_1.SystemNoteTable, ".").concat(systemNote_1.SystemNoteFields.RecordId, " = '").concat(cnabReturnFileId, "' AND\n                UPPER(").concat(systemNote_1.SystemNoteTable, ".").concat(systemNote_1.SystemNoteFields.Field, ") = UPPER('").concat(cnabReturnFile_1.CnabReturnFileFields.Status, "') AND\n                ").concat(systemNote_1.SystemNoteTable, ".").concat(systemNote_1.SystemNoteFields.NewValue, " = '").concat(processingStatus, "'\n            WHERE ").concat(cnabReturnFile_1.CnabReturnFileTable, ".").concat(cnabReturnFile_1.CnabReturnFileFields.Id, " = '").concat(cnabReturnFileId, "'\n    ");
        var queryResult = queryWrapper.runSuiteQL(sql);
        if (queryResult.length > 0) {
            logData = {
                bank: queryResult[0]["bank"],
                standard: queryResult[0]["standard"],
                subsidiary: queryResult[0]["subsidiary"],
                layout: queryResult[0]["layout"],
                datetime: queryResult[0]["datetime"],
                status: queryResult[0]["status"],
                occurrenceCount: queryResult[0]["occurrencecount"],
                processingLogsCount: queryResult[0]["processinglogscount"]
            };
        }
        return logData;
    }
    exports.queryCnabReturnFileDataLogById = queryCnabReturnFileDataLogById;
});
