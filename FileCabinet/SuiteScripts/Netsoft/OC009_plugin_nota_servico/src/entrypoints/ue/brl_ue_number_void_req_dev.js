/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "N/ui/message", "N/runtime", "N/ui/serverWidget", "../../runtime/runtime", "../../const/constants", "../../translator/translator", "../../const/translationKeys", "../../entity/voidingRequestStatusEntity", "../../lib/formUtilsLib", "../../entity/numberVoidingProcessEntity", "../../dao/voidingRequestStatusDAO", "../../types/numberVoidingRequest", "../../types/voidingRequestStatus"], function (require, exports, redirect, message, runtime_1, serverWidget_1, runtime_2, constants_1, translator_1, translationKeys_1, voidingRequestStatusEntity_1, formUtilsLib_1, numberVoidingProcessEntity_1, voidingRequestStatusDAO_1, numberVoidingRequest_1, voidingRequestStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.beforeSubmit = exports.beforeLoad = void 0;
    var STATUS_DETAIL_CUSTPAGE_ID = "custpage_brl_numvoidreq_ta_status_det";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [numberVoidingRequest_1.NumberVoidingRequestFields.StatusDetails]);
            createStatusDetailsField(context);
            if (context.type === context.UserEventType.VIEW) {
                createBannerMessage(context, message.Type.INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_NUMBER_VOIDING_CREATED_REQUEST_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_NUMBER_VOIDING_CREATED_REQUEST_MESSAGE));
            }
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.DELETE) {
            var id = context.newRecord.getValue({ fieldId: numberVoidingRequest_1.NumberVoidingRequestFields.Id });
            if ((0, numberVoidingProcessEntity_1.hasNumberVoidingProcess)(id)) {
                throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_CANNOT_BE_DELETED_MSG);
            }
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.EDOCUMENT_NUMBER_VOIDING_SPA_URL });
    }
    function createStatusDetailsField(context) {
        var statusDetailsField = context.form.addField({
            id: STATUS_DETAIL_CUSTPAGE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_DETAILS_LABEL),
            type: serverWidget_1.FieldType.TEXTAREA
        });
        statusDetailsField.updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.INLINE
        });
        statusDetailsField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.NUMBER_VOIDING_REQUEST_STATUS_DETAILS_HELP) });
        setStatusDetailsDefaultValue(statusDetailsField, context);
    }
    function setStatusDetailsDefaultValue(statusDetailsField, context) {
        var numberVoidingRequestStatusExternalId = (0, voidingRequestStatusEntity_1.getVoidingRequestStatusExternalIdById)(context.newRecord.getValue({ fieldId: numberVoidingRequest_1.NumberVoidingRequestFields.Status }));
        var statusDetailValue = context.newRecord.getValue({ fieldId: numberVoidingRequest_1.NumberVoidingRequestFields.StatusDetails });
        statusDetailsField.defaultValue = (0, voidingRequestStatusEntity_1.getStatusDetailsMessage)(numberVoidingRequestStatusExternalId, statusDetailValue);
    }
    function createBannerMessage(context, type, title, messageContent) {
        var status = (0, voidingRequestStatusDAO_1.queryVoidingRequestStatusExternalIdById)(context.newRecord.getValue({ fieldId: numberVoidingRequest_1.NumberVoidingRequestFields.Status }));
        if (status === voidingRequestStatus_1.VoidingRequestStatusValues.Pending) {
            context.form.addPageInitMessage({
                type: type,
                title: title,
                message: messageContent
            });
        }
    }
});
