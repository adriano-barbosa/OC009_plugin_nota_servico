/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/cfop"], function (require, exports, query_1, dao_1, cfop_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCfopCodeByCfopId = exports.queryCfopByCode = exports.queryAllCfops = void 0;
    var queryAllCfops = function () {
        var queryWrapper = new dao_1.QueryWrapper(cfop_1.CFOPRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Name,
                alias: "name"
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Code,
                alias: "code"
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Description,
                alias: "description"
            })
        ];
        return queryWrapper.run(null, columns);
    };
    exports.queryAllCfops = queryAllCfops;
    var queryCfopByCode = function (cfopCode) {
        var result = null;
        var queryWrapper = new dao_1.QueryWrapper(cfop_1.CFOPRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Name,
                alias: "name"
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Code,
                alias: "code"
            }),
            queryWrapper.query.createColumn({
                fieldId: cfop_1.CFOPFields.Description,
                alias: "description"
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: cfop_1.CFOPFields.Code,
            operator: query_1.Operator.IS,
            values: cfopCode
        });
        var queryResults = queryWrapper.run(condition, columns);
        if (queryResults && queryResults.length > 0) {
            result = queryResults[0];
        }
        return result;
    };
    exports.queryCfopByCode = queryCfopByCode;
    var queryCfopCodeByCfopId = function (cfopId) {
        var cfopCode = null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(cfop_1.CFOPFields.Code, "\n        FROM\n            ").concat(cfop_1.CFOPRecordType, "\n        WHERE\n            ").concat(cfop_1.CFOPFields.Id, " = ").concat(cfopId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            cfopCode = queryResults[0][cfop_1.CFOPFields.Code];
        }
        return cfopCode;
    };
    exports.queryCfopCodeByCfopId = queryCfopCodeByCfopId;
});
