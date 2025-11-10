/**
 * Copyright (c) 2024, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/bankGlSubaccount", "../types/bankingInformation", "./dao"], function (require, exports, bankGlSubaccount_1, bankingInformation_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryBankGlSubaccountByCnabDeliveryFileId = exports.queryBankGlIdsByBankingInformation = void 0;
    var queryBankGlIdsByBankingInformation = function (bankingInformationId) {
        if (!bankingInformationId)
            return [];
        var sql = "SELECT ".concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, "\n                        FROM ").concat(bankGlSubaccount_1.BankGlSubaccountTable, "\n                        WHERE ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo, " = ").concat(bankingInformationId);
        var queryResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        var bankGlIds = [];
        if (queryResult && queryResult.length > 0) {
            bankGlIds = queryResult.map(function (line) { return line[bankingInformation_1.BankingInformationFields.Id]; });
        }
        return bankGlIds;
    };
    exports.queryBankGlIdsByBankingInformation = queryBankGlIdsByBankingInformation;
    var queryBankGlSubaccountByCnabDeliveryFileId = function (cnabDeliveryFileId, subsidiary) {
        if (!cnabDeliveryFileId || !subsidiary) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var queryResult = queryWrapper.runSuiteQL("\n        SELECT\n            ".concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subaccount, " AS account,        \n            ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary, " AS subsidiary,\n            ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Name, " AS bankinfo\n        FROM\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, "\n        JOIN \n            ").concat(bankingInformation_1.BankingInformationTable, " ON ").concat(bankingInformation_1.BankingInformationTable, ".").concat(bankingInformation_1.BankingInformationFields.Id, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(bankGlSubaccount_1.CnabDeliveryFileFields.BankingInformation, "\n        LEFT JOIN\n            ").concat(bankGlSubaccount_1.BankGlSubaccountTable, " ON ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.BankingInfo, " = ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(bankGlSubaccount_1.CnabDeliveryFileFields.BankingInformation, " AND \n                                        ").concat(bankGlSubaccount_1.BankGlSubaccountTable, ".").concat(bankGlSubaccount_1.BankGlSubaccountFields.Subsidiary, " = ").concat(subsidiary, "\n        WHERE\n            ").concat(bankGlSubaccount_1.CnabDeliveryFileRecordType, ".").concat(bankGlSubaccount_1.CnabDeliveryFileFields.Id, " = ").concat(cnabDeliveryFileId, "\n    "));
        var bankGlSubaccount = null;
        if (queryResult && queryResult.length > 0) {
            bankGlSubaccount = {
                account: queryResult[0]["account"],
                bankingInformationName: queryResult[0]["bankinfo"],
                subsidiary: queryResult[0]["subsidiary"]
            };
        }
        return bankGlSubaccount;
    };
    exports.queryBankGlSubaccountByCnabDeliveryFileId = queryBankGlSubaccountByCnabDeliveryFileId;
});
