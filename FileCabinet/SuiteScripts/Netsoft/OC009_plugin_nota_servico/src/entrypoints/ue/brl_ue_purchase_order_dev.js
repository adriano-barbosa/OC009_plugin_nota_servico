/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/runtime", "../../runtime/runtime", "../../types/transaction", "../../lib/transactionUserEventLib", "../../lib/transactionLib", "../../lib/formUtilsLib", "../../translator/translator", "../../const/translationKeys", "../../entity/fileEntity", "../../entity/importBillEntity", "../../types/purchaseOrder"], function (require, exports, runtime_1, runtime_2, transaction_1, transactionUserEventLib_1, transactionLib_1, formUtilsLib_1, translator_1, translationKeys_1, fileEntity_1, importBillEntity_1, purchaseOrder_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isSupportedStatus = exports.createImportBillButton = exports.hideEDocumentFields = exports.setEDocumentCategoryValue = exports.beforeSubmit = exports.beforeLoad = void 0;
    var CREATE_IMPORT_BILL_BUTTON_ID = "custpage_brl_cs_purchase_order_btn";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (runtime_2.Runtime.isEmployeeCenter()) {
                (0, exports.hideEDocumentFields)(context);
                return;
            }
            (0, transactionUserEventLib_1.positionEDocumentCategoryField)(context);
            if (context.type == context.UserEventType.CREATE || context.type == context.UserEventType.EDIT || context.type == context.UserEventType.COPY) {
                (0, transactionUserEventLib_1.createEDocumentCategoryCustPageField)(context);
            }
            (0, transactionUserEventLib_1.createTransactionNatureField)(context);
            (0, exports.createImportBillButton)(context, "brl_cs_purchase_order.js", CREATE_IMPORT_BILL_BUTTON_ID);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.isEmployeeCenter())
            return;
        (0, exports.setEDocumentCategoryValue)(context);
        (0, transactionLib_1.setDefaultItemCfops)(context.newRecord);
    }
    exports.beforeSubmit = beforeSubmit;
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
    var hideEDocumentFields = function (context) {
        (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [transaction_1.TransactionFields.EDocumentCategory, transaction_1.TransactionFields.TransactionNature]);
    };
    exports.hideEDocumentFields = hideEDocumentFields;
    var createImportBillButton = function (context, clientScriptFileName, buttonId) {
        if (!(0, exports.isSupportedStatus)(context) || (0, importBillEntity_1.doesTransactionHaveImportBill)(context.newRecord.id))
            return;
        if (context.type == context.UserEventType.VIEW) {
            var clientScriptId = (0, fileEntity_1.getFileIdByName)(clientScriptFileName);
            context.form.clientScriptFileId = clientScriptId;
            var location_1 = context.newRecord.getValue({ fieldId: transaction_1.TransactionStandardFields.Location }) || 0;
            var subsidiaryId = context.newRecord.getValue({ fieldId: transaction_1.TransactionStandardFields.Subsidiary });
            context.form.addButton({
                id: buttonId,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_BUTTON_LABEL),
                functionName: "transformIntoImportBill(".concat(context.newRecord.id, ", ").concat(location_1, ", ").concat(subsidiaryId, ")")
            });
        }
    };
    exports.createImportBillButton = createImportBillButton;
    var isSupportedStatus = function (context) {
        var statusTransaction = context.newRecord.getValue({ fieldId: purchaseOrder_1.PurchaseOrderStandardFields.StatusReference });
        var supportedStatus = [
            purchaseOrder_1.PurchaseOrderTransactionStatus.PendingBilling,
            purchaseOrder_1.PurchaseOrderTransactionStatus.PendingReceipt,
            purchaseOrder_1.PurchaseOrderTransactionStatus.PartiallyReceived,
            purchaseOrder_1.PurchaseOrderTransactionStatus.PendingBillingPartiallyReceived
        ];
        return supportedStatus.indexOf(statusTransaction) > -1;
    };
    exports.isSupportedStatus = isSupportedStatus;
});
