/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/log", "N/runtime", "../../runtime/runtime", "../../translator/translator", "../../const/translationKeys", "../../entity/cnabReturnFileStatusEntity", "N/ui/serverWidget", "../../lib/formUtilsLib", "../../lib/lfbApiLib", "../../const/constants", "../../entity/fileEntity", "../../entity/fileLayoutEntity", "../../dao/pluginDAO", "../../lib/cnabEventLoggerLib", "../../dao/cnabReturnFileStatusDAO", "../../types/cnabReturnFile", "../../types/cnabReturnFileStatus"], function (require, exports, log, runtime_1, runtime_2, translator_1, translationKeys_1, cnabReturnFileStatusEntity_1, serverWidget_1, formUtilsLib_1, lfbApiLib_1, constants_1, fileEntity_1, fileLayoutEntity_1, pluginDAO_1, cnabEventLoggerLib_1, cnabReturnFileStatusDAO_1, cnabReturnFile_1, cnabReturnFileStatus_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validatePluginImplementation = exports.validateCnabReturnFileSize = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    var STATUS_DETAIL_CUSTPAGE_ID = "custpage_brl_cnab_retfl_ta_status_det";
    function beforeLoad(context) {
        if (context.type === context.UserEventType.COPY) {
            var pendingStatus = (0, cnabReturnFileStatusDAO_1.queryCnabReturnFileStatusByScriptId)(cnabReturnFileStatus_1.CnabReturnFileStatusList.Pending);
            context.newRecord.setValue(cnabReturnFile_1.CnabReturnFileFields.Status, pendingStatus.id);
            context.newRecord.setValue(cnabReturnFile_1.CnabReturnFileFields.StatusDetails, "");
        }
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [cnabReturnFile_1.CnabReturnFileFields.StatusDetails]);
            createStatusDetailsField(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (context.type === context.UserEventType.CREATE) {
            (0, exports.validateCnabReturnFileSize)(context);
            (0, exports.validatePluginImplementation)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        if (context.type === context.UserEventType.CREATE) {
            try {
                var createProcessingRequestResult = (0, lfbApiLib_1.createLFBFileProcessingRequest)({
                    requestType: lfbApiLib_1.LfbRequestType.Import,
                    fileLayoutId: context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Layout }),
                    subsidiaryId: context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Subsidiary }),
                    processInExpressQueue: false,
                    sourceRecordType: cnabReturnFile_1.CnabReturnFileTable,
                    sourceRecordId: context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Id }),
                    appId: constants_1.Constants.SUITEAPP_ID,
                    requestParameters: {
                        importFileId: context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.File })
                    }
                });
                if (!createProcessingRequestResult.success) {
                    log.error("LFB API Return", JSON.stringify(createProcessingRequestResult));
                }
            }
            catch (error) {
                log.error("Create LFB File Processing Request Error", error);
            }
        }
        else if (context.type === context.UserEventType.XEDIT && runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.MAP_REDUCE) {
            try {
                (0, cnabEventLoggerLib_1.logCnabReturnFileStatusEvent)(context.newRecord.id);
            }
            catch (_error) { }
        }
    }
    exports.afterSubmit = afterSubmit;
    function createStatusDetailsField(context) {
        var statusDetailsField = context.form.addField({
            id: STATUS_DETAIL_CUSTPAGE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_STATUS_DETAILS_LABEL),
            type: serverWidget_1.FieldType.TEXTAREA
        });
        statusDetailsField.updateDisplayType({
            displayType: serverWidget_1.FieldDisplayType.INLINE
        });
        statusDetailsField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_STATUS_DETAILS_HELP) });
        setStatusDetailsDefaultValue(statusDetailsField, context);
    }
    function setStatusDetailsDefaultValue(statusDetailsField, context) {
        var cnabReturnFielStatus = (0, cnabReturnFileStatusEntity_1.getCnabReturnFileStatusById)(context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Status }));
        var statusDetailValue = context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.StatusDetails });
        statusDetailsField.defaultValue = getStatusDetailsMessage(cnabReturnFielStatus.externalid, statusDetailValue);
    }
    function getStatusDetailsMessage(status, statusDetailValue) {
        if (status === cnabReturnFileStatus_1.CnabReturnFileStatusList.Pending) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_PENDING_STATUS);
        }
        if (status === cnabReturnFileStatus_1.CnabReturnFileStatusList.Processing) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_PROCESSING_STATUS);
        }
        if (status === cnabReturnFileStatus_1.CnabReturnFileStatusList.Processed) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_PROCESSED_STATUS);
        }
        if (status === cnabReturnFileStatus_1.CnabReturnFileStatusList.Failed) {
            return statusDetailValue || (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_FAILED_STATUS);
        }
    }
    var validateCnabReturnFileSize = function (context) {
        var cnabReturnFileId = context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.File });
        var cnabReturnFileSize = (0, fileEntity_1.getFileSizeById)(cnabReturnFileId);
        if (cnabReturnFileSize <= 0) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_RETURN_FILE_EMPTY_FILE_ERR_MSG);
        }
    };
    exports.validateCnabReturnFileSize = validateCnabReturnFileSize;
    var validatePluginImplementation = function (context) {
        var cnabFileLayoutId = context.newRecord.getValue({ fieldId: cnabReturnFile_1.CnabReturnFileFields.Layout });
        var pluginImplementationId = (0, fileLayoutEntity_1.getPluginImplementationByFileLayoutId)(cnabFileLayoutId);
        var plugin = (0, pluginDAO_1.getPluginImplementationWithoutPluginType)(pluginImplementationId);
        if (!(plugin === null || plugin === void 0 ? void 0 : plugin.hasOwnProperty("processImportRow"))) {
            throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_RETURN_FILE_FILE_LAYOUT_ERR_MSG);
        }
    };
    exports.validatePluginImplementation = validatePluginImplementation;
});
