/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/bankSecurityType"], function (require, exports, query_1, dao_1, bankSecurityType_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryBankSecurityTypeById = void 0;
    var queryBankSecurityTypeById = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(bankSecurityType_1.BankSecurityTypeRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Code
            }),
            queryWrapper.query.createColumn({
                fieldId: bankSecurityType_1.BankSecurityTypeFields.Abbreviation
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: bankSecurityType_1.BankSecurityTypeFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Id],
                name: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Name],
                code: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Code],
                abbreviation: queryResult[0][bankSecurityType_1.BankSecurityTypeFields.Abbreviation]
            };
        }
        return null;
    };
    exports.queryBankSecurityTypeById = queryBankSecurityTypeById;
});
