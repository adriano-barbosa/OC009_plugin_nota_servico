/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../lib/transactionClientLib", "../../dao/transactionDAO"], function (require, exports, transaction_1, transactionClientLib_1, transactionDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.pageInit = exports.fieldChanged = void 0;
    function fieldChanged(context) {
        if (context.fieldId === (0, transactionDAO_1.getEntityFieldId)(context.currentRecord.type)) {
            (0, transactionClientLib_1.loadEntityFederalTaxRegistration)(context.currentRecord);
        }
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary) {
            (0, transactionClientLib_1.loadSubsidiaryFederalTaxRegistration)(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    function pageInit(context) {
        (0, transactionClientLib_1.loadEntityFederalTaxRegistration)(context.currentRecord);
        (0, transactionClientLib_1.loadSubsidiaryFederalTaxRegistration)(context.currentRecord);
    }
    exports.pageInit = pageInit;
});
