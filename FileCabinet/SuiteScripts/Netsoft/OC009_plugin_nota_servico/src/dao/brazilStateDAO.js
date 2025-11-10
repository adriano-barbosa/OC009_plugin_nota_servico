/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/brazilState"], function (require, exports, query, dao_1, brazilState_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryStateName = exports.queryStates = void 0;
    function queryStates() {
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(brazilState_1.BrazilStateFields.Id, ",\n            ").concat(brazilState_1.BrazilStateFields.Name, ",\n            ").concat(brazilState_1.BrazilStateFields.Acronym, "\n\n        FROM ").concat(brazilState_1.BrazilStateTable, "\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult.map(function (result) {
                return {
                    id: result[brazilState_1.BrazilStateFields.Id],
                    name: result[brazilState_1.BrazilStateFields.Name],
                    acronym: result[brazilState_1.BrazilStateFields.Acronym]
                };
            });
        }
        return null;
    }
    exports.queryStates = queryStates;
    var queryStateName = function (stateId) {
        if (stateId == null)
            return null;
        var name = null;
        var queryWrapper = new dao_1.QueryWrapper(brazilState_1.BrazilStateRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: brazilState_1.BrazilStateFields.Name
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: "id",
            operator: query.Operator.EQUAL,
            values: [stateId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            name = result[0][brazilState_1.BrazilStateFields.Name];
        }
        return name;
    };
    exports.queryStateName = queryStateName;
});
