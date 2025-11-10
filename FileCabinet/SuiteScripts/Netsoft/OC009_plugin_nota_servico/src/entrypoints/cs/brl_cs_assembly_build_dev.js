/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/transaction", "../../const/translationKeys", "../../translator/translator", "../../types/itemOrigin"], function (require, exports, transaction_1, translationKeys_1, translator_1, itemOrigin_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.originCodeChanged = exports.validateField = void 0;
    function validateField(context) {
        return (0, exports.originCodeChanged)(context);
    }
    exports.validateField = validateField;
    var originCodeChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.OriginCode) {
            var originCode = context.currentRecord.getValue(transaction_1.TransactionFields.OriginCode);
            if (originCode && itemOrigin_1.ItemOriginCodes.indexOf(originCode.trim()) === -1) {
                context.currentRecord.setValue(transaction_1.TransactionFields.OriginCode, "");
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.INVALID_ASSEMBLY_ITEM_ORIGIN_CODE, [originCode]));
                return false;
            }
        }
        return true;
    };
    exports.originCodeChanged = originCodeChanged;
});
