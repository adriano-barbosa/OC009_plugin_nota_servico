/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/employeeDAO"], function (require, exports, employeeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabEmployeePaymentPreferencesMap = void 0;
    var getCnabEmployeePaymentPreferencesMap = function (ids) {
        return (0, employeeDAO_1.queryCnabEmployeePaymentPreferencesMap)(ids);
    };
    exports.getCnabEmployeePaymentPreferencesMap = getCnabEmployeePaymentPreferencesMap;
});
