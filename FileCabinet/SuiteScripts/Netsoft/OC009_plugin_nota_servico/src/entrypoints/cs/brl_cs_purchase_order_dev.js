/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../entity/transactionNatureEntity", "../../entity/eDocumentCategoryEntity", "../../lib/transactionClientLib", "../../lib/transactionLib", "../../lib/fieldUtilsLib", "../../runtime/runtime", "./BannerHandler", "../../error/customError", "N/https", "N/ui/message", "N/url", "N/log", "../../translator/translator", "../../const/translationKeys", "../../const/constants", "../../types/importBill", "../../types/transactionNature"], function (require, exports, transaction_1, transactionNatureEntity_1, eDocumentCategoryEntity_1, transactionClientLib_1, transactionLib_1, fieldUtilsLib_1, runtime_1, BannerHandler_1, customError_1, https, message, url, log, translator_1, translationKeys_1, constants_1, importBill_1, transactionNature_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transformIntoImportBill = exports.transactionNatureFieldChanged = exports.setDefaultTransactionNature = exports.eDocumentCategoryFieldChanged = exports.subsidiaryEntityFieldChanged = exports.validateField = exports.validateLine = exports.fieldChanged = exports.pageInit = void 0;
    var transactionNatures = [];
    var eDocumentCategories = [];
    var isProcessingImportBill = false;
    function pageInit(context) {
        if (context.mode !== "view" && !runtime_1.Runtime.isEmployeeCenter()) {
            eDocumentCategories = (0, eDocumentCategoryEntity_1.getEDocumentCategories)(eDocumentCategories);
            transactionNatures = (0, transactionClientLib_1.getAllActiveTransactionNatures)(transactionNatures, context.currentRecord);
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures, true);
        }
    }
    exports.pageInit = pageInit;
    function fieldChanged(context) {
        if (runtime_1.Runtime.isEmployeeCenter())
            return;
        (0, exports.subsidiaryEntityFieldChanged)(context);
        (0, exports.eDocumentCategoryFieldChanged)(context);
        (0, exports.transactionNatureFieldChanged)(context);
        (0, transactionClientLib_1.itemRateOrAmountFieldChanged)(context);
    }
    exports.fieldChanged = fieldChanged;
    function validateLine(context) {
        if (context.sublistId == transaction_1.TransactionSublists.Item && !runtime_1.Runtime.isEmployeeCenter()) {
            (0, transactionClientLib_1.setCurrentItemCfop)(context.currentRecord, null);
        }
        return true;
    }
    exports.validateLine = validateLine;
    function validateField(context) {
        if (runtime_1.Runtime.isEmployeeCenter())
            return true;
        return (0, transactionClientLib_1.validateLineItemCfopCodeField)(context);
    }
    exports.validateField = validateField;
    var subsidiaryEntityFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.Subsidiary || context.fieldId === transaction_1.TransactionFields.Entity) {
            (0, transactionLib_1.setEDocumentCategoryBySubsidiary)(context.currentRecord);
            (0, transactionClientLib_1.resetFieldsIfEmptySubsidiaryEntity)(context.currentRecord);
        }
    };
    exports.subsidiaryEntityFieldChanged = subsidiaryEntityFieldChanged;
    var eDocumentCategoryFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.EDocumentCategory) {
            (0, transactionClientLib_1.filterOrResetTransactionNature)(context.currentRecord, transactionNatures);
            (0, exports.setDefaultTransactionNature)(context.currentRecord);
        }
    };
    exports.eDocumentCategoryFieldChanged = eDocumentCategoryFieldChanged;
    var setDefaultTransactionNature = function (currentRecord) {
        var categoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        if ((0, eDocumentCategoryEntity_1.isEDocumentCategoryGoods)(categoryId)) {
            var defaultTransactionNature = (0, transactionNatureEntity_1.getTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFicalDeCompra);
            if (defaultTransactionNature === null || defaultTransactionNature === void 0 ? void 0 : defaultTransactionNature.isActive) {
                currentRecord.setValue({
                    fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                    value: defaultTransactionNature.id
                });
            }
        }
    };
    exports.setDefaultTransactionNature = setDefaultTransactionNature;
    var transactionNatureFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCustpageFields.TransactionNature) {
            (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(context.currentRecord, transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionFields.TransactionNature, true);
            if (context.currentRecord.getLineCount(transaction_1.TransactionSublists.Item) > 0) {
                (0, transactionClientLib_1.setDefaultItemCfops)(context.currentRecord);
            }
        }
    };
    exports.transactionNatureFieldChanged = transactionNatureFieldChanged;
    var transformIntoImportBill = function (purchaseOrderId, location, subsidiaryId) {
        return new Promise(function (resolve, reject) {
            if (isProcessingImportBill)
                return;
            isProcessingImportBill = true;
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.INFORMATION,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_TRANSFORM_INFO_BANNER_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_TRANSFORM_INFO_BANNER_MSG)
            });
            var suiteletUrl = url.resolveScript({
                scriptId: "customscript_brl_ss_po_transform",
                deploymentId: "customdeploy_brl_ss_po_transform",
                returnExternalUrl: false
            });
            https.post
                .promise({
                body: JSON.stringify({
                    sourceTransactionId: purchaseOrderId,
                    subsidiaryId: subsidiaryId,
                    targetRecordType: importBill_1.ImportBillTransactionType,
                    location: location
                }),
                url: suiteletUrl
            })
                .then(function (response) {
                BannerHandler_1.BannerHandler.getInstance().hideBanner();
                window.location.href = response.body;
                isProcessingImportBill = false;
                resolve();
            })
                .catch(function onRejected(reason) {
                isProcessingImportBill = false;
                var errorMessage = getImportBillErrorMessage(reason);
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.ERROR,
                    title: errorMessage.title,
                    message: errorMessage.message,
                    duration: 10000
                });
                log.error("Error occurred on Purchase Order transform", reason);
                reject(new customError_1.CustomError(reason.name, reason.message));
            });
        });
    };
    exports.transformIntoImportBill = transformIntoImportBill;
    var getImportBillErrorMessage = function (reason) {
        if (reason.name === constants_1.Constants.IMPORT_BILL_DEFAULT_ACCOUNT_NOT_FOUND) {
            return {
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_DEFAULT_ACCOUNT_ERROR_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_DEFAULT_ACCOUNT_BANNER_MSG)
            };
        }
        if (reason.name === constants_1.Constants.IMPORT_BILL_TRANSFORM_NO_LOCATION) {
            return {
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_LOCATION_ERROR_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_LOCATION_ERROR_MSG)
            };
        }
        return {
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_ERROR_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_BANNER_MSG)
        };
    };
});
