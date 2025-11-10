/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "./dao", "N/query", "N/query", "../enum/transactionCustomTypesEnum", "../types/customTransaction", "../types/transaction"], function (require, exports, record, dao_1, query, query_1, transactionCustomTypesEnum_1, customTransaction_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCustomTransactionStyleFromTransactionId = exports.queryCustomTransactionName = exports.queryCustomTransactionInternalId = exports.queryCustomFieldInternalId = exports.changeBodyFieldInCustomTransaction = exports.addColumnFieldToCustomTransaction = void 0;
    //TODO: add to a customFieldDAO file
    var addColumnFieldToCustomTransaction = function (transactionId, fieldId) {
        var fieldInternalId = (0, exports.queryCustomFieldInternalId)(fieldId);
        var objRecord = record.load({
            type: customTransaction_1.TransactionColumnCustomFieldRecordType,
            id: fieldInternalId,
            isDynamic: false
        });
        if (objRecord) {
            var transactionList = objRecord.getValue({
                fieldId: customTransaction_1.TransactionColumnCustomFieldFields.ColumnCustomTransactions
            });
            var transactionInternalId = (0, exports.queryCustomTransactionInternalId)(transactionId);
            if (transactionInternalId) {
                if (transactionList.indexOf(transactionInternalId.toString()) === -1) {
                    transactionList.push(transactionInternalId);
                    objRecord.setValue({
                        fieldId: customTransaction_1.TransactionColumnCustomFieldFields.ColumnCustomTransactions,
                        value: transactionList
                    });
                    objRecord.save();
                }
            }
        }
    };
    exports.addColumnFieldToCustomTransaction = addColumnFieldToCustomTransaction;
    var changeBodyFieldInCustomTransaction = function (transactionTypeId, fieldId, isAddField) {
        var fieldInternalId = (0, exports.queryCustomFieldInternalId)(fieldId);
        var recordWrapper = new dao_1.RecordWrapper(customTransaction_1.TransactionBodyCustomFieldRecordType);
        recordWrapper.load(fieldInternalId, false);
        var customFieldRecord = recordWrapper.getRecordObj();
        if (!customFieldRecord)
            return;
        var transactionList = customFieldRecord.getValue({
            fieldId: transaction_1.TransactionBodyCustomFieldFields.BodyCustomTransactions
        });
        if (!transactionTypeId)
            return;
        var transactionIndex = transactionList.indexOf(transactionTypeId.toString());
        if (isAddField && transactionIndex === -1) {
            transactionList.push(transactionTypeId.toString());
        }
        else if (!isAddField && transactionIndex >= 0) {
            transactionList.splice(transactionIndex, 1);
        }
        customFieldRecord.setValue({
            fieldId: transaction_1.TransactionBodyCustomFieldFields.BodyCustomTransactions,
            value: transactionList
        });
        customFieldRecord.save();
    };
    exports.changeBodyFieldInCustomTransaction = changeBodyFieldInCustomTransaction;
    var queryCustomFieldInternalId = function (fieldId) {
        if (!fieldId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.CUSTOM_FIELD);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: customTransaction_1.CustomFieldFields.InternalId
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: customTransaction_1.CustomFieldFields.ScriptId,
            operator: query.Operator.IS,
            values: [fieldId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return result[0][customTransaction_1.CustomFieldFields.InternalId];
        }
    };
    exports.queryCustomFieldInternalId = queryCustomFieldInternalId;
    var queryCustomTransactionInternalId = function (transactionScriptId) {
        if (!transactionScriptId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.CUSTOM_TRANSACTION_TYPE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: customTransaction_1.CustomTransactionFields.Id
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: customTransaction_1.CustomTransactionFields.ScriptId,
            operator: query.Operator.IS,
            values: [transactionScriptId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return result[0][customTransaction_1.CustomTransactionFields.Id];
        }
        return null;
    };
    exports.queryCustomTransactionInternalId = queryCustomTransactionInternalId;
    var queryCustomTransactionName = function (transactionScriptId) {
        if (!transactionScriptId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(query.Type.CUSTOM_TRANSACTION_TYPE);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: customTransaction_1.CustomTransactionFields.Name
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: customTransaction_1.CustomTransactionFields.ScriptId,
            operator: query.Operator.IS,
            values: [transactionScriptId]
        });
        var result = queryWrapper.run(condition, columns);
        if (result && result.length > 0) {
            return result[0][customTransaction_1.CustomTransactionFields.Name];
        }
        return null;
    };
    exports.queryCustomTransactionName = queryCustomTransactionName;
    var queryCustomTransactionStyleFromTransactionId = function (transactionId) {
        if (transactionId == null)
            return null;
        var sql = "SELECT\n             ".concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.ScriptId, "\n        FROM\n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, "\n        WHERE\n            ").concat(query_1.Type.CUSTOM_TRANSACTION_TYPE, ".").concat(customTransaction_1.CustomTransactionFields.Id, " = '").concat(transactionId, "'");
        var result = new dao_1.QueryWrapper().runSuiteQL(sql);
        var transactionStyle = null;
        if (result && result.length > 0) {
            var transactionScriptId = result[0][customTransaction_1.CustomTransactionFields.ScriptId];
            if (transactionScriptId.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE) > -1) {
                transactionStyle = transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE;
            }
            else if (transactionScriptId.indexOf(transactionCustomTypesEnum_1.TransactionCustomTypesEnum.SALE) > -1) {
                transactionStyle = transactionCustomTypesEnum_1.TransactionCustomTypesEnum.SALE;
            }
        }
        return transactionStyle;
    };
    exports.queryCustomTransactionStyleFromTransactionId = queryCustomTransactionStyleFromTransactionId;
});
