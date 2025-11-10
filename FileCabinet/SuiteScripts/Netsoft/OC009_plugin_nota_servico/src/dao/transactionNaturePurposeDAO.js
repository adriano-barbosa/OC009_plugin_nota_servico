/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/transactionNaturePurpose", "./dao"], function (require, exports, transactionNaturePurpose_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPurposeIdByExternalId = void 0;
    var queryPurposeIdByExternalId = function (externalId) {
        var purposeId = null;
        var sql = "\n        SELECT\n            ".concat(transactionNaturePurpose_1.TransactionNaturePurposeFields.Id, "\n        FROM\n            ").concat(transactionNaturePurpose_1.TransactionNaturePurposeRecordType, "\n        WHERE\n            ").concat(transactionNaturePurpose_1.TransactionNaturePurposeFields.ExternalId, " = '").concat(externalId, "'\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (results && results.length > 0) {
            purposeId = String(results[0][transactionNaturePurpose_1.TransactionNaturePurposeFields.Id]);
        }
        return purposeId;
    };
    exports.queryPurposeIdByExternalId = queryPurposeIdByExternalId;
});
