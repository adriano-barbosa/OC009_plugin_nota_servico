/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/transaction", "../types/eDocumentCategory"], function (require, exports, query, dao_1, transaction_1, eDocumentCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryEDocumentCategoryExternalIdById = exports.queryCashSaleEDocumentCategories = exports.queryEDocumentCategoryByTransaction = exports.queryEDocumentCategoryByExternalId = exports.getNonBTAAndBRLProvidedEDocumentCategories = void 0;
    var getNonBTAAndBRLProvidedEDocumentCategories = function (addTaxExpenseUtility, addBillOfLading) {
        var _a;
        if (addTaxExpenseUtility === void 0) { addTaxExpenseUtility = false; }
        if (addBillOfLading === void 0) { addBillOfLading = false; }
        var queryWrapper = new dao_1.QueryWrapper(eDocumentCategory_1.EDocumentCategoryRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Id,
                alias: "id"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Name,
                alias: "name"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                alias: "externalId"
            })
        ];
        var conditionsArray = [];
        conditionsArray.push(queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.IS_NOT,
            values: "EFD-Reinf"
        }));
        conditionsArray.push(queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.IS_NOT,
            values: "GNRE"
        }));
        conditionsArray.push(queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.IS_NOT,
            values: "Receiver Acknowledgment"
        }));
        conditionsArray.push(queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.IS_NOT,
            values: eDocumentCategory_1.EDocumentCategoryExternalId.SatCashReceipt
        }));
        if (!addTaxExpenseUtility) {
            conditionsArray.push(queryWrapper.query.createCondition({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                operator: query.Operator.IS_NOT,
                values: eDocumentCategory_1.EDocumentCategoryExternalId.TaxExpenseUtility
            }));
        }
        if (!addBillOfLading) {
            conditionsArray.push(queryWrapper.query.createCondition({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                operator: query.Operator.IS_NOT,
                values: eDocumentCategory_1.EDocumentCategoryExternalId.BillOfLading
            }));
        }
        var condition = (_a = queryWrapper.query).and.apply(_a, conditionsArray);
        return queryWrapper.run(condition, columns);
    };
    exports.getNonBTAAndBRLProvidedEDocumentCategories = getNonBTAAndBRLProvidedEDocumentCategories;
    var queryEDocumentCategoryByExternalId = function (externalId) {
        var queryWrapper = new dao_1.QueryWrapper(eDocumentCategory_1.EDocumentCategoryRecordType);
        var result = null;
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Id,
                alias: "id"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Name,
                alias: "name"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                alias: "externalId"
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.IS,
            values: externalId
        });
        var queryResults = queryWrapper.run(condition, columns);
        if (queryResults && queryResults.length > 0) {
            result = queryResults[0];
        }
        return result;
    };
    exports.queryEDocumentCategoryByExternalId = queryEDocumentCategoryByExternalId;
    var queryEDocumentCategoryByTransaction = function (transactionId) {
        if (!transactionId)
            return null;
        var sql = "SELECT ".concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, ",\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Name, ",\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.ExternalId, "\n                 FROM ").concat(eDocumentCategory_1.EDocumentCategoryTable, " (NOLOCK)\n                 INNER JOIN ").concat(transaction_1.TransactionTable, " (NOLOCK) ON (\n                        ").concat(eDocumentCategory_1.EDocumentCategoryTable, ".").concat(eDocumentCategory_1.EDocumentCategoryFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentCategory, "\n                 )\n                 WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var queryResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][eDocumentCategory_1.EDocumentCategoryFields.Id],
                name: queryResult[0][eDocumentCategory_1.EDocumentCategoryFields.Name],
                externalId: queryResult[0][eDocumentCategory_1.EDocumentCategoryFields.ExternalId]
            };
        }
        return null;
    };
    exports.queryEDocumentCategoryByTransaction = queryEDocumentCategoryByTransaction;
    var queryCashSaleEDocumentCategories = function () {
        var queryWrapper = new dao_1.QueryWrapper(eDocumentCategory_1.EDocumentCategoryRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Id,
                alias: "id"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.Name,
                alias: "name"
            }),
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                alias: "externalId"
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
            operator: query.Operator.ANY_OF,
            values: [eDocumentCategory_1.EDocumentCategoryExternalId.SatCashReceipt, eDocumentCategory_1.EDocumentCategoryExternalId.Goods]
        });
        return queryWrapper.run(condition, columns);
    };
    exports.queryCashSaleEDocumentCategories = queryCashSaleEDocumentCategories;
    var queryEDocumentCategoryExternalIdById = function (id) {
        var queryWrapper = new dao_1.QueryWrapper(eDocumentCategory_1.EDocumentCategoryRecordType);
        var result = null;
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: eDocumentCategory_1.EDocumentCategoryFields.ExternalId,
                alias: "externalId"
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: eDocumentCategory_1.EDocumentCategoryFields.Id,
            operator: query.Operator.ANY_OF,
            values: [id]
        });
        var queryResults = queryWrapper.run(condition, columns);
        if (queryResults && queryResults.length > 0) {
            result = queryResults[0]["externalId"];
        }
        return result;
    };
    exports.queryEDocumentCategoryExternalIdById = queryEDocumentCategoryExternalIdById;
});
