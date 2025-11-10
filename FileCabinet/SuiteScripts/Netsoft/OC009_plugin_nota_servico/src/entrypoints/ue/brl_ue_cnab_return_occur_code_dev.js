/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.x
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../types/cnabReturnOccurrenceCode", "../../entity/cnabReturnOccurrenceCodeEntity", "../../const/translationKeys", "../../translator/translator"], function (require, exports, cnabReturnOccurrenceCode_1, cnabReturnOccurrenceCodeEntity_1, translationKeys_1, translator_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var bankId = context.newRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Bank });
            var cnabStandard = context.newRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.CnabStandard });
            var code = context.newRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code });
            var id = context.newRecord.id;
            if ((0, cnabReturnOccurrenceCodeEntity_1.hasCnabReturnOccurenceCodeWithCodeBanksAndStandard)(code, bankId, cnabStandard, id)) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_DUPLICATED_ERROR_MSG);
            }
        }
        else if (context.type === context.UserEventType.COPY) {
            context.newRecord.setValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.StandardRecord, value: false });
        }
    }
    exports.beforeSubmit = beforeSubmit;
});
