/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "N/url", "../../const/translationKeys", "../../entity/transactionEntity", "../../enum/certifiedEDocumentStatusEnum", "../../translator/translator", "../../entity/deliveryJournalEntity", "../../entity/numberVoidingProcessEntity", "../../entity/eDocumentCategoryEntity", "../../entity/subsidiaryEntity", "../../entity/auditTrailEntity", "../../types/auditTrail", "../../types/numberVoidingProcess", "../../types/outboundDelivery"], function (require, exports, url, translationKeys_1, transactionEntity_1, certifiedEDocumentStatusEnum_1, translator_1, deliveryJournalEntity_1, numberVoidingProcessEntity_1, eDocumentCategoryEntity_1, subsidiaryEntity_1, auditTrailEntity_1, auditTrail_1, numberVoidingProcess_1, outboundDelivery_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPdfFileId = exports.getSuccessMessageByOperationTypeExternalId = exports.getECSReturnRecordUrl = exports.notifyOnError = exports.notifyOnReadResponse = exports.notifyOnPostProcessWithEDocRet = exports.notifyOnAddEDocCertReq = exports.ECSOperationTypeEnum = exports.ECSEDocumentCertificationRequestStatusEnum = exports.ECSCertificationEnvironmentEnum = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var ECS_EDOC_CERTIFICATION_RETURN_CUSTOM_RECORD = "customrecord_ecs_edoc_cert_ret";
    var ERR_INVALID_FLD_VALUE = "INVALID_FLD_VALUE";
    var ECSCertificationEnvironmentEnum;
    (function (ECSCertificationEnvironmentEnum) {
        ECSCertificationEnvironmentEnum["Production"] = "1";
        ECSCertificationEnvironmentEnum["Test"] = "2";
        ECSCertificationEnvironmentEnum["Contingency"] = "3";
    })(ECSCertificationEnvironmentEnum = exports.ECSCertificationEnvironmentEnum || (exports.ECSCertificationEnvironmentEnum = {}));
    var ECSEDocumentCertificationRequestStatusEnum;
    (function (ECSEDocumentCertificationRequestStatusEnum) {
        ECSEDocumentCertificationRequestStatusEnum[ECSEDocumentCertificationRequestStatusEnum["Pending"] = 1] = "Pending";
        ECSEDocumentCertificationRequestStatusEnum[ECSEDocumentCertificationRequestStatusEnum["Processing"] = 2] = "Processing";
        ECSEDocumentCertificationRequestStatusEnum[ECSEDocumentCertificationRequestStatusEnum["Completed"] = 3] = "Completed";
        ECSEDocumentCertificationRequestStatusEnum[ECSEDocumentCertificationRequestStatusEnum["Failed"] = 4] = "Failed";
        ECSEDocumentCertificationRequestStatusEnum[ECSEDocumentCertificationRequestStatusEnum["Retrying"] = 5] = "Retrying";
    })(ECSEDocumentCertificationRequestStatusEnum = exports.ECSEDocumentCertificationRequestStatusEnum || (exports.ECSEDocumentCertificationRequestStatusEnum = {}));
    var ECSOperationTypeEnum;
    (function (ECSOperationTypeEnum) {
        ECSOperationTypeEnum["Send E-Document"] = "Send E-Document";
        ECSOperationTypeEnum["Check Status"] = "Check Status";
        ECSOperationTypeEnum["Update"] = "Update";
        ECSOperationTypeEnum["Cancel"] = "Cancel";
        ECSOperationTypeEnum["Void Number"] = "Void Number";
    })(ECSOperationTypeEnum = exports.ECSOperationTypeEnum || (exports.ECSOperationTypeEnum = {}));
    /**
     * Updates source record status when an item is added to message queue on ECS
     * @param {NotifyOnAddEDocumentCertificationRequestContext} context
     */
    var notifyOnAddEDocCertReq = function (context) {
        var updateStatusContext = {
            recordType: context.recordType,
            recordId: context.recordId.toString(),
            status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification,
            returnedInfo: {
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_SENT_FOR_CERT_RETURN_MSG)
            }
        };
        updateStatus(context.recordType, context.category, updateStatusContext);
    };
    exports.notifyOnAddEDocCertReq = notifyOnAddEDocCertReq;
    /**
     * Updates source record status when a certification operation is successfully finished on ECS
     * @param {NotifyOnPostProcessWithEDocumentCertificationReturnContext} context
     */
    var notifyOnPostProcessWithEDocRet = function (context) {
        var updateStatusContext = getPostProcessUpdateStatusContext(context);
        updateStatus(context.recordType, context.category, updateStatusContext);
        if (context.recordType === outboundDelivery_1.OutboundDeliveryCustomTransactionType) {
            try {
                (0, deliveryJournalEntity_1.createOutboundDeliveryJournalTransaction)({
                    transactionId: context.recordId,
                    subsidiaryId: context.subsidiary,
                    transactionType: outboundDelivery_1.OutboundDeliveryCustomTransactionType
                });
            }
            catch (error) {
                var message = void 0;
                if (error.name == ERR_INVALID_FLD_VALUE) {
                    message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_JOURNAL_INVALID_FLD_VALUE_MSG, [(0, subsidiaryEntity_1.getSubsidiaryName)(context.subsidiary)]);
                }
                else {
                    message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.DELIVERY_JOURNAL_COULD_NOT_BE_CREATED_MSG, [error.message]);
                }
                (0, auditTrailEntity_1.addAuditTrail)(context.recordId, message, auditTrail_1.AuditTrailEvents.ReadyForSending);
                throw error;
            }
        }
    };
    exports.notifyOnPostProcessWithEDocRet = notifyOnPostProcessWithEDocRet;
    /**
     * Updates source record status when the tax authority returns an unsuccessful status on an e-document certification on ECS
     * @param {NotifyOnReadResponseContext} context
     */
    var notifyOnReadResponse = function (context) {
        if (context.readResponseResult.success)
            return;
        var updateStatusContext = {
            recordType: context.readResponseContext.recordType,
            recordId: context.readResponseContext.recordId.toString(),
            status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected,
            returnedInfo: {
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_TAX_AUTH_REJECTED_RETURN_MSG, [context.readResponseResult.message])
            }
        };
        updateStatus(context.readResponseContext.recordType, context.readResponseContext.category, updateStatusContext);
    };
    exports.notifyOnReadResponse = notifyOnReadResponse;
    /**
     * Updates source record status when a non-business and non-transient error occurs on an e-document certification on ECS
     * @param {NotifyOnErrorContext} context
     */
    var notifyOnError = function (context) {
        var _a, _b;
        if (isTaxAuthorityBusinessException(context.error.id))
            return;
        if (context.error.isTransient)
            return;
        if (!((_a = context.messageQueueContext) === null || _a === void 0 ? void 0 : _a.recordType) || !((_b = context.messageQueueContext) === null || _b === void 0 ? void 0 : _b.recordId))
            return;
        var updateStatusContext = {
            recordType: context.messageQueueContext.recordType,
            recordId: context.messageQueueContext.recordId.toString(),
            status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected,
            returnedInfo: {
                message: context.error.message
            }
        };
        updateStatus(context.messageQueueContext.recordType, context.messageQueueContext.category, updateStatusContext);
    };
    exports.notifyOnError = notifyOnError;
    /**
     * Call the appropriate method to update e-document status according to record type and e-document category
     * @param {string} recordType The underlying record type that will have its status updated
     * @param {string|number} category The e-document category for the status update
     * @param {UpdateTransactionEDocumentStatusContext} updateStatusContext The status information to be updated within the target record type
     */
    var updateStatus = function (recordType, category, updateStatusContext) {
        if (recordType === numberVoidingProcess_1.NumberVoidingProcessRecordType) {
            (0, numberVoidingProcessEntity_1.updateNumberVoidingProcessStatus)(updateStatusContext);
        }
        else if (category == (0, eDocumentCategoryEntity_1.getGnreCategoryInternalId)()) {
            (0, transactionEntity_1.updateTransactionGnreEDocumentStatus)(updateStatusContext);
        }
        else {
            (0, transactionEntity_1.updateTransactionEDocumentStatus)(updateStatusContext);
        }
    };
    /**
     * Get the update status context according to operation type and e-document category
     * @param {NotifyOnPostProcessWithEDocumentCertificationReturnContext} context The context from notifyOnPostProcessWithEDocRet event.
     * @returns {UpdateTransactionEDocumentStatusContext} The update status context to be used when updating the record or transaction.
     */
    var getPostProcessUpdateStatusContext = function (context) {
        var _a, _b, _c, _d, _e, _f;
        var updateStatusContext = null;
        // TODO: Change to use the recordType == NumberVoidingProcessRecordType
        if (isVoidNumberOperation(context.operationTypeExternalId.toString())) {
            updateStatusContext = {
                recordType: context.recordType,
                recordId: context.recordId.toString(),
                status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided,
                returnedInfo: {
                    message: (0, exports.getSuccessMessageByOperationTypeExternalId)(context.operationTypeExternalId.toString()),
                    // toISOString generates an ISO format datetime string with timezone GMT
                    certificationDate: context.eDocumentCertificationReturn.certificationDate
                        ? context.eDocumentCertificationReturn.certificationDate.toISOString()
                        : new Date().toISOString(),
                    ecsReturnRecordUrl: (0, exports.getECSReturnRecordUrl)(context.eDocumentCertificationReturn.id.toString())
                }
            };
        }
        else if (context.category == (0, eDocumentCategoryEntity_1.getGnreCategoryInternalId)()) {
            updateStatusContext = {
                recordType: context.recordType,
                recordId: context.recordId.toString(),
                status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified,
                returnedInfo: {
                    message: (0, exports.getSuccessMessageByOperationTypeExternalId)(context.operationTypeExternalId.toString()),
                    certificationReturnFileId: ((_a = context.eDocumentCertificationReturn.certificationReturnFileId) === null || _a === void 0 ? void 0 : _a.toString()) || "",
                    pdfFileId: (_c = (_b = context.eDocumentCertificationReturn.additionalInformation) === null || _b === void 0 ? void 0 : _b.gnrePaymentSlipPdfFileId) === null || _c === void 0 ? void 0 : _c.toString(),
                    ecsReturnRecordUrl: (0, exports.getECSReturnRecordUrl)(context.eDocumentCertificationReturn.id.toString())
                }
            };
        }
        else {
            updateStatusContext = {
                recordType: context.recordType,
                recordId: context.recordId.toString(),
                status: certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified,
                returnedInfo: {
                    message: (0, exports.getSuccessMessageByOperationTypeExternalId)((_d = context.operationTypeExternalId) === null || _d === void 0 ? void 0 : _d.toString()),
                    certifiedDocumentSeries: context.eDocumentCertificationReturn.documentSeries || "",
                    certifiedDocumentNumber: ((_e = context.eDocumentCertificationReturn.certifiedDocumentNumber) === null || _e === void 0 ? void 0 : _e.toString()) || "",
                    // toISOString generates an ISO format datetime string with timezone GMT
                    certificationDate: context.eDocumentCertificationReturn.certificationDate
                        ? context.eDocumentCertificationReturn.certificationDate.toISOString()
                        : new Date().toISOString(),
                    accessKey: context.eDocumentCertificationReturn.documentAccessKey || "",
                    certificationProtocol: context.eDocumentCertificationReturn.certificationProtocol || "",
                    certificationReturnFileId: ((_f = context.eDocumentCertificationReturn.certificationReturnFileId) === null || _f === void 0 ? void 0 : _f.toString()) || "",
                    certifiedDocumentViewUrl: context.eDocumentCertificationReturn.additionalInformation
                        ? context.eDocumentCertificationReturn.additionalInformation.viewEDocumentUrl
                        : "",
                    ecsReturnRecordUrl: (0, exports.getECSReturnRecordUrl)(context.eDocumentCertificationReturn.id.toString()),
                    pdfFileId: (0, exports.getPdfFileId)(context.pdfFileIds)
                }
            };
        }
        return updateStatusContext;
    };
    /**
     * Gets the ECS E-Document Certification Return record URL
     * @param {string} id The ID of the ECS E-Document Certification Return record
     * @returns {string | null} The URL for the ECS E-Document Certification Return record
     */
    var getECSReturnRecordUrl = function (id) {
        if (!id)
            return null;
        return url.resolveRecord({
            recordType: ECS_EDOC_CERTIFICATION_RETURN_CUSTOM_RECORD,
            recordId: id,
            isEditMode: false
        });
    };
    exports.getECSReturnRecordUrl = getECSReturnRecordUrl;
    /**
     * Checks if the operation type is a void number operation
     * @param {string} operationTypeExternalId The external ID of the operation type
     * @returns {boolean}
     */
    var isVoidNumberOperation = function (operationTypeExternalId) {
        return operationTypeExternalId == ECSOperationTypeEnum["Void Number"];
    };
    /**
     * Checks if the error is a tax authority business exception based on given error ID
     * @param {string} errorId The error ID
     * @returns {boolean}
     */
    var isTaxAuthorityBusinessException = function (errorId) {
        return errorId === "MESSAGE_QUEUE_SERVICE_TAX_AUTH_PLUGIN_READ_RESPONSE_BUSINESS_EXCEPTION";
    };
    /**
     * Returns the success message for the given operation
     * @param operationTypeExternalId The external ID of the operation type
     * @returns {string}
     */
    var getSuccessMessageByOperationTypeExternalId = function (operationTypeExternalId) {
        var _a;
        var operationType = operationTypeExternalId;
        var map = (_a = {},
            _a[ECSOperationTypeEnum["Send E-Document"]] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_CERTIFIED_RETURN_MSG),
            _a[ECSOperationTypeEnum["Update"]] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_UPDATED_RETURN_MSG),
            _a[ECSOperationTypeEnum["Cancel"]] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_CANCELED_RETURN_MSG),
            _a[ECSOperationTypeEnum["Void Number"]] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_VOIDED_RETURN_MSG),
            _a);
        var successMessage = map[operationType];
        if (!successMessage)
            return null;
        return successMessage;
    };
    exports.getSuccessMessageByOperationTypeExternalId = getSuccessMessageByOperationTypeExternalId;
    /**
     * Returns the File Id generated by BTA SuiteApp
     * @param pdfFileIds Array of returned files
     * @returns {string}
     */
    var getPdfFileId = function (pdfFileIds) {
        return pdfFileIds && pdfFileIds.length > 0 ? pdfFileIds[0].fileId.toString() : null;
    };
    exports.getPdfFileId = getPdfFileId;
});
