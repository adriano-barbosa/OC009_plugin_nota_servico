/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/taxMapping", "./dao", "N/query"], function (require, exports, taxMapping_1, dao_1, query) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTaxMappingByTaxCode = exports.queryTaxMapping = exports.queryAllTaxMapping = void 0;
    var queryAllTaxMapping = function () {
        var queryWrapper = new dao_1.QueryWrapper(taxMapping_1.TaxAliasTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: taxMapping_1.TaxAliasFields.TaxAlias
            }),
            queryWrapper.query.createColumn({
                fieldId: taxMapping_1.TaxAliasFields.TaxCode
            })
        ];
        return (0, exports.queryTaxMapping)(queryWrapper, null, columns).map(function (field) {
            return {
                taxAlias: field[taxMapping_1.TaxAliasFields.TaxAlias],
                taxCode: field[taxMapping_1.TaxAliasFields.TaxCode]
            };
        });
    };
    exports.queryAllTaxMapping = queryAllTaxMapping;
    var queryTaxMapping = function (queryWrapper, conditions, columns) {
        return queryWrapper.run(conditions, columns);
    };
    exports.queryTaxMapping = queryTaxMapping;
    var queryTaxMappingByTaxCode = function (taxCode, recordId) {
        var queryWrapper = new dao_1.QueryWrapper(taxMapping_1.TaxAliasTable);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: taxMapping_1.TaxAliasFields.TaxAlias
            }),
            queryWrapper.query.createColumn({
                fieldId: taxMapping_1.TaxAliasFields.TaxCode
            }),
            queryWrapper.query.createColumn({
                fieldId: taxMapping_1.TaxAliasFields.Id
            })
        ];
        var firstCondition = queryWrapper.query.createCondition({
            fieldId: taxMapping_1.TaxAliasFields.TaxCode,
            operator: query.Operator.EQUAL,
            values: taxCode
        });
        var condition = firstCondition;
        if (recordId) {
            var secondCondition = queryWrapper.query.createCondition({
                fieldId: taxMapping_1.TaxAliasFields.Id,
                operator: query.Operator.EQUAL_NOT,
                values: [recordId]
            });
            condition = queryWrapper.query.and(firstCondition, secondCondition);
        }
        return (0, exports.queryTaxMapping)(queryWrapper, condition, columns).map(function (field) {
            return {
                taxAlias: field[taxMapping_1.TaxAliasFields.TaxAlias],
                taxCode: field[taxMapping_1.TaxAliasFields.TaxCode],
                id: field[taxMapping_1.TaxAliasFields.Id]
            };
        });
    };
    exports.queryTaxMappingByTaxCode = queryTaxMappingByTaxCode;
});
