/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/bank", "../types/pixKeyType", "../types/typeOfPaymentInformation", "../types/vendorPaymentPreferences", "./dao"], function (require, exports, bank_1, pixKeyType_1, typeOfPaymentInformation_1, vendorPaymentPreferences_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryDefaultVendorPaymentPreferences = exports.queryCnabVendorPaymentPreferencesMap = exports.unsetDefaultFlagForPaymentPreferencesByVendor = exports.queryOthersDefaultPaymentPreferenceByVendor = exports.queryVendorPaymentPreferencePixKeysCountByVendor = exports.queryVendorPaymentPreferenceByVendorAndAccountNumber = void 0;
    var queryVendorPaymentPreferenceByVendorAndAccountNumber = function (vendorId, accountNumber, bank, branchNumber, excludedPaymentPreferenceId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, "\n        FROM\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, " (NOLOCK)\n        WHERE\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, " = ").concat(vendorId, " AND\n\t\t\t").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber, " = '").concat(accountNumber, "' AND\n\t\t\t").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Bank, " = ").concat(bank, " AND\n\t\t\t").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber, " = '").concat(branchNumber, "'\n    ");
        if (excludedPaymentPreferenceId) {
            suiteQlQuery += "AND ".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, " <> ").concat(excludedPaymentPreferenceId);
        }
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id];
        }
        return null;
    };
    exports.queryVendorPaymentPreferenceByVendorAndAccountNumber = queryVendorPaymentPreferenceByVendorAndAccountNumber;
    var queryVendorPaymentPreferencePixKeysCountByVendor = function (vendorId, excludedPaymentPreferenceId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\tCOUNT(*) AS total\n        FROM\n            ".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, " (NOLOCK)\n\t\tJOIN\n\t\t\t").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationList, " ON \n            ").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationList, ".").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.Id, " = ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation, "\n        WHERE\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, " = ").concat(vendorId, " AND\n            ").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationList, ".").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.ScriptId, " = '").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.Pix, "'\n    ");
        if (excludedPaymentPreferenceId) {
            suiteQlQuery += "AND ".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, " <> ").concat(excludedPaymentPreferenceId);
        }
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0]["total"];
        }
        return null;
    };
    exports.queryVendorPaymentPreferencePixKeysCountByVendor = queryVendorPaymentPreferencePixKeysCountByVendor;
    var queryOthersDefaultPaymentPreferenceByVendor = function (vendorId, excludedPaymentPreferenceId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, "\n        FROM\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, " (NOLOCK)\n        WHERE\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, " = ").concat(vendorId, " AND\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Default, " = 'T' AND\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, " <> ").concat(excludedPaymentPreferenceId, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult) {
            return queryResult.map(function (result) { return result[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id]; });
        }
        return [];
    };
    exports.queryOthersDefaultPaymentPreferenceByVendor = queryOthersDefaultPaymentPreferenceByVendor;
    var unsetDefaultFlagForPaymentPreferencesByVendor = function (othersDefaultPaymentPreference) {
        var vendorPaymentPreferencesRecordWrapper = new dao_1.RecordWrapper(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType);
        othersDefaultPaymentPreference.forEach(function (paymentPreference) {
            vendorPaymentPreferencesRecordWrapper.submitFields(paymentPreference, [
                {
                    id: vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Default,
                    value: false
                }
            ]);
        });
    };
    exports.unsetDefaultFlagForPaymentPreferencesByVendor = unsetDefaultFlagForPaymentPreferencesByVendor;
    var queryCnabVendorPaymentPreferencesMap = function (ids) {
        if (ids == null || ids.length === 0)
            return null;
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n            ".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, ",\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.CompeCode, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.IspbCode, ",\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber, ",\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchCheckDigit, ",\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber, ",\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountCheckDigit, ",\n            paymentTypeInfo.").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.Name, " as typeofpaymentinfo,\n            pixKeyType.").concat(pixKeyType_1.PixKeyTypeFields.ScriptId, " as pixkeytype,\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.PixKey, "\n        FROM ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, " (NOLOCK)\n        INNER JOIN ").concat(bank_1.BankRecordType, " (NOLOCK) ON\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Bank, "\n        INNER JOIN ").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationList, " paymentTypeInfo (NOLOCK) ON\n            paymentTypeInfo.").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.Id, " =\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPaymentInformation, "\n        LEFT JOIN ").concat(pixKeyType_1.PixKeyTypeList, " pixKeyType (NOLOCK) ON\n            pixKeyType.").concat(pixKeyType_1.PixKeyTypeFields.Id, " = ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.TypeOfPixKey, "\n        WHERE ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, " IN ('").concat(ids.join("','"), "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        var result = {};
        if (queryResult) {
            queryResult.forEach(function (row) {
                result["".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, "-").concat(row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id])] = {
                    id: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id],
                    payee: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor],
                    bankCompeCode: row[bank_1.BankFields.CompeCode],
                    bankIspbCode: row[bank_1.BankFields.IspbCode],
                    branchNumber: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchNumber],
                    branchCheckDigit: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.BranchCheckDigit],
                    accountNumber: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountNumber],
                    accountCheckDigit: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.AccountCheckDigit],
                    typeOfPaymentInformation: row["typeofpaymentinfo"],
                    typeOfPixKey: row["pixkeytype"],
                    pixKey: row[vendorPaymentPreferences_1.VendorPaymentPreferencesFields.PixKey]
                };
            });
        }
        return result;
    };
    exports.queryCnabVendorPaymentPreferencesMap = queryCnabVendorPaymentPreferencesMap;
    var queryDefaultVendorPaymentPreferences = function (vendorId) {
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id, "\n        FROM\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, " (NOLOCK)\n        WHERE\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Vendor, " = ").concat(vendorId, " AND\n            ").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType, ".").concat(vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Default, " = 'T'\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return queryResult[0][vendorPaymentPreferences_1.VendorPaymentPreferencesFields.Id];
        }
        return null;
    };
    exports.queryDefaultVendorPaymentPreferences = queryDefaultVendorPaymentPreferences;
});
