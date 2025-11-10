/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/record", "./dao", "../entity/paymentMethodEntity", "../types/cnabTypeOfPayment"], function (require, exports, tslib_1, record, dao_1, paymentMethodEntity_1, cnabTypeOfPayment_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCnabTypeOfPaymentMap = exports.queryCnabTypeOfPaymentById = exports.updateCnabTypeOfPayment = exports.createCnabTypeOfPayment = exports.queryCnabTypeOfPaymentsExternalIdMap = exports.queryCnabTypeOfPaymentByExternalId = void 0;
    var queryCnabTypeOfPaymentByExternalId = function (externalId) {
        if (externalId == null)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n            ".concat(cnabTypeOfPayment_1.CnabTypeOfPaymentTable, ".").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id, "\n        FROM ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentTable, " (NOLOCK)\n        WHERE ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentTable, ".").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId, " = '").concat(externalId, "';\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id];
        }
        return null;
    };
    exports.queryCnabTypeOfPaymentByExternalId = queryCnabTypeOfPaymentByExternalId;
    var queryCnabTypeOfPaymentsExternalIdMap = function () {
        var queryWrapper = new dao_1.QueryWrapper(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId, "\n        FROM\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        return queryResult.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.externalid] = current.id, _a));
        }, {});
    };
    exports.queryCnabTypeOfPaymentsExternalIdMap = queryCnabTypeOfPaymentsExternalIdMap;
    var createCnabTypeOfPayment = function (cnabTypeOfPayment, banksExternalIdMap) {
        var cnabTypeOfPaymentNewRecord = record.create({
            type: cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType,
            isDynamic: true
        });
        cnabTypeOfPaymentNewRecord = setCnabTypeOfPaymentFields(cnabTypeOfPaymentNewRecord, cnabTypeOfPayment, banksExternalIdMap);
        return cnabTypeOfPaymentNewRecord.save();
    };
    exports.createCnabTypeOfPayment = createCnabTypeOfPayment;
    var updateCnabTypeOfPayment = function (id, cnabTypeOfPayment, banksExternalIdMap) {
        var cnabTypeOfPaymentNewRecord = record.load({
            type: cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType,
            id: id,
            isDynamic: true
        });
        cnabTypeOfPaymentNewRecord = setCnabTypeOfPaymentFields(cnabTypeOfPaymentNewRecord, cnabTypeOfPayment, banksExternalIdMap);
        return cnabTypeOfPaymentNewRecord.save();
    };
    exports.updateCnabTypeOfPayment = updateCnabTypeOfPayment;
    var queryCnabTypeOfPaymentById = function (id) {
        if (!id) {
            return null;
        }
        var cnabTypeOfPayment = null;
        var queryWrapper = new dao_1.QueryWrapper(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Code, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Bank, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Description, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Name, "\n        FROM\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType, " (NOLOCK)\n        WHERE\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        if (queryResult && queryResult.length > 0) {
            cnabTypeOfPayment = {
                id: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id],
                code: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Code],
                externalId: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId],
                banks: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Bank],
                description: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Description],
                name: queryResult[0][cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Name]
            };
        }
        return cnabTypeOfPayment;
    };
    exports.queryCnabTypeOfPaymentById = queryCnabTypeOfPaymentById;
    var queryCnabTypeOfPaymentMap = function () {
        var cnabTypeOfPaymentMap = {};
        var queryWrapper = new dao_1.QueryWrapper(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Code, ",\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId, "\n        FROM\n            ").concat(cnabTypeOfPayment_1.CnabTypeOfPaymentRecordType, " (NOLOCK)\n    ");
        var results = queryWrapper.runSuiteQL(sqlQuery);
        for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
            var result = results_1[_i];
            cnabTypeOfPaymentMap[result[cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Id]] = {
                code: result[cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Code],
                externalId: result[cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId]
            };
        }
        return cnabTypeOfPaymentMap;
    };
    exports.queryCnabTypeOfPaymentMap = queryCnabTypeOfPaymentMap;
    var setCnabTypeOfPaymentFields = function (cnabTypeOfPaymentRecord, cnabTypeOfPayment, banksExternalIdMap) {
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.ExternalId,
            value: cnabTypeOfPayment.externalId
        });
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Name,
            value: cnabTypeOfPayment.name
        });
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Code,
            value: cnabTypeOfPayment.code
        });
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Description,
            value: cnabTypeOfPayment.description
        });
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.PaymentMethod,
            value: getPaymentMethodId(cnabTypeOfPayment.paymentMethod)
        });
        cnabTypeOfPaymentRecord.setValue({
            fieldId: cnabTypeOfPayment_1.CnabTypeOfPaymentFields.Bank,
            value: getBankIds(cnabTypeOfPayment.banks, banksExternalIdMap)
        });
        return cnabTypeOfPaymentRecord;
    };
    var getPaymentMethodId = function (paymentMethodExternalId) {
        var paymentMethodId = null;
        if (paymentMethodExternalId) {
            var paymentMethod = (0, paymentMethodEntity_1.getPaymentMethodByExternalId)(paymentMethodExternalId);
            if (paymentMethod === null || paymentMethod === void 0 ? void 0 : paymentMethod.id) {
                paymentMethodId = paymentMethod.id;
            }
        }
        return paymentMethodId;
    };
    var getBankIds = function (banks, banksExternalIdMap) {
        var bankIds = null;
        if (banks && banks.length > 0) {
            bankIds = banks.map(function (bank) { return banksExternalIdMap[bank]; });
        }
        return bankIds;
    };
});
