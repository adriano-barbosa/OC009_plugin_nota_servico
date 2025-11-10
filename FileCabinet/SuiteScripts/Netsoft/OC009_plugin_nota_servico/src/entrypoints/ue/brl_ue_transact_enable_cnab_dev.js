/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../types/transactionEnablementForCnab", "../../types/transaction", "../../entity/transactionEnablementForCnabEntity", "../../entity/customTransactionEntity", "../../lib/formUtilsLib", "../../translator/translator", "../../const/translationKeys", "N/ui/serverWidget", "../../enum/transactionCustomTypesEnum", "../../runtime/runtime", "N/runtime"], function (require, exports, transactionEnablementForCnab_1, transaction_1, transactionEnablementForCnabEntity_1, customTransactionEntity_1, formUtilsLib_1, translator_1, translationKeys_1, serverWidget_1, transactionCustomTypesEnum_1, runtime_1, runtime_2) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSaleCustBodyFieldIds = exports.getPurchaseCustBodyFieldIds = exports.changeBodyFieldsForTransaction = exports.setRecordTypeField = exports.replaceTransactionTypeField = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    function beforeLoad(context) {
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transactionEnablementForCnab_1.TransactionEnablementForCnabFields.IsInactive]);
        if (runtime_1.Runtime.getExecutionContext() === runtime_2.ContextType.USER_INTERFACE && context.type !== context.UserEventType.VIEW) {
            (0, exports.replaceTransactionTypeField)(context.form, context.newRecord);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (runtime_1.Runtime.getExecutionContext() === runtime_2.ContextType.USER_INTERFACE) {
            (0, exports.setRecordTypeField)(context.newRecord);
        }
        else {
            var tranName = (0, customTransactionEntity_1.getCustomTransactionName)(context.newRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId));
            context.newRecord.setValue({ fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeName, value: tranName });
        }
        var transactionTypeScriptId = context.newRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId);
        var existingRecordId = (0, transactionEnablementForCnabEntity_1.getTransactionEnabledForCnabByTransactionScriptId)(transactionTypeScriptId);
        if (existingRecordId && existingRecordId != context.newRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.Id)) {
            var transactionName = context.newRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeName);
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRCNABEN_TRANSACTION_ALREADY_ENABLED_ERROR_MSG, [transactionName]);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.DELETE) {
            var transactionTypeScriptId = context.newRecord.getValue({ fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId });
            var transactionTypeId = (0, customTransactionEntity_1.getCustomTransactionInternalId)(transactionTypeScriptId);
            if (context.type === context.UserEventType.CREATE) {
                (0, exports.changeBodyFieldsForTransaction)(transactionTypeId, true);
            }
            else {
                (0, exports.changeBodyFieldsForTransaction)(transactionTypeId, false);
            }
        }
        if (context.type === context.UserEventType.EDIT || context.type === context.UserEventType.XEDIT) {
            var oldTransactionTypeScriptId = context.oldRecord.getValue({ fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId });
            var oldTransactionTypeId = (0, customTransactionEntity_1.getCustomTransactionInternalId)(oldTransactionTypeScriptId);
            var newTransactionTypeScriptId = context.newRecord.getValue({ fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId });
            var newTransactionTypeId = (0, customTransactionEntity_1.getCustomTransactionInternalId)(newTransactionTypeScriptId);
            (0, exports.changeBodyFieldsForTransaction)(oldTransactionTypeId, false);
            (0, exports.changeBodyFieldsForTransaction)(newTransactionTypeId, true);
        }
    }
    exports.afterSubmit = afterSubmit;
    var replaceTransactionTypeField = function (form, record) {
        var replaceOptions = (0, transactionEnablementForCnabEntity_1.getCustomTransactionsNotEnabledForCnabList)(record.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId));
        var replaceTransactionTypeContext = {
            fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeName,
            custPageId: transactionEnablementForCnab_1.TransactionEnablementForCnabCustPageFields.TransactionType,
            help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRCNABEN_T_TRAN_NAME_HELP),
            fieldType: serverWidget_1.FieldType.SELECT,
            isMandatory: true,
            replaceOptions: replaceOptions,
            addBlankOption: false
        };
        (0, formUtilsLib_1.replaceByCustpage)(form, record, replaceTransactionTypeContext);
    };
    exports.replaceTransactionTypeField = replaceTransactionTypeField;
    var setRecordTypeField = function (newRecord) {
        var transactionTypeScriptId = newRecord.getValue(transactionEnablementForCnab_1.TransactionEnablementForCnabCustPageFields.TransactionType);
        var transactionTypeName = (0, customTransactionEntity_1.getCustomTransactionName)(transactionTypeScriptId);
        newRecord.setValue({
            fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeScriptId,
            value: transactionTypeScriptId
        });
        newRecord.setValue({ fieldId: transactionEnablementForCnab_1.TransactionEnablementForCnabFields.TransactionTypeName, value: transactionTypeName });
    };
    exports.setRecordTypeField = setRecordTypeField;
    var changeBodyFieldsForTransaction = function (transactionTypeId, isAdd) {
        var transactionStyle = (0, customTransactionEntity_1.getCustomTransactionStyleFromTransactionId)(transactionTypeId);
        switch (transactionStyle) {
            case transactionCustomTypesEnum_1.TransactionCustomTypesEnum.PURCHASE:
                (0, customTransactionEntity_1.changeCustomTransactionBodyFields)(transactionTypeId, (0, exports.getPurchaseCustBodyFieldIds)(), isAdd);
                break;
            case transactionCustomTypesEnum_1.TransactionCustomTypesEnum.SALE:
                (0, customTransactionEntity_1.changeCustomTransactionBodyFields)(transactionTypeId, (0, exports.getSaleCustBodyFieldIds)(), isAdd);
                break;
            default:
                break;
        }
    };
    exports.changeBodyFieldsForTransaction = changeBodyFieldsForTransaction;
    var getPurchaseCustBodyFieldIds = function () {
        return [
            transaction_1.TransactionCnabPaymentFields.PaymentMethod,
            transaction_1.TransactionCnabPaymentFields.BarCode,
            transaction_1.TransactionCnabPaymentFields.SubsidiaryBankingInformation,
            transaction_1.TransactionCnabPaymentFields.TypeOfPayment,
            transaction_1.TransactionCnabPaymentFields.TypeOfService,
            transaction_1.TransactionCnabPaymentFields.CentralClearingHouse,
            transaction_1.TransactionCnabPaymentFields.TedPurpose,
            transaction_1.TransactionCnabPaymentFields.DocPurpose,
            transaction_1.TransactionCnabPaymentFields.QrCode,
            transaction_1.TransactionCnabPaymentFields.DeliveryFile,
            transaction_1.TransactionCnabPaymentFields.PaymentFileStatus,
            transaction_1.TransactionCnabPaymentFields.VendorPaymentPreferences
        ];
    };
    exports.getPurchaseCustBodyFieldIds = getPurchaseCustBodyFieldIds;
    var getSaleCustBodyFieldIds = function () {
        return [transaction_1.TransactionCnabPaymentFields.BarCode];
    };
    exports.getSaleCustBodyFieldIds = getSaleCustBodyFieldIds;
});
