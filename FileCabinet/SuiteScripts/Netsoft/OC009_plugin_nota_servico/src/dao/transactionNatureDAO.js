/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/transactionNature", "../types/transactionNaturePurpose"], function (require, exports, query, dao_1, transactionNature_1, transactionNaturePurpose_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTransactionNaturePurpose = exports.queryAllTransactionNatures = exports.queryTransactionNatureByExternalId = exports.queryTransactionNaturesByEDocumentCategory = void 0;
    var queryTransactionNaturesByEDocumentCategory = function (eDocumentCategoryId) {
        var queryWrapper = new dao_1.QueryWrapper(transactionNature_1.TransactionNatureRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.EDocumentCategory
            })
        ];
        var eDocumentCategoryJoin = queryWrapper.query.autoJoin({ fieldId: transactionNature_1.TransactionNatureFields.EDocumentCategory });
        var condition = eDocumentCategoryJoin.createCondition({
            fieldId: transactionNature_1.TransactionNatureFields.Id,
            operator: query.Operator.ANY_OF,
            values: [eDocumentCategoryId]
        });
        queryWrapper.query.sort = [
            queryWrapper.query.createSort({
                column: columns[0]
            })
        ];
        return queryWrapper.run(condition, columns).map(function (tranNature) {
            return {
                id: tranNature[transactionNature_1.TransactionNatureFields.Id],
                name: tranNature[transactionNature_1.TransactionNatureFields.Name],
                eDocumentCategories: tranNature[transactionNature_1.TransactionNatureFields.EDocumentCategory].toString().split(", ")
            };
        });
    };
    exports.queryTransactionNaturesByEDocumentCategory = queryTransactionNaturesByEDocumentCategory;
    var queryTransactionNatureByExternalId = function (externalId) {
        var queryWrapper = new dao_1.QueryWrapper(transactionNature_1.TransactionNatureRecordType);
        var result = null;
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.Inactive
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.EDocumentCategory
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop
            }),
            queryWrapper.query.createColumn({
                fieldId: transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: transactionNature_1.TransactionNatureFields.ExternalId,
            operator: query.Operator.IS,
            values: [externalId]
        });
        var queryResults = queryWrapper.run(condition, columns);
        if (queryResults && queryResults.length > 0) {
            result = {
                id: queryResults[0][transactionNature_1.TransactionNatureFields.Id],
                name: queryResults[0][transactionNature_1.TransactionNatureFields.Name],
                eDocumentCategories: queryResults[0][transactionNature_1.TransactionNatureFields.EDocumentCategory].toString().split(", "),
                intrastateCfop: queryResults[0][transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop],
                interstateCfop: queryResults[0][transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop],
                internationalCfop: queryResults[0][transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop],
                isActive: !queryResults[0][transactionNature_1.TransactionNatureFields.Inactive]
            };
        }
        return result;
    };
    exports.queryTransactionNatureByExternalId = queryTransactionNatureByExternalId;
    var queryAllTransactionNatures = function (selectedTransactionNature) {
        var queryWrapper = new dao_1.QueryWrapper();
        var result = [];
        var sql = "\n        SELECT\n            ".concat(transactionNature_1.TransactionNatureFields.Id, ",\n            ").concat(transactionNature_1.TransactionNatureFields.Name, ",\n            ").concat(transactionNature_1.TransactionNatureFields.ExternalId, ",\n            ").concat(transactionNature_1.TransactionNatureFields.DefaultAdditionalInformationPreset, ",\n            ").concat(transactionNature_1.TransactionNatureFields.EDocumentCategory, ",\n            ").concat(transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop, ",\n            ").concat(transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop, ",\n            ").concat(transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop, "\n        FROM \n            ").concat(transactionNature_1.TransactionNatureRecordType, "\n        WHERE\n            ").concat(transactionNature_1.TransactionNatureFields.Inactive, " = 'F' ").concat(selectedTransactionNature ? " OR ".concat(transactionNature_1.TransactionNatureFields.Id, " = ").concat(selectedTransactionNature) : "", "\n    ");
        var queryResults = queryWrapper.runSuiteQL(sql);
        if (queryResults && queryResults.length > 0) {
            result = queryResults.map(function (tranNature) {
                return {
                    id: tranNature[transactionNature_1.TransactionNatureFields.Id],
                    name: tranNature[transactionNature_1.TransactionNatureFields.Name],
                    eDocumentCategories: tranNature[transactionNature_1.TransactionNatureFields.EDocumentCategory].toString().split(", "),
                    additionalInformationPreset: tranNature[transactionNature_1.TransactionNatureFields.DefaultAdditionalInformationPreset],
                    intrastateCfop: tranNature[transactionNature_1.TransactionNatureFields.OutgoingIntrastateCfop],
                    interstateCfop: tranNature[transactionNature_1.TransactionNatureFields.OutgoingInterstateCfop],
                    internationalCfop: tranNature[transactionNature_1.TransactionNatureFields.OutgoingInternationalCfop]
                };
            });
        }
        return result;
    };
    exports.queryAllTransactionNatures = queryAllTransactionNatures;
    var queryTransactionNaturePurpose = function (transactionNatureId) {
        var purpose = [];
        var sql = "\n        SELECT\n            ".concat(transactionNaturePurpose_1.TransactionNaturePurposeRecordType, ".").concat(transactionNaturePurpose_1.TransactionNaturePurposeFields.ExternalId, "\n        FROM\n            ").concat(transactionNature_1.TransactionNatureTable, "\n        JOIN \n            ").concat(transactionNature_1.PurposeMapType, " ON ").concat(transactionNature_1.PurposeMapType, ".").concat(transactionNature_1.PurposeMapFields.TransactionNatureId, " = ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, "\n        JOIN \n            ").concat(transactionNaturePurpose_1.TransactionNaturePurposeRecordType, " ON ").concat(transactionNaturePurpose_1.TransactionNaturePurposeRecordType, ".").concat(transactionNaturePurpose_1.TransactionNaturePurposeFields.Id, " =  ").concat(transactionNature_1.PurposeMapType, ".").concat(transactionNature_1.PurposeMapFields.PurposeId, "\n        WHERE\n            ").concat(transactionNature_1.TransactionNatureTable, ".").concat(transactionNature_1.TransactionNatureFields.Id, " = ").concat(transactionNatureId, "\n    ");
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        results.forEach(function (result) {
            purpose.push(result[transactionNaturePurpose_1.TransactionNaturePurposeFields.ExternalId]);
        });
        return purpose;
    };
    exports.queryTransactionNaturePurpose = queryTransactionNaturePurpose;
});
