/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../entity/gnreProductCodeEntity", "../../types/gnreProductCode", "../../translator/translator", "../../const/translationKeys"], function (require, exports, gnreProductCodeEntity_1, gnreProductCode_1, translator_1, translationKeys_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT || context.type === context.UserEventType.COPY) {
            var productCode = context.newRecord.getValue({ fieldId: gnreProductCode_1.GnreProductCodeRecordFields.Code });
            var internalId = context.newRecord.getValue({ fieldId: gnreProductCode_1.GnreProductCodeRecordFields.Id });
            validateDuplicatedProductCode(productCode, internalId);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    var validateDuplicatedProductCode = function (code, internalId) {
        if ((0, gnreProductCodeEntity_1.doesGnreProductCodeExistWithCode)(code, internalId)) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_GNRE_PRODUCT_CODE_EXISTS_ERROR_MSG);
        }
    };
});
