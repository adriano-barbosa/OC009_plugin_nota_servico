/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../const/translationKeys", "../../translator/translator", "../../types/numberVoidingProcess"], function (require, exports, translationKeys_1, translator_1, numberVoidingProcess_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        var newNumberVoidingRequestId = context.newRecord.getValue({ fieldId: numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest }) ||
            context.oldRecord.getValue({ fieldId: numberVoidingProcess_1.NumberVoidingProcessFields.NumberVoidingRequest });
        if (context.type === context.UserEventType.DELETE && newNumberVoidingRequestId) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_PROCESS_CANNOT_BE_DELETED_MSG);
        }
    }
    exports.beforeSubmit = beforeSubmit;
});
