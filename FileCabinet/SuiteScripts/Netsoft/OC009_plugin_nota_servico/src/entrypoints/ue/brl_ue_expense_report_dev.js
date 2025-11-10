/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../lib/external/tslib", "../../runtime/runtime", "N/runtime", "../../lib/transactionUserEventLib", "../../lib/transactionClientLib", "../../translator/translator", "../../lib/formUtilsLib", "../../types/transaction"], function (require, exports, tslib_1, runtime_1, runtime_2, transactionUserEventLib_1, transactionClientLib_1, translator_1, formUtilsLib_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.hideCnabPaymentFieldsIfEmployeeCenterRole = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_1.Runtime.getExecutionContext() === runtime_2.ContextType.USER_INTERFACE) {
            (0, transactionUserEventLib_1.positionCnabPaymentFieldsInOrder)(context);
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.BankingInformation]);
            (0, exports.hideCnabPaymentFieldsIfEmployeeCenterRole)(context);
        }
        if (context.type === context.UserEventType.COPY) {
            (0, transactionUserEventLib_1.setCnabPaymentFieldsDefaultValue)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        var paymentMethodValue = context.newRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.PaymentMethod });
        if (paymentMethodValue) {
            var evaluateBarcode = (0, transactionClientLib_1.evaluateBarCodeNumber)(context.newRecord);
            if (!evaluateBarcode.valid) {
                throw (0, translator_1.translate)(evaluateBarcode.errorMessageTranslationKey);
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var hideCnabPaymentFieldsIfEmployeeCenterRole = function (context) {
        if (runtime_1.Runtime.isEmployeeCenter()) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, tslib_1.__spreadArray([], transaction_1.ExpenseReportCnab240Fields, true));
        }
    };
    exports.hideCnabPaymentFieldsIfEmployeeCenterRole = hideCnabPaymentFieldsIfEmployeeCenterRole;
});
