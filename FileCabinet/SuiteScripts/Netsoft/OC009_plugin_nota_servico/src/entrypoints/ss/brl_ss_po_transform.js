/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType Suitelet
 */
define(["require", "exports", "N/url", "N/log", "N/config", "../../entity/purchaseOrderEntity", "../../const/constants", "../../const/translationKeys", "../../entity/customTransactionEntity", "../../error/customError", "../../translator/translator", "../../runtime/runtime", "../../types/importBill"], function (require, exports, url, log, config, purchaseOrderEntity_1, constants_1, translationKeys_1, customTransactionEntity_1, customError_1, translator_1, runtime_1, importBill_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.onRequest = void 0;
    function onRequest(context) {
        try {
            var body = JSON.parse(context.request.body);
            if (body.targetRecordType === importBill_1.ImportBillTransactionType) {
                validateLocation(body.location);
                validateImportBillDefaultAccount();
            }
            var transformedRecordId = (0, purchaseOrderEntity_1.transformPurchaseOrder)(body);
            var transformedRecordUrl = url.resolveRecord({
                recordType: body.targetRecordType,
                recordId: transformedRecordId,
                isEditMode: true,
                params: { whence: "" }
            });
            context.response.write(transformedRecordUrl);
        }
        catch (err) {
            log.error("Error occurred during transformation", err);
            throw err;
        }
    }
    exports.onRequest = onRequest;
    var validateImportBillDefaultAccount = function () {
        var importBillDefaultAccount = getImportBillDefaultAccount();
        if (!importBillDefaultAccount) {
            throw new customError_1.CustomError(constants_1.Constants.IMPORT_BILL_DEFAULT_ACCOUNT_NOT_FOUND, (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_DEFAULT_ACCOUNT_BANNER_MSG));
        }
    };
    var validateLocation = function (locationId) {
        if (runtime_1.Runtime.isLocationEnabled() && !locationId) {
            throw new customError_1.CustomError(constants_1.Constants.IMPORT_BILL_TRANSFORM_NO_LOCATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.PURCHASE_ORDER_CREATE_IMPORT_BILL_LOCATION_ERROR_MSG));
        }
    };
    var getImportBillDefaultAccount = function () {
        var customTransactionInternalId = (0, customTransactionEntity_1.getCustomTransactionInternalId)(importBill_1.ImportBillTransactionType);
        var accountingPreferences = config.load({ type: config.Type.ACCOUNTING_PREFERENCES });
        var importBillDefaultAccount = accountingPreferences.getValue({
            fieldId: "".concat(constants_1.Constants.DEFAULT_ACCOUNT_PREFERENCE_PREFIX, "_").concat(customTransactionInternalId)
        });
        return importBillDefaultAccount;
    };
});
