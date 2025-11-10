/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../dao/voidingRequestStatusDAO", "../translator/translator", "../types/voidingRequestStatus"], function (require, exports, translationKeys_1, voidingRequestStatusDAO_1, translator_1, voidingRequestStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getStatusDetailsMessage = exports.getVoidingRequestStatusExternalIdById = void 0;
    function getVoidingRequestStatusExternalIdById(id) {
        return (0, voidingRequestStatusDAO_1.queryVoidingRequestStatusExternalIdById)(id);
    }
    exports.getVoidingRequestStatusExternalIdById = getVoidingRequestStatusExternalIdById;
    function getStatusDetailsMessage(status, statusDetailValue) {
        if (status === voidingRequestStatus_1.VoidingRequestStatusValues.Pending) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_PENDING);
        }
        if (status === voidingRequestStatus_1.VoidingRequestStatusValues.Processing) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_PROCESSING);
        }
        if (status === voidingRequestStatus_1.VoidingRequestStatusValues.Completed) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_COMPLETED);
        }
        if (status === voidingRequestStatus_1.VoidingRequestStatusValues.Failed) {
            return statusDetailValue || (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_FAILED);
        }
    }
    exports.getStatusDetailsMessage = getStatusDetailsMessage;
});
