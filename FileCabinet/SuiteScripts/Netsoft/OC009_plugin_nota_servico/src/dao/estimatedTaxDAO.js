/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/estimatedTax"], function (require, exports, query, dao_1, estimatedTax_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryEstimatedTaxByItemCodeAndItemRecord = void 0;
    var queryEstimatedTaxByItemCodeAndItemRecord = function (itemCode, effectiveFrom, effectiveUntil, itemRecord) {
        if (!itemCode)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(estimatedTax_1.EstimatedTaxRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: estimatedTax_1.EstimatedTaxFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: estimatedTax_1.EstimatedTaxFields.ItemCode,
            operator: query.Operator.EQUAL,
            values: [itemCode]
        });
        if (itemRecord) {
            condition = queryWrapper.query.and(queryWrapper.query.createCondition({
                fieldId: estimatedTax_1.EstimatedTaxFields.ItemCode,
                operator: query.Operator.EQUAL,
                values: [itemCode]
            }), queryWrapper.query.createCondition({
                fieldId: estimatedTax_1.EstimatedTaxFields.Item,
                operator: query.Operator.EQUAL,
                values: [itemRecord]
            }), queryWrapper.query.createCondition({
                fieldId: estimatedTax_1.EstimatedTaxFields.EffetiveUntil,
                operator: query.Operator.ON_OR_AFTER,
                values: [effectiveFrom]
            }), queryWrapper.query.createCondition({
                fieldId: estimatedTax_1.EstimatedTaxFields.EffectiveFrom,
                operator: query.Operator.ON_OR_BEFORE,
                values: [effectiveUntil]
            }));
        }
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][estimatedTax_1.EstimatedTaxFields.Id]
            };
        }
        return null;
    };
    exports.queryEstimatedTaxByItemCodeAndItemRecord = queryEstimatedTaxByItemCodeAndItemRecord;
});
