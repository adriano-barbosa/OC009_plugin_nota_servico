/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["require", "exports", "N/redirect", "N/runtime", "N/ui/message", "../../const/constants", "../../const/translationKeys", "../../entity/bankEntity", "../../entity/cnabDeliveryFileEntity", "../../entity/cnabDeliveryFileStatusEntity", "../../entity/fileEntity", "../../runtime/runtime", "../../translator/translator", "N/ui/serverWidget", "../../lib/cnabUtilsLib", "../../entity/installmentEntity", "../../lib/cnabUtilsServerLib", "../../lib/formUtilsLib", "../../lib/formatLib", "../../lib/roundingLib", "../../lib/cnabEventLoggerLib", "../../dao/cnabDeliveryFileDAO", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard"], function (require, exports, redirect, runtime_1, message, constants_1, translationKeys_1, bankEntity_1, cnabDeliveryFileEntity_1, cnabDeliveryFileStatusEntity_1, fileEntity_1, runtime_2, translator_1, serverWidget_1, cnabUtilsLib_1, installmentEntity_1, cnabUtilsServerLib_1, formUtilsLib_1, formatLib_1, roundingLib_1, cnabEventLoggerLib_1, cnabDeliveryFileDAO_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sumFineInterestIfExistInInstallments = exports.getStatusDetailsMessage = exports.fillRemovedInstallmentsList = exports.populateInstallmentsList = exports.shouldDisplayRemoveInstallmentCheckbox = exports.addInstallmentsCustomList = exports.addGenerateFileButton = exports.createBannerMessage = exports.showStatusRelatedBanners = exports.afterSubmit = exports.beforeSubmit = exports.beforeLoad = void 0;
    var RETRY_FILE_GENERATION_BUTTON = "custpage_brl_btn_retry_file_generation";
    var RETRY_FILE_GENERATION_CLIENT_SCRIPT_JS = "brl_cs_cnab_delivery_file.js";
    var BRL_TAB_INSTALLMENTS_ID = "custpage_brl_tab_installments_id";
    var STATUS_DETAILS_CUSTPAGE_ID = "custpage_brl_cnab_dlvfl_ta_status_det";
    function beforeLoad(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE) {
            if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.COPY) {
                redirectToCreationSpa();
            }
            if (context.type === context.UserEventType.EDIT) {
                (0, exports.addInstallmentsCustomList)(context);
                (0, formUtilsLib_1.setFormFieldsDisabled)([cnabDeliveryFile_1.CnabDeliveryFileFields.Inactive], true, context.form);
                (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [cnabDeliveryFile_1.CnabDeliveryFileFields.StatusDetails]);
                createStatusDetailsField(context);
            }
            if (context.type === context.UserEventType.VIEW) {
                (0, exports.addInstallmentsCustomList)(context);
                handleBannersAndButtons(context);
                (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [cnabDeliveryFile_1.CnabDeliveryFileFields.StatusDetails]);
                createStatusDetailsField(context);
            }
            hideGenerationPurposeWhenIsNotCnab400(context);
        }
    }
    exports.beforeLoad = beforeLoad;
    function beforeSubmit(context) {
        if (runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.USER_INTERFACE &&
            context.type === context.UserEventType.EDIT &&
            (0, exports.shouldDisplayRemoveInstallmentCheckbox)(context.newRecord)) {
            (0, exports.fillRemovedInstallmentsList)(context);
        }
    }
    exports.beforeSubmit = beforeSubmit;
    function afterSubmit(context) {
        if (context.type === context.UserEventType.XEDIT && runtime_2.Runtime.getExecutionContext() === runtime_1.ContextType.MAP_REDUCE) {
            try {
                var status_1 = context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status });
                // Log metrics
                if ((0, cnabDeliveryFileEntity_1.isCnabDeliveryFileStartStatus)(status_1)) {
                    (0, cnabEventLoggerLib_1.logCnabDeliveryFileStatusEvent)(context.newRecord.id, cnabEventLoggerLib_1.BrlCnabEventLogEnum.CnabInstallmentsPreparationStarted);
                }
                else if ((0, cnabDeliveryFileEntity_1.isGeneratingCNABFileStatus)(status_1)) {
                    (0, cnabEventLoggerLib_1.logCnabDeliveryFileStatusEvent)(context.newRecord.id, cnabEventLoggerLib_1.BrlCnabEventLogEnum.CnabFileGenerationStarted);
                }
                else if ((0, cnabDeliveryFileEntity_1.isCnabDeliveryFileEndStatus)(status_1)) {
                    (0, cnabEventLoggerLib_1.logCnabDeliveryFileStatusEvent)(context.newRecord.id, cnabEventLoggerLib_1.BrlCnabEventLogEnum.CnabFileGenerationFinished);
                }
            }
            catch (_error) { }
        }
    }
    exports.afterSubmit = afterSubmit;
    function handleBannersAndButtons(context) {
        var showBannerMessage = context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.ShowBannerMessage });
        if (showBannerMessage) {
            (0, exports.createBannerMessage)(context, message.Type.INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_CNAB_GENERATE_FILE_MESSAGE_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_CNAB_GENERATE_FILE_MESSAGE));
            updateShowBannerMessageField(context);
            return;
        }
        (0, exports.showStatusRelatedBanners)(context);
        var statusExternalId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Status));
        var cnab240StandardId = (0, cnabDeliveryFileEntity_1.getCnabStandardIdByScriptId)(cnabStandard_1.CnabStandardValues.CNAB240).toString();
        var cnabStandard = context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Standard);
        if (statusExternalId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed) {
            (0, exports.addGenerateFileButton)(context, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_RETRY_BUTTON_LABEL), "retryCnabDeliveryFileGeneration");
        }
        else if (statusExternalId === cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain && cnabStandard === cnab240StandardId) {
            (0, exports.addGenerateFileButton)(context, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_GENERATE_AGAIN_BUTTON_LABEL), "regenerateCnabDeliveryFile");
        }
    }
    var showStatusRelatedBanners = function (context) {
        var statusId = context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status });
        if (statusId == (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailed).id) {
            (0, exports.createBannerMessage)(context, message.Type.WARNING, context.newRecord.getText(cnabDeliveryFile_1.CnabDeliveryFileFields.Status), (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_BANK_SLIP_GENERATION_FAILED_BANNER_MSG));
        }
        else if (statusId == (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailedPartially).id ||
            statusId == (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated).id) {
            (0, exports.createBannerMessage)(context, message.Type.WARNING, context.newRecord.getText(cnabDeliveryFile_1.CnabDeliveryFileFields.Status), (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_FILE_SOME_BANK_SLIPS_GENERATION_FAILED_BANNER_MSG));
        }
        else if (statusId == (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile).id) {
            (0, exports.createBannerMessage)(context, message.Type.INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_REMOVING_INSTALLMENTS_INFO_TITLE), (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_REMOVING_INSTALLMENTS_INFO_MSG));
        }
    };
    exports.showStatusRelatedBanners = showStatusRelatedBanners;
    function redirectToCreationSpa() {
        redirect.redirect({ url: constants_1.Constants.CNAB_DELIVERY_FILE_SPA_URL });
    }
    var createBannerMessage = function (context, type, title, messageContent) {
        context.form.addPageInitMessage({
            type: type,
            title: title,
            message: messageContent
        });
    };
    exports.createBannerMessage = createBannerMessage;
    function updateShowBannerMessageField(context) {
        var id = context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Id });
        (0, cnabDeliveryFileEntity_1.submitCnabDeliveryFields)(id, [{ id: cnabDeliveryFile_1.CnabDeliveryFileFields.ShowBannerMessage, value: false }]);
    }
    var addGenerateFileButton = function (context, buttonLabel, buttonMethod) {
        var retryFileGenerationContext = {
            cnabDeliveryFileId: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Id),
            fileLayoutId: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.FileLayout),
            subsidiaryId: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Subsidiary),
            startDate: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate),
            endDate: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate),
            installmentsAndTransactionIds: (0, cnabDeliveryFileDAO_1.formatInstallmentsAndTransaction)(context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds)),
            bankingInformationId: context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation),
            processedFileFolderId: (0, bankEntity_1.getDeliveryFileFolderByBankingInformationId)(context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.BankingInformation))
        };
        context.form.clientScriptFileId = (0, fileEntity_1.getFileIdByName)(RETRY_FILE_GENERATION_CLIENT_SCRIPT_JS);
        context.form.addButton({
            id: RETRY_FILE_GENERATION_BUTTON,
            label: buttonLabel,
            functionName: "".concat(buttonMethod, "(").concat(JSON.stringify(retryFileGenerationContext), ")")
        });
    };
    exports.addGenerateFileButton = addGenerateFileButton;
    var addInstallmentsCustomList = function (context) {
        context.form.addTab({
            id: BRL_TAB_INSTALLMENTS_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TAB_INSTALLMENTS_LABEL)
        });
        var installmentsSublist = context.form.addSublist({
            id: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_LABEL),
            type: serverWidget_1.SublistType.LIST,
            tab: BRL_TAB_INSTALLMENTS_ID
        });
        if (context.type === context.UserEventType.EDIT && (0, exports.shouldDisplayRemoveInstallmentCheckbox)(context.newRecord)) {
            var removeField = installmentsSublist.addField({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID,
                label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_CHECK_TO_REMOVE_LABEL),
                type: serverWidget_1.FieldType.CHECKBOX
            });
            removeField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.ENTRY });
        }
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_SUBS_NAME,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_SUBSIDIARY_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var transactionId = installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRANID_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_TRANSACTION_ID_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        transactionId.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRNUM_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_TRANSACTION_NUMBER_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_REFNUM_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_REFERENCE_NUMBER_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRTYP_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_TRANSACTION_TYPE_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        var url = installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRLINK_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_TRANSACTION_LINK_LABEL),
            type: serverWidget_1.FieldType.URL
        });
        url.linkText = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_VIEW_TRANSACTION_HYPERLINK_LABEL);
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_INSTALLMENT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_INSTALLMENT_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_ENTITY_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_ENTITY_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_AMOUNT_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_AMOUNT_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_DUE_DATE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_DUE_DATE_LABEL),
            type: serverWidget_1.FieldType.DATE
        });
        var statusId = installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_ID_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_STATUS_ID_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        statusId.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.HIDDEN });
        installmentsSublist.addField({
            id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_NAME_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_INST_SUBLIST_STATUS_NAME_LABEL),
            type: serverWidget_1.FieldType.TEXT
        });
        (0, exports.populateInstallmentsList)(installmentsSublist, context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.InstallmentAndTransactionIds), context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.PaymentData), context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.StartDate), context.newRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.EndDate));
    };
    exports.addInstallmentsCustomList = addInstallmentsCustomList;
    var shouldDisplayRemoveInstallmentCheckbox = function (record) {
        var cnab240StandardId = (0, cnabDeliveryFileEntity_1.getCnabStandardIdByScriptId)(cnabStandard_1.CnabStandardValues.CNAB240).toString();
        var deliveryFileStatus = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(record.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Status));
        return (record.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Standard) === cnab240StandardId &&
            [
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain
            ].indexOf(deliveryFileStatus) > -1);
    };
    exports.shouldDisplayRemoveInstallmentCheckbox = shouldDisplayRemoveInstallmentCheckbox;
    var populateInstallmentsList = function (installmentsSublist, installmentsAndTransactionIds, paymentData, startDate, endDate) {
        var formattedInstallmentsAndTransactions = (0, cnabDeliveryFileDAO_1.formatInstallmentsAndTransaction)(installmentsAndTransactionIds);
        var installmentsObject = (0, cnabUtilsLib_1.installmentsArrayToObject)(formattedInstallmentsAndTransactions);
        var installmentsInformation = (0, installmentEntity_1.getCnabDeliveryFileInstallmentsInformation)(installmentsObject, startDate, endDate);
        installmentsInformation.forEach(function (installmentItem, index) {
            var fineInterest = (0, exports.sumFineInterestIfExistInInstallments)(installmentItem.transactionId, installmentItem.installmentNumber, paymentData);
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_SUBS_NAME,
                value: String(installmentItem.subsidiaryName),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRANID_ID,
                value: String(installmentItem.transactionId),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRNUM_ID,
                value: String(installmentItem.transactionLink.label),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_REFNUM_ID,
                value: installmentItem.referenceNumber || null,
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRTYP_ID,
                value: String(installmentItem.transactionType),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRLINK_ID,
                value: String(installmentItem.transactionLink.url),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_INSTALLMENT_ID,
                value: String(installmentItem.installmentNumber),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_ENTITY_ID,
                value: String(installmentItem.entity),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_AMOUNT_ID,
                value: (0, formatLib_1.formatCurrencyValue)((0, roundingLib_1.sum)(installmentItem.amount, fineInterest)),
                line: index
            });
            installmentsSublist.setSublistValue({
                id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_DUE_DATE_ID,
                value: String(installmentItem.dueDate),
                line: index
            });
            if (installmentItem.statusId) {
                installmentsSublist.setSublistValue({
                    id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_ID_ID,
                    value: String(installmentItem.statusId),
                    line: index
                });
                installmentsSublist.setSublistValue({
                    id: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_NAME_ID,
                    value: String(installmentItem.statusName),
                    line: index
                });
            }
        });
    };
    exports.populateInstallmentsList = populateInstallmentsList;
    var fillRemovedInstallmentsList = function (context) {
        var idsToRemove = [];
        var installmentsCount = context.newRecord.getLineCount(constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID);
        for (var line = 0; line < installmentsCount; line++) {
            var isCheckedToRemove = context.newRecord.getSublistValue({
                sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
                line: line,
                fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID
            });
            if (isCheckedToRemove === "T") {
                var tranId = context.newRecord.getSublistValue({
                    sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
                    line: line,
                    fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_TRANID_ID
                });
                var installmentNumber = context.newRecord.getSublistValue({
                    sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
                    line: line,
                    fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_INSTALLMENT_ID
                });
                idsToRemove.push("".concat(tranId, "-").concat(installmentNumber));
            }
        }
        if (idsToRemove.length === 0)
            return;
        var idsToRemoveString = idsToRemove.join("|");
        context.newRecord.setValue({
            fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.RemovedInstallmentAndTransactionIds,
            value: idsToRemoveString
        });
        var removingInstallmentsStatusId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusByScriptId)(cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile);
        if (removingInstallmentsStatusId) {
            context.newRecord.setValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status, value: removingInstallmentsStatusId.id });
        }
        (0, cnabUtilsServerLib_1.queueCnabRemoveInstallmentsFromFileProcessing)();
    };
    exports.fillRemovedInstallmentsList = fillRemovedInstallmentsList;
    function createStatusDetailsField(context) {
        var statusDetailsField = context.form.addField({
            id: STATUS_DETAILS_CUSTPAGE_ID,
            label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_STATUS_DETAILS_LABEL),
            type: serverWidget_1.FieldType.TEXTAREA
        });
        (0, formUtilsLib_1.positionFieldsInOrder)(context.form, cnabDeliveryFile_1.CnabDeliveryFileFields.Status, [STATUS_DETAILS_CUSTPAGE_ID], true);
        statusDetailsField.updateDisplayType({ displayType: serverWidget_1.FieldDisplayType.INLINE });
        statusDetailsField.setHelpText({ help: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_STATUS_DETAILS_HELP) });
        setStatusDetailsDefaultValue(statusDetailsField, context);
    }
    function setStatusDetailsDefaultValue(statusDetailsField, context) {
        var statusScriptId = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Status }));
        statusDetailsField.defaultValue = getStatusDetailsMessage(statusScriptId);
    }
    function getStatusDetailsMessage(status) {
        var _a;
        var statusDetailsMessageMap = (_a = {},
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingGeneration] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_PENDING_GENERATION,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingBankSlips] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_GENERATING_BANKSLIPS,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerated] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_BANKSLIPS_GENERATED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailedPartially] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_PARTIAL_BANKSLIPS_GENERATION_FAILED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.BankSlipsGenerationFailed] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_BANKSLIPS_GENERATION_FAILED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.GeneratingCNABFile] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_GENERATION_FILE,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_PARTIAL_DELIVERY_FILE_GENERATED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PendingCNABFile] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_PENDING_CNAB_FILE,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_GENERATED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_GENERATION_FAILED,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_READY_TO_BE_GENERATED_AGAIN,
            _a[cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.RemovingInstallmentsFromDeliveryFile] = translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_REMOVING_INSTALLMENTS,
            _a);
        return statusDetailsMessageMap[status] ? (0, translator_1.translate)(statusDetailsMessageMap[status]) : "";
    }
    exports.getStatusDetailsMessage = getStatusDetailsMessage;
    var sumFineInterestIfExistInInstallments = function (transactionId, installmentNumber, paymentData) {
        var paymentDataObject = paymentData ? JSON.parse(paymentData) : null;
        if (paymentDataObject) {
            var installmentKey = "".concat(transactionId, "-").concat(installmentNumber);
            var fine = (0, formatLib_1.parseCurrencyValue)(paymentDataObject[installmentKey].fine || 0);
            var interest = (0, formatLib_1.parseCurrencyValue)(paymentDataObject[installmentKey].interest || 0);
            return (0, roundingLib_1.sum)(fine, interest);
        }
        return 0;
    };
    exports.sumFineInterestIfExistInInstallments = sumFineInterestIfExistInInstallments;
    function hideGenerationPurposeWhenIsNotCnab400(context) {
        var standard400Id = (0, cnabDeliveryFileEntity_1.getCnabStandardIdByScriptId)(cnabStandard_1.CnabStandardValues.CNAB400);
        var curentStandardId = Number(context.newRecord.getValue({ fieldId: cnabDeliveryFile_1.CnabDeliveryFileFields.Standard }));
        if (curentStandardId !== standard400Id) {
            (0, formUtilsLib_1.hideFieldsIfExist)(context.form, [cnabDeliveryFile_1.CnabDeliveryFileFields.GenerationPurpose]);
        }
    }
});
