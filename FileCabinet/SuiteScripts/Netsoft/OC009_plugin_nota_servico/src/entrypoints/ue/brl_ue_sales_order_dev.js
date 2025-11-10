/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../types/transaction", "../../lib/transactionUserEventLib", "../../lib/transactionLib", "../../lib/carrierShippingFormLib", "../../lib/entityFormLib", "../../const/translationKeys"], function (require, exports, runtime_1, runtime_2, transaction_1, transactionUserEventLib_1, transactionLib_1, carrierShippingFormLib_1, entityFormLib_1, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.setEDocumentCategoryValue = exports.setupFields = exports.positionEDocumentCategoryField = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, exports.positionEDocumentCategoryField)(context);
            (0, exports.setupFields)(context);
            if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT || context.type == context.UserEventType.COPY) {
                (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context);
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        (0, exports.setEDocumentCategoryValue)(context);
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
        (0, carrierShippingFormLib_1.fillInVendorCarrierInformationWhenEmpty)(context);
        (0, carrierShippingFormLib_1.clearShippingFieldsWhenServiceCategory)(context.newRecord);
        (0, entityFormLib_1.validateAndSetFederalTaxRegistration)({
            newRecord: context.newRecord,
            federalTaxRegFieldId: transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            messageScriptId: translationKeys_1.TranslationKeys.SHIPPING_CARRIER_FEDERAL_TAX_REG_ERROR_MSG
        });
        (0, transactionUserEventLib_1.setOriginCode)(context);
    }
    exports.beforeSubmit = beforeSubmit;
    var positionEDocumentCategoryField = function (context) {
        var eDocCategory = context.form.getField({ id: transaction_1.TransactionFields.EDocumentCategory });
        if (eDocCategory) {
            context.form.insertField({
                field: eDocCategory,
                nextfield: transaction_1.TransactionFields.Memo
            });
        }
        var memo = context.form.getField({
            id: transaction_1.TransactionFields.Memo
        });
        if (memo) {
            context.form.insertField({
                field: memo,
                nextfield: transaction_1.TransactionFields.EDocumentCategory
            });
        }
    };
    exports.positionEDocumentCategoryField = positionEDocumentCategoryField;
    var setupFields = function (context) {
        if (context.type === context.UserEventType.VIEW) {
            (0, carrierShippingFormLib_1.setupShippingFields)(context);
        }
        else {
            (0, carrierShippingFormLib_1.createShippingFieldGroups)(context.form);
        }
    };
    exports.setupFields = setupFields;
    var setEDocumentCategoryValue = function (context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT || context.type == context.UserEventType.COPY) {
                context.newRecord.setValue({
                    fieldId: transaction_1.TransactionFields.EDocumentCategory,
                    value: context.newRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory)
                });
            }
        }
    };
    exports.setEDocumentCategoryValue = setEDocumentCategoryValue;
});
