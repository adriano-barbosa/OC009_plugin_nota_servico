/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/query", "./dao", "../types/bank", "../types/bankingInformation", "../types/transaction"], function (require, exports, tslib_1, query_1, dao_1, bank_1, bankingInformation_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryBankSlipGenerationIsDisabledByTransactionId = exports.queryBanksExternalIdMap = exports.queryDeliveryFileFolderByBankingInformationId = exports.queryBankById = void 0;
    var queryBankById = function (id) {
        if (!id)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(bank_1.BankRecordType);
        var columns = [
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.Id
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.ExternalId
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.Name
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.CompeCode
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.IspbCode
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.DisableBankSlipGeneration
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.BankSlipsFolderId
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.DeliveryFileFolderId
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.BankSlipPlugin
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.BankSlipTemplateId
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.LogoId
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.DeliveryFileLayoutCnab400
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.ReturnFileLayoutCnab400
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.DeliveryFileLayoutCnab240
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.ReturnFileLayoutCnab240
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.DeliveryFileLayoutCnab750
            }),
            queryWrapper.query.createColumn({
                fieldId: bank_1.BankFields.ReturnFileLayoutCnab750
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: bank_1.BankFields.Id,
            operator: query_1.Operator.EQUAL,
            values: [id]
        });
        var queryResult = queryWrapper.run(condition, columns);
        if (queryResult.length > 0) {
            return {
                id: queryResult[0][bank_1.BankFields.Id],
                externalId: queryResult[0][bank_1.BankFields.ExternalId],
                name: queryResult[0][bank_1.BankFields.Name],
                compeCode: queryResult[0][bank_1.BankFields.CompeCode],
                ispbCode: queryResult[0][bank_1.BankFields.IspbCode],
                bankSlipGenerationDisabled: queryResult[0][bank_1.BankFields.DisableBankSlipGeneration],
                bankSlipsFolderId: queryResult[0][bank_1.BankFields.BankSlipsFolderId],
                bankSlipPluginId: queryResult[0][bank_1.BankFields.BankSlipPlugin],
                bankSlipTemplateId: queryResult[0][bank_1.BankFields.BankSlipTemplateId],
                deliveryFileFolderId: queryResult[0][bank_1.BankFields.DeliveryFileFolderId],
                logo: queryResult[0][bank_1.BankFields.LogoId],
                cnabLayouts: {
                    deliveryFileForCnab400: queryResult[0][bank_1.BankFields.DeliveryFileLayoutCnab400],
                    returnFileForCnab400: queryResult[0][bank_1.BankFields.ReturnFileLayoutCnab400],
                    deliveryFileForCnab240: queryResult[0][bank_1.BankFields.DeliveryFileLayoutCnab240],
                    returnFileForCnab240: queryResult[0][bank_1.BankFields.ReturnFileLayoutCnab240],
                    deliveryFileForCnab750: queryResult[0][bank_1.BankFields.DeliveryFileLayoutCnab750],
                    returnFileForCnab750: queryResult[0][bank_1.BankFields.ReturnFileLayoutCnab750]
                }
            };
        }
        return null;
    };
    exports.queryBankById = queryBankById;
    var queryDeliveryFileFolderByBankingInformationId = function (bankingInformationId) {
        if (!bankingInformationId) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DeliveryFileFolderId, "\n        FROM \n            ").concat(bankingInformation_1.BankingInformationTable, " \n        JOIN \n            ").concat(bank_1.BankRecordType, " ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, "\n        WHERE \n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankingInformationId, "\n    "));
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][bank_1.BankFields.DeliveryFileFolderId];
        }
        return null;
    };
    exports.queryDeliveryFileFolderByBankingInformationId = queryDeliveryFileFolderByBankingInformationId;
    var queryBanksExternalIdMap = function () {
        var queryWrapper = new dao_1.QueryWrapper(bank_1.BankRecordType);
        var sqlQuery = "\n        SELECT \n            ".concat(bank_1.BankFields.Id, ",\n            ").concat(bank_1.BankFields.ExternalId, "\n        FROM\n            ").concat(bank_1.BankRecordType, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        return queryResult.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.externalid] = current.id, _a));
        }, {});
    };
    exports.queryBanksExternalIdMap = queryBanksExternalIdMap;
    var queryBankSlipGenerationIsDisabledByTransactionId = function (transactionId) {
        if (!transactionId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResults = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.DisableBankSlipGeneration, " AS bankslipgenerationdisabled\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK)\n        INNER JOIN \n            ").concat(bankingInformation_1.BankingInformationTable, " (NOLOCK) ON \n            (").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.BankingInformation, " OR\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation, ")\n        INNER JOIN\n            ").concat(bank_1.BankRecordType, " (NOLOCK) ON\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Bank, " = ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, "\n        WHERE \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Id, " = ").concat(transactionId, "\n    "));
        if (queryResults && queryResults.length > 0) {
            return queryResults[0]["bankslipgenerationdisabled"] === "T";
        }
        return false;
    };
    exports.queryBankSlipGenerationIsDisabledByTransactionId = queryBankSlipGenerationIsDisabledByTransactionId;
});
