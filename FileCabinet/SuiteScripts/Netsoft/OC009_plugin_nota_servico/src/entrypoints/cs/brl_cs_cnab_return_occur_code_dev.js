/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../entity/cnabReturnOccurrenceCodeEntity", "../../types/cnabReturnOccurrenceCode", "./BannerHandler", "../../const/translationKeys", "N/ui/message", "../../translator/translator"], function (require, exports, cnabReturnOccurrenceCodeEntity_1, cnabReturnOccurrenceCode_1, BannerHandler_1, translationKeys_1, message, translator_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.saveRecord = void 0;
    function saveRecord(context) {
        var bankId = context.currentRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Bank });
        var cnabStandard = context.currentRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.CnabStandard });
        var code = context.currentRecord.getValue({ fieldId: cnabReturnOccurrenceCode_1.CNABReturnOccurrenceCodeFields.Code });
        var id = context.currentRecord.id;
        if ((0, cnabReturnOccurrenceCodeEntity_1.hasCnabReturnOccurenceCodeWithCodeBanksAndStandard)(code, bankId, cnabStandard, id)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_DUPLICATED_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_OCCUR_CODE_DUPLICATED_ERROR_TITLE),
                type: message.Type.ERROR,
                duration: 10000
            });
            return false;
        }
        return true;
    }
    exports.saveRecord = saveRecord;
});
