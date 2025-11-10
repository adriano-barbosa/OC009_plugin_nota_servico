/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../lib/external/tslib", "N/ui/message", "N/https", "N/url", "../../translator/translator", "../../const/translationKeys", "../../lib/transactionClientLib", "../../const/constants", "../../types/paymentFileStatus", "../../entity/cnabDeliveryFileEntity", "../../entity/cnabDeliveryFileStatusEntity", "./BannerHandler", "../../types/cnabDeliveryFile", "../../types/cnabDeliveryFileStatus", "../../types/cnabStandard"], function (require, exports, tslib_1, message, https, url, translator_1, translationKeys_1, transactionClientLib_1, constants_1, paymentFileStatus_1, cnabDeliveryFileEntity_1, cnabDeliveryFileStatusEntity_1, BannerHandler_1, cnabDeliveryFile_1, cnabDeliveryFileStatus_1, cnabStandard_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.retryCnabDeliveryFileGeneration = exports.regenerateCnabDeliveryFile = exports.fieldChanged = exports.saveRecord = exports.pageInit = void 0;
    var SS_CNAB_RETRY_FILE_GEN_SCRIPT_ID = "customscript_brl_ss_cnab_retry_file_gen";
    var SS_CNAB_RETRY_FILE_GEN_DEPLOY_ID = "customdeploy_brl_ss_cnab_retry_file_gen";
    function pageInit(context) {
        if (shouldDisplayInstallmentsWarningBanner(context)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.WARNING,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_INSTALLMENTS_CAN_BE_REMOVED_WARNING_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_INSTALLMENTS_CAN_BE_REMOVED_WARNING_MSG)
            });
        }
    }
    exports.pageInit = pageInit;
    function saveRecord(context) {
        return !validateInstallmentsToRemove(context);
    }
    exports.saveRecord = saveRecord;
    function validateInstallmentsToRemove(context) {
        var _a;
        var installmentsSublistCount = context.currentRecord.getLineCount({ sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID });
        for (var i = 0; i < installmentsSublistCount; i++) {
            var checkToRemove = context.currentRecord.getSublistValue({
                fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID,
                line: i,
                sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID
            });
            var status_1 = (_a = String(context.currentRecord.getSublistValue({
                fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_ID_ID,
                line: i,
                sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID
            }))) === null || _a === void 0 ? void 0 : _a.toUpperCase();
            if (checkToRemove && status_1 !== paymentFileStatus_1.PaymentFileStatusValues.Generated && status_1 !== paymentFileStatus_1.PaymentFileStatusValues.Rejected) {
                message
                    .create({
                    type: message.Type.ERROR,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_CS_CNAB_DELIVERY_FILE_CANNOT_REMOVE_INSTALLMENT_BANNER_TITLE),
                    duration: 10000,
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_CS_CNAB_DELIVERY_FILE_CANNOT_REMOVE_INSTALLMENT_BANNER_MSG)
                })
                    .show();
                return true;
            }
        }
        return false;
    }
    function shouldDisplayInstallmentsWarningBanner(context) {
        var cnabStandard = context.currentRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Standard);
        var cnab240StandardId = (0, cnabDeliveryFileEntity_1.getCnabStandardIdByScriptId)(cnabStandard_1.CnabStandardValues.CNAB240).toString();
        var deliveryFileStatus = (0, cnabDeliveryFileStatusEntity_1.getCnabDeliveryFileStatusScriptIdById)(context.currentRecord.getValue(cnabDeliveryFile_1.CnabDeliveryFileFields.Status));
        return (context.mode === "edit" &&
            cnabStandard === cnab240StandardId &&
            [
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.PartialCNABFileGenerated,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerated,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.CNABFileGenerationFailed,
                cnabDeliveryFileStatus_1.CnabDeliveryFileStatusEnum.ReadyToBeGeneratedAgain
            ].indexOf(deliveryFileStatus) > -1);
    }
    function fieldChanged(context) {
        if (context.fieldId !== constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID)
            return;
        var isCheckedToRemove = context.currentRecord.getSublistValue({
            sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
            fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID,
            line: context.line
        });
        var installmentStatusScriptId = context.currentRecord.getSublistValue({
            sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
            fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_STATUS_ID_ID,
            line: context.line
        }).toUpperCase();
        if (isCheckedToRemove && installmentStatusScriptId != paymentFileStatus_1.PaymentFileStatusValues.Generated && installmentStatusScriptId != paymentFileStatus_1.PaymentFileStatusValues.Rejected) {
            context.currentRecord.setCurrentSublistValue({
                sublistId: constants_1.Constants.BRL_CNAB_DLVR_INSTALLMENTS_SUBLIST_ID,
                fieldId: constants_1.Constants.BRL_INSTALLMENTS_SUBLIST_CHECK_TO_REMOVE_ID,
                value: false
            });
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_CANNOT_REMOVE_ALERT_MSG));
        }
    }
    exports.fieldChanged = fieldChanged;
    function regenerateCnabDeliveryFile(context) {
        return tslib_1.__awaiter(this, void 0, void 0, function () {
            var suiteletUrl, error_1;
            return tslib_1.__generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        suiteletUrl = url.resolveScript({
                            scriptId: SS_CNAB_RETRY_FILE_GEN_SCRIPT_ID,
                            deploymentId: SS_CNAB_RETRY_FILE_GEN_DEPLOY_ID
                        });
                        return [4 /*yield*/, https.post.promise({
                                url: suiteletUrl,
                                body: JSON.stringify({
                                    fileLayoutId: context.fileLayoutId,
                                    subsidiaryId: context.subsidiaryId,
                                    startDate: context.startDate,
                                    endDate: context.endDate,
                                    installmentsAndTransactionIds: context.installmentsAndTransactionIds,
                                    bankingInformationId: context.bankingInformationId,
                                    processedFileFolderId: context.processedFileFolderId,
                                    cnabDeliveryFileId: context.cnabDeliveryFileId
                                })
                            })];
                    case 1:
                        _a.sent();
                        (0, transactionClientLib_1.reloadPage)();
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        BannerHandler_1.BannerHandler.getInstance().showBanner({
                            type: message.Type.ERROR,
                            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_GENERATE_AGAIN_ERROR_TITLE),
                            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_UE_CNAB_DELIVERY_FILE_GENERATE_AGAIN_ERROR_MSG, [error_1.message ? error_1.message : JSON.stringify(error_1)]),
                            duration: 10000
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    }
    exports.regenerateCnabDeliveryFile = regenerateCnabDeliveryFile;
    function retryCnabDeliveryFileGeneration(context) {
        return tslib_1.__awaiter(this, void 0, void 0, function () {
            var suiteletUrl, error_2;
            return tslib_1.__generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        suiteletUrl = url.resolveScript({
                            scriptId: SS_CNAB_RETRY_FILE_GEN_SCRIPT_ID,
                            deploymentId: SS_CNAB_RETRY_FILE_GEN_DEPLOY_ID
                        });
                        return [4 /*yield*/, https.post.promise({
                                url: suiteletUrl,
                                body: JSON.stringify({
                                    fileLayoutId: context.fileLayoutId,
                                    subsidiaryId: context.subsidiaryId,
                                    startDate: context.startDate,
                                    endDate: context.endDate,
                                    installmentsAndTransactionIds: context.installmentsAndTransactionIds,
                                    bankingInformationId: context.bankingInformationId,
                                    processedFileFolderId: context.processedFileFolderId,
                                    cnabDeliveryFileId: context.cnabDeliveryFileId
                                })
                            })];
                    case 1:
                        _a.sent();
                        (0, transactionClientLib_1.reloadPage)();
                        return [3 /*break*/, 3];
                    case 2:
                        error_2 = _a.sent();
                        BannerHandler_1.BannerHandler.getInstance().showBanner({
                            type: message.Type.ERROR,
                            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_RETRY_ERROR_TITLE),
                            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_DELIVERY_FILE_RETRY_ERROR_MESSAGE, [error_2.message ? error_2.message : JSON.stringify(error_2)]),
                            duration: 10000
                        });
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        });
    }
    exports.retryCnabDeliveryFileGeneration = retryCnabDeliveryFileGeneration;
});
