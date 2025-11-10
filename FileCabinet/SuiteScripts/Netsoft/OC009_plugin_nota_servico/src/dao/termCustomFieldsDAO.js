/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/termCustomFields", "./dao", "../types/term"], function (require, exports, termCustomFields_1, dao_1, term_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.deleteTermCustomFields = exports.queryTermCustomFieldsByTerm = exports.saveTermCustomFields = void 0;
    var saveTermCustomFields = function (mapping) {
        var recordWrapper = new dao_1.RecordWrapper(termCustomFields_1.TermCustomFieldsRecordType);
        var fields = [
            { id: termCustomFields_1.TermCustomFields.DailyInterest, value: mapping.dailyinterest },
            { id: termCustomFields_1.TermCustomFields.Fine, value: mapping.fine },
            { id: termCustomFields_1.TermCustomFields.Term, value: mapping.term }
        ];
        var existingMapping = (0, exports.queryTermCustomFieldsByTerm)(mapping.term);
        if (existingMapping === null || existingMapping === void 0 ? void 0 : existingMapping.id) {
            recordWrapper.submitFields(existingMapping.id, fields);
        }
        else {
            recordWrapper.create(fields, false);
        }
        return recordWrapper.id;
    };
    exports.saveTermCustomFields = saveTermCustomFields;
    var queryTermCustomFieldsByTerm = function (termId) {
        if (!termId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(termCustomFields_1.TermCustomFieldsRecordType);
        var mapping = null;
        var sqlQuery = "\n        SELECT\n            ".concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Id, " AS id,\n            ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.DailyInterest, " as dailyinterest,\n            ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Fine, " as fine,\n            ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Term, " as term,\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Installment, " as installment\n        FROM\n            ").concat(term_1.TermTable, " (NOLOCK)\n        LEFT JOIN\n            ").concat(termCustomFields_1.TermCustomFieldsTable, " (NOLOCK) ON ").concat(termCustomFields_1.TermCustomFieldsTable, ".").concat(termCustomFields_1.TermCustomFields.Term, " = ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, "\n        WHERE\n            ").concat(term_1.TermTable, ".").concat(term_1.TermFields.Id, " = ").concat(termId, "\n    ");
        var queryResults = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResults && queryResults.length > 0) {
            mapping = {
                id: queryResults[0].id,
                dailyinterest: queryResults[0].dailyinterest ? Number(queryResults[0].dailyinterest) * 100 : null,
                fine: queryResults[0].fine ? Number(queryResults[0].fine) * 100 : null,
                term: queryResults[0].term,
                installment: queryResults[0].installment == "T"
            };
        }
        return mapping;
    };
    exports.queryTermCustomFieldsByTerm = queryTermCustomFieldsByTerm;
    var deleteTermCustomFields = function (termId) {
        var recordWrapper = new dao_1.RecordWrapper(termCustomFields_1.TermCustomFieldsRecordType);
        var existingMapping = (0, exports.queryTermCustomFieldsByTerm)(termId);
        if (existingMapping) {
            recordWrapper.delete(existingMapping.id);
        }
    };
    exports.deleteTermCustomFields = deleteTermCustomFields;
});
