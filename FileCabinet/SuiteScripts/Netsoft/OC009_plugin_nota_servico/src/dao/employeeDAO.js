/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/bank", "../types/employee", "../types/pixKeyType", "../types/typeOfPaymentInformation", "./dao"], function (require, exports, bank_1, employee_1, pixKeyType_1, typeOfPaymentInformation_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryFirstActiveAdministrator = exports.queryCnabEmployeePaymentPreferencesMap = void 0;
    var ADMIN_ROLE_ID = 3;
    var queryCnabEmployeePaymentPreferencesMap = function (employeesIds) {
        if (employeesIds == null || employeesIds.length === 0) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        // prettier-ignore
        var suiteQlQuery = "\n        SELECT\n            ".concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Bank, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.TypeOfPaymentInformation, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.TypeOfPixKey, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.PixKey, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.BranchNumber, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.BranchCheckDigit, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.AccountNumber, ",\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.AccountCheckDigit, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.CompeCode, ",\n            ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.IspbCode, ",\n            paymentTypeInfo.").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.Name, " as typeofpaymentinfo,\n            pixKeyType.").concat(pixKeyType_1.PixKeyTypeFields.ScriptId, " as pixkeytype\n        FROM\n            ").concat(employee_1.EmployeeTable, " (NOLOCK)\n        INNER JOIN \n            ").concat(bank_1.BankRecordType, " (NOLOCK) ON ").concat(bank_1.BankRecordType, ".").concat(bank_1.BankFields.Id, " = ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Bank, "\n        INNER JOIN \n            ").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationList, " paymentTypeInfo (NOLOCK) ON paymentTypeInfo.").concat(typeOfPaymentInformation_1.TypeOfPaymentInformationFields.Id, " = ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.TypeOfPaymentInformation, "\n        LEFT JOIN \n            ").concat(pixKeyType_1.PixKeyTypeList, " pixKeyType (NOLOCK) ON pixKeyType.").concat(pixKeyType_1.PixKeyTypeFields.Id, " = ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.TypeOfPixKey, "\n        WHERE \n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, " IN ('").concat(employeesIds.join("','"), "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        var result = {};
        if (queryResult) {
            queryResult.forEach(function (row) {
                result["".concat(employee_1.EmployeeTable, "-").concat(row[employee_1.EmployeeFields.Id])] = {
                    id: row[employee_1.EmployeeFields.Id],
                    payee: row[employee_1.EmployeeFields.Id],
                    bankCompeCode: row[bank_1.BankFields.CompeCode],
                    bankIspbCode: row[bank_1.BankFields.IspbCode],
                    branchNumber: row[employee_1.EmployeeFields.BranchNumber],
                    branchCheckDigit: row[employee_1.EmployeeFields.BranchCheckDigit],
                    accountNumber: row[employee_1.EmployeeFields.AccountNumber],
                    accountCheckDigit: row[employee_1.EmployeeFields.AccountCheckDigit],
                    typeOfPaymentInformation: row["typeofpaymentinfo"],
                    typeOfPixKey: row["pixkeytype"],
                    pixKey: row[employee_1.EmployeeFields.PixKey]
                };
            });
        }
        return result;
    };
    exports.queryCnabEmployeePaymentPreferencesMap = queryCnabEmployeePaymentPreferencesMap;
    var queryFirstActiveAdministrator = function () {
        var firstActiveAdminId = null;
        var queryWrapper = new dao_1.QueryWrapper();
        // prettier-ignore
        var suiteQlQuery = "\n        SELECT\n            ".concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, "\n        FROM\n            ").concat(employee_1.EmployeeTable, "\n        WHERE\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.IsInactive, " = 'F'\n            AND BUILTIN.MNFILTER(\n                ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.RolesForSearch, ",\n                'MN_INCLUDE',\n                '', \n                'TRUE',\n                '").concat(ADMIN_ROLE_ID, "'\n            ) = 'T'\n        ORDER BY\n            ").concat(employee_1.EmployeeTable, ".").concat(employee_1.EmployeeFields.Id, "\n        FETCH FIRST 1 ROWS ONLY\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult[0]) {
            firstActiveAdminId = queryResult[0][employee_1.EmployeeFields.Id];
        }
        return firstActiveAdminId;
    };
    exports.queryFirstActiveAdministrator = queryFirstActiveAdministrator;
});
