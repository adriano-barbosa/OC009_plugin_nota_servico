/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/query", "./dao", "../types/paymentMethod"], function (require, exports, query_1, dao_1, paymentMethod_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updatePaymentMethodName = exports.queryPaymentMethodsExternalIdMap = exports.queryPaymentMethodsIdMap = exports.queryPaymentMethodByExternalId = exports.queryPaymentMethodById = exports.queryExistingPaymentMethods = exports.createPaymentMethodRecord = void 0;
    function createPaymentMethodRecord(paymentMethod) {
        var recordWrapperObj = new dao_1.RecordWrapper(paymentMethod_1.PaymentMethodRecordType);
        var fieldValues = [
            {
                id: paymentMethod_1.PaymentMethodFields.ExternalId,
                value: paymentMethod.externalId
            },
            {
                id: paymentMethod_1.PaymentMethodFields.Name,
                value: paymentMethod.name
            }
        ];
        recordWrapperObj.create(fieldValues, true);
        return recordWrapperObj;
    }
    exports.createPaymentMethodRecord = createPaymentMethodRecord;
    var queryExistingPaymentMethods = function () {
        var queryWrapper = new dao_1.QueryWrapper(paymentMethod_1.PaymentMethodRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Id
            })
        ];
        var queryResult = queryWrapper.run(null, columns);
        if (queryResult.length > 0) {
            var result = [];
            for (var _i = 0, queryResult_1 = queryResult; _i < queryResult_1.length; _i++) {
                var paymentMethod = queryResult_1[_i];
                result.push({
                    id: paymentMethod[paymentMethod_1.PaymentMethodFields.Id],
                    name: paymentMethod[paymentMethod_1.PaymentMethodFields.Name],
                    externalId: paymentMethod[paymentMethod_1.PaymentMethodFields.ExternalId]
                });
            }
            return result;
        }
        return null;
    };
    exports.queryExistingPaymentMethods = queryExistingPaymentMethods;
    var queryPaymentMethodById = function (id) {
        var queryWrapper = new dao_1.QueryWrapper(paymentMethod_1.PaymentMethodRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: paymentMethod_1.PaymentMethodFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][paymentMethod_1.PaymentMethodFields.Id],
                name: queryResult[0][paymentMethod_1.PaymentMethodFields.Name],
                externalId: queryResult[0][paymentMethod_1.PaymentMethodFields.ExternalId]
            };
        }
        return null;
    };
    exports.queryPaymentMethodById = queryPaymentMethodById;
    var queryPaymentMethodByExternalId = function (externalId) {
        var queryWrapper = new dao_1.QueryWrapper(paymentMethod_1.PaymentMethodRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: paymentMethod_1.PaymentMethodFields.ExternalId,
            operator: query_1.Operator.ANY_OF,
            values: [externalId]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][paymentMethod_1.PaymentMethodFields.Id],
                name: queryResult[0][paymentMethod_1.PaymentMethodFields.Name],
                externalId: queryResult[0][paymentMethod_1.PaymentMethodFields.ExternalId]
            };
        }
        return null;
    };
    exports.queryPaymentMethodByExternalId = queryPaymentMethodByExternalId;
    var queryPaymentMethodsIdMap = function () {
        var queryWrapper = new dao_1.QueryWrapper(paymentMethod_1.PaymentMethodRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Id
            })
        ];
        var queryResult = queryWrapper.run(null, columns);
        var paymentMethodsIdMap = {};
        queryResult.forEach(function (result) {
            paymentMethodsIdMap["".concat(result[paymentMethod_1.PaymentMethodFields.ExternalId])] = result[paymentMethod_1.PaymentMethodFields.Id];
        });
        return paymentMethodsIdMap;
    };
    exports.queryPaymentMethodsIdMap = queryPaymentMethodsIdMap;
    var queryPaymentMethodsExternalIdMap = function () {
        var queryWrapper = new dao_1.QueryWrapper(paymentMethod_1.PaymentMethodRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: paymentMethod_1.PaymentMethodFields.Id
            })
        ];
        var queryResult = queryWrapper.run(null, columns);
        var paymentMethodsExternalIdMap = {};
        queryResult.forEach(function (result) {
            paymentMethodsExternalIdMap["".concat(result[paymentMethod_1.PaymentMethodFields.Id])] = result[paymentMethod_1.PaymentMethodFields.ExternalId];
        });
        return paymentMethodsExternalIdMap;
    };
    exports.queryPaymentMethodsExternalIdMap = queryPaymentMethodsExternalIdMap;
    function updatePaymentMethodName(paymentMethodId, paymentMethodName) {
        var recordWrapperObj = new dao_1.RecordWrapper(paymentMethod_1.PaymentMethodRecordType);
        recordWrapperObj.submitFields(paymentMethodId, [{ id: paymentMethod_1.PaymentMethodFields.Name, value: paymentMethodName }]);
    }
    exports.updatePaymentMethodName = updatePaymentMethodName;
});
