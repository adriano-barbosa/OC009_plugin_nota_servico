/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../lib/federalTaxRegFormattingLib", "../../lib/stringFormatterLib", "../../lib/federalTaxRegValidationLib", "../../translator/translator", "../../runtime/runtime", "N/runtime", "../../lib/formUtilsLib", "../../const/translationKeys", "../../lib/transactionUserEventLib", "../../types/employee"], function (require, exports, federalTaxRegFormattingLib_1, stringFormatterLib_1, federalTaxRegValidationLib_1, translator_1, runtime_1, runtime_2, formUtilsLib_1, translationKeys_1, transactionUserEventLib_1, employee_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeLoad = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            var fieldContent = context.newRecord.getValue(employee_1.EmployeeFields.FederalTaxRegistration);
            if (fieldContent && fieldContent.length > 0) {
                var cleanValue = (0, stringFormatterLib_1.removeFormatting)(fieldContent);
                if (!(0, federalTaxRegValidationLib_1.isFederalTaxRegistrationValid)(cleanValue)) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_EMPLOYEE_FEDERAL_TAX_REGISTRATION_ERROR);
                }
                var formattedString = (0, federalTaxRegFormattingLib_1.getFormattedFederalRegistration)(cleanValue);
                context.newRecord.setValue({
                    fieldId: employee_1.EmployeeFields.FederalTaxRegistration,
                    ignoreFieldChange: true,
                    value: formattedString
                });
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function beforeLoad(context) {
        if (runtime_1.Runtime.getExecutionContext() === runtime_2.ContextType.USER_INTERFACE) {
            var fieldIds = [employee_1.EmployeeFields.DefaultPaymentMethod, employee_1.EmployeeFields.FederalTaxRegistration];
            (0, formUtilsLib_1.positionFieldsInOrder)(context.form, employee_1.EmployeeFields.Subsidiary, fieldIds, true);
            var cnab240FieldIds = [
                employee_1.EmployeeFields.TypeOfPaymentInformation,
                employee_1.EmployeeFields.Bank,
                employee_1.EmployeeFields.BranchNumber,
                employee_1.EmployeeFields.BranchCheckDigit,
                employee_1.EmployeeFields.AccountNumber,
                employee_1.EmployeeFields.AccountCheckDigit,
                employee_1.EmployeeFields.TypeOfPixKey,
                employee_1.EmployeeFields.PixKey
            ];
            (0, formUtilsLib_1.positionFieldsInOrderWhenReferenceFound)(context.form, [employee_1.EmployeeFields.DefaultAccountForCorporateCardExpress, employee_1.EmployeeStandardFields.AccountNumber, employee_1.EmployeeStandardFields.BirthDate], cnab240FieldIds, true);
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
                (0, transactionUserEventLib_1.handleCnab240AccountFieldsStatus)(context, {
                    typeOfPaymentInformation: context.newRecord.getValue({ fieldId: employee_1.EmployeeFields.TypeOfPaymentInformation }),
                    pixFields: [employee_1.EmployeeFields.PixKey, employee_1.EmployeeFields.TypeOfPixKey],
                    bankAccountFields: [
                        employee_1.EmployeeFields.BranchNumber,
                        employee_1.EmployeeFields.BranchCheckDigit,
                        employee_1.EmployeeFields.AccountNumber,
                        employee_1.EmployeeFields.AccountCheckDigit
                    ]
                });
            }
        }
    }
    exports.beforeLoad = beforeLoad;
});
