/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/billingInstruction"], function (require, exports, query_1, dao_1, billingInstruction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryBillingInstructionById = void 0;
    var queryBillingInstructionById = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(billingInstruction_1.BillingInstructionRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Code
            }),
            queryWrapper.query.createColumn({
                fieldId: billingInstruction_1.BillingInstructionFields.Abbreviation
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: billingInstruction_1.BillingInstructionFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][billingInstruction_1.BillingInstructionFields.Id],
                code: queryResult[0][billingInstruction_1.BillingInstructionFields.Code],
                abbreviation: queryResult[0][billingInstruction_1.BillingInstructionFields.Abbreviation]
            };
        }
        return null;
    };
    exports.queryBillingInstructionById = queryBillingInstructionById;
});
