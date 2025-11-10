/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../const/translationKeys", "../../lib/federalTaxRegClientUtilsLib", "../../lib/transactionClientLib", "../../types/employee"], function (require, exports, translationKeys_1, federalTaxRegClientUtilsLib_1, transactionClientLib_1, employee_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.handleCnab240Fields = exports.fieldChanged = exports.pageInit = void 0;
    function pageInit(context) {
        if (context.mode === "edit" || context.mode === "create") {
            (0, exports.handleCnab240Fields)(context.currentRecord);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (context.fieldId === employee_1.EmployeeFields.FederalTaxRegistration) {
            (0, federalTaxRegClientUtilsLib_1.validateAndSetFederalTaxRegistration)({
                currentRecord: context.currentRecord,
                federalTaxRegFieldId: employee_1.EmployeeFields.FederalTaxRegistration,
                messageScriptId: translationKeys_1.TranslationKeys.BRL_UE_EMPLOYEE_FEDERAL_TAX_REGISTRATION_ERROR
            });
        }
        if (context.fieldId === employee_1.EmployeeFields.TypeOfPaymentInformation) {
            (0, exports.handleCnab240Fields)(context.currentRecord);
        }
    }
    exports.fieldChanged = fieldChanged;
    var handleCnab240Fields = function (currentRecord) {
        (0, transactionClientLib_1.handleCnab240AccountFieldsStatus)(currentRecord, {
            typeOfPaymentInformation: employee_1.EmployeeFields.TypeOfPaymentInformation,
            pixFields: [employee_1.EmployeeFields.PixKey, employee_1.EmployeeFields.TypeOfPixKey],
            accountFields: [employee_1.EmployeeFields.BranchNumber, employee_1.EmployeeFields.BranchCheckDigit, employee_1.EmployeeFields.AccountNumber, employee_1.EmployeeFields.AccountCheckDigit]
        });
    };
    exports.handleCnab240Fields = handleCnab240Fields;
});
