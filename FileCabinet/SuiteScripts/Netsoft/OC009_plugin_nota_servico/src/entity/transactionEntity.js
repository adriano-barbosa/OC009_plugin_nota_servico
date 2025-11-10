/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "N/runtime", "../lib/eiStatusUpdateAPILib", "../const/translationKeys", "../dao/transactionDAO", "../enum/certifiedEDocumentStatusEnum", "../error/customError", "../lib/datetimeLib", "../lib/pdfGenerationLib", "../lib/validationLib", "../translator/translator", "./eDocumentCategoryEntity", "../lib/clientCacheLib", "./auditTrailEntity", "../const/constants", "./cnabDeliveryFileEntity", "./bankGlSubaccountEntity", "../dao/eDocumentCancellationDAO", "../dao/goodsReturnDAO", "../types/correctionLetter", "../types/eDocumentCancellation", "../types/goodsReturn", "../dao/auditTrailDAO", "../dao/dao", "../types/auditTrail", "../types/cancellationJournal", "../types/eDocumentCategory", "../types/importBill", "../types/inboundDelivery", "../types/outboundDelivery", "../types/vendorCredit", "../types/transaction", "./goodsReturnEntity"], function (require, exports, log, runtime, eiStatusUpdateAPILib_1, translationKeys_1, transactionDAO_1, certifiedEDocumentStatusEnum_1, customError_1, datetimeLib_1, pdfGenerationLib_1, validationLib_1, translator_1, eDocumentCategoryEntity_1, clientCacheLib_1, auditTrailEntity_1, constants_1, cnabDeliveryFileEntity_1, bankGlSubaccountEntity_1, eDocumentCancellationDAO_1, goodsReturnDAO_1, correctionLetter_1, eDocumentCancellation_1, goodsReturn_1, auditTrailDAO_1, dao_1, auditTrail_1, cancellationJournal_1, eDocumentCategory_1, importBill_1, inboundDelivery_1, outboundDelivery_1, vendorCredit_1, transaction_1, goodsReturnEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionsDataForBankingIntegration = exports.getPaymentFileStatusByTransactionIdAndInstallment = exports.updateTransactionInstallmentFields = exports.getCentralizedPaymentBankNameAndGLAccount = exports.isCentralizedPaymentTransaction = exports.getTransactionPaymentData = exports.updateCsrfIrrfPjWithheldAmount = exports.getItemsQuantityFromVendorBillByVendorReturnAuth = exports.getAcccessKeyFromTransaction = exports.getBillableByTransactionLine = exports.hasTransactionWithAccessKey = exports.getTransactionAmountRemaining = exports.getEntityIdByTransactionId = exports.updateCnabPaymentFields = exports.getTransactionRecordType = exports.transactionHasGnreTaxes = exports.isTransactionVoided = exports.getTransactionEDocNumbersToVoid = exports.assignNewNumber = exports.getAfrmmExpenseAmount = exports.shouldUpdateTransactionStatus = exports.getTermByTransactionId = exports.setTransactionEIStatusFields = exports.getTransactionEDocumentFileIds = exports.hasNotCanceledGoodsReturn = exports.hasEDocumentCancellation = exports.setTransactionGnreEDocumentStatusFields = exports.getTransactionEDocumentStatusFields = exports.getTransactionEITemplate = exports.getTransactionEDocumentCategory = exports.getEDocumentStatusAndCategory = exports.getGnreEDocumentStatus = exports.getEDocumentStatus = exports.updateTransactionGnreEDocumentStatus = exports.updateTransactionEDocumentStatus = exports.updateCancellationSourceTransactionEDocumentFields = exports.getGnreCustomDataSourceFields = exports.getTransactionCustomDataSourceFields = exports.updateTransactionPdfFile = exports.updateBulkNumber = void 0;
    var getTransactionRecordTypeByIdCache = new clientCacheLib_1.ClientCache();
    var getEntityIdByTransactionIdCache = new clientCacheLib_1.ClientCache();
    var getTransactionPaymentDataCache = new clientCacheLib_1.ClientCache();
    var updateBulkNumber = function (recordId, subsidiaryId) {
        try {
            var bulkNumber = (0, transactionDAO_1.incrementEDocBulkNumberEcsAPI)({ subsidiaryId: subsidiaryId, category: "Service" });
            if (bulkNumber) {
                (0, transactionDAO_1.setInvoiceBulkNumber)(recordId, bulkNumber);
            }
        }
        catch (err) {
            log.error("Error ocurred on updateBulkNumber", err);
        }
    };
    exports.updateBulkNumber = updateBulkNumber;
    var updateTransactionPdfFile = function (transactionId, transactionType, fileId) {
        (0, transactionDAO_1.setTransactionPdfFileField)(transactionId, transactionType, fileId);
    };
    exports.updateTransactionPdfFile = updateTransactionPdfFile;
    var getTransactionCustomDataSourceFields = function (transactionId, transactionType) {
        return (0, transactionDAO_1.queryTransactionCustomDataSourceFieldsSuiteQL)(transactionId, transactionType);
    };
    exports.getTransactionCustomDataSourceFields = getTransactionCustomDataSourceFields;
    var getGnreCustomDataSourceFields = function (transactionId) {
        return (0, transactionDAO_1.queryGnreCustomDataSourceFields)(transactionId);
    };
    exports.getGnreCustomDataSourceFields = getGnreCustomDataSourceFields;
    var updateCancellationSourceTransactionEDocumentFields = function (context, pdfFileId) {
        var sourceRecordData = (0, transactionDAO_1.querySourceTransactionData)(context.recordId);
        if (!sourceRecordData.transactionId)
            return null;
        var cancellationDate = (0, datetimeLib_1.parseISODatetime)(context.returnedInfo.certificationDate);
        if (sourceRecordData.recordType === goodsReturn_1.GoodsReturnCustomTransactionType) {
            (0, goodsReturnEntity_1.removeAppliedTransactions)(sourceRecordData.transactionId);
        }
        (0, transactionDAO_1.setCanceledTransactionEDocumentFields)(sourceRecordData.recordType, sourceRecordData.transactionId, cancellationDate, pdfFileId);
    };
    exports.updateCancellationSourceTransactionEDocumentFields = updateCancellationSourceTransactionEDocumentFields;
    function updateTransactionEDocumentStatus(context) {
        checkUpdateTransactionEDocumentStatusContext(context);
        var status = context.status;
        var pdfFileId = Number(context.returnedInfo.pdfFileId || null);
        try {
            var fieldValuesToUpdate = getTransactionEDocumentStatusFields(context);
            if ((context.recordType == eDocumentCancellation_1.EDocumentCancellationCustomTransactionType || context.recordType == cancellationJournal_1.CancellationJournalTransactionType) &&
                status == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified) {
                (0, exports.updateCancellationSourceTransactionEDocumentFields)(context, pdfFileId);
            }
            try {
                if (!pdfFileId && (status == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified || status == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled)) {
                    pdfFileId = (0, pdfGenerationLib_1.generatePdf)(Number(context.recordId), context.recordType, context.returnedInfo, context.status);
                }
                if (pdfFileId) {
                    fieldValuesToUpdate.push({
                        id: transaction_1.TransactionFields.EDocumentPdfFile,
                        value: pdfFileId
                    });
                }
            }
            catch (e) {
                (0, auditTrailEntity_1.addAuditTrail)(context.recordId, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_PDF_GENERATION_FAILED_AUDIT_LOG, [e.message]));
            }
            if (context.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification || context.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted) {
                var recordWrapper = new dao_1.RecordWrapper(context.recordType);
                recordWrapper.submitFields(context.recordId, fieldValuesToUpdate);
            }
            (0, exports.setTransactionEIStatusFields)({
                recordType: context.recordType,
                recordId: context.recordId,
                status: status,
                certificationReturnFileId: context.returnedInfo.certificationReturnFileId,
                pdfFileId: pdfFileId > 0 ? pdfFileId === null || pdfFileId === void 0 ? void 0 : pdfFileId.toString() : null,
                fieldsToUpdate: fieldValuesToUpdate
            });
        }
        catch (err) {
            var exception = void 0;
            switch (err === null || err === void 0 ? void 0 : err.name) {
                case "RCRD_DSNT_EXIST":
                    exception = new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_RECORD_NOT_FOUND", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_RECORD_NOT_FOUND, [context.recordId, context.recordType]));
                    break;
                case "INVALID_KEY_OR_REF":
                    exception = new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_INVALID_CERT_RETURN_FILE_ID", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_INVALID_CERT_RETURN_FILE_ID));
                    break;
                default:
                    exception = new customError_1.CustomError(err.name, (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_CERT_STATUS_COULD_NOT_BE_UPDATE_MSG, [err.message]));
                    break;
            }
            (0, auditTrailEntity_1.addAuditTrail)(context.recordId, exception.message);
            throw exception;
        }
    }
    exports.updateTransactionEDocumentStatus = updateTransactionEDocumentStatus;
    function updateTransactionGnreEDocumentStatus(context) {
        try {
            setTransactionGnreEDocumentStatusFields(context);
        }
        catch (err) {
            switch (err === null || err === void 0 ? void 0 : err.name) {
                case "RCRD_DSNT_EXIST":
                    throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_RECORD_NOT_FOUND", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_RECORD_NOT_FOUND, [context.recordId, context.recordType]));
                case "INVALID_KEY_OR_REF":
                    throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_INVALID_CERT_RETURN_FILE_ID", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_INVALID_CERT_RETURN_FILE_ID));
                default:
                    throw err;
            }
        }
    }
    exports.updateTransactionGnreEDocumentStatus = updateTransactionGnreEDocumentStatus;
    /**
     * Gets e-document status from a given transaction
     * @param {string|number} transactionId
     * @returns {CertifiedEDocumentStatusEnum|null}
     */
    function getEDocumentStatus(transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryTransactionEDocumentStatus)(transactionId);
    }
    exports.getEDocumentStatus = getEDocumentStatus;
    /**
     * Gets GNRE e-document status from a given transaction
     * @param {string|number} transactionId
     * @returns {CertifiedEDocumentStatusEnum|null}
     */
    function getGnreEDocumentStatus(transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryTransactionGnreEDocumentStatus)(transactionId);
    }
    exports.getGnreEDocumentStatus = getGnreEDocumentStatus;
    /**
     * Gets e-document status and e-document category from a given transaction
     * @param {string|number} transactionId
     * @returns {EDocumentStatusCategory|null}
     */
    function getEDocumentStatusAndCategory(transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryTransactionEDocumentStatusAndCategory)(transactionId);
    }
    exports.getEDocumentStatusAndCategory = getEDocumentStatusAndCategory;
    /**
     * Gets e-document category from a given transaction
     * @param {string|number} transactionId
     * @returns {TransactionEDocumentCategory|null}
     */
    function getTransactionEDocumentCategory(transactionId) {
        if (!transactionId)
            return null;
        var eDocumentCategory = (0, transactionDAO_1.queryTransactionEDocumentCategory)(transactionId);
        log.debug("getTransactionEDocumentCategory eDocumentStatusCategory", JSON.stringify(eDocumentCategory));
        if (!(eDocumentCategory === null || eDocumentCategory === void 0 ? void 0 : eDocumentCategory.categoryId) && isCorrectionLetterOrGoodsReturn(eDocumentCategory === null || eDocumentCategory === void 0 ? void 0 : eDocumentCategory.transactionType)) {
            eDocumentCategory.categoryId = (0, eDocumentCategoryEntity_1.getEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods).id;
            eDocumentCategory.categoryExternalId = eDocumentCategory_1.EDocumentCategoryExternalId.Goods;
        }
        return eDocumentCategory;
    }
    exports.getTransactionEDocumentCategory = getTransactionEDocumentCategory;
    /**
     * Gets the e-document template assigned to the given transaction
     * @param {string|number} transactionId
     * @returns {number|null}
     */
    function getTransactionEITemplate(transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryTransactionEITemplate)(transactionId);
    }
    exports.getTransactionEITemplate = getTransactionEITemplate;
    function getTransactionEDocumentStatusFields(context) {
        var setTransactionContext = {
            recordId: context.recordId,
            recordType: context.recordType,
            status: context.status,
            returnedInfo: {
                message: context.returnedInfo.message,
                certifiedDocumentSeries: context.returnedInfo.certifiedDocumentSeries,
                certifiedDocumentNumber: context.returnedInfo.certifiedDocumentNumber,
                accessKey: context.returnedInfo.accessKey,
                certificationProtocol: context.returnedInfo.certificationProtocol,
                certifiedDocumentViewUrl: context.returnedInfo.certifiedDocumentViewUrl,
                certificationReturnFileId: context.returnedInfo.certificationReturnFileId,
                certificationDate: (0, datetimeLib_1.parseISODatetime)(context.returnedInfo.certificationDate),
                cancellationDate: (0, datetimeLib_1.parseISODatetime)(context.returnedInfo.cancellationDate),
                ecsReturnRecordUrl: context.returnedInfo.ecsReturnRecordUrl
            }
        };
        var transactionFieldsToUpdate = [];
        if (setTransactionContext.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified) {
            transactionFieldsToUpdate = (0, transactionDAO_1.getCertifiedTransactionEDocumentStatusFields)(setTransactionContext);
        }
        else {
            transactionFieldsToUpdate = (0, transactionDAO_1.getDefaultTransactionEDocumentStatusFields)(setTransactionContext, (0, exports.shouldUpdateTransactionStatus)(setTransactionContext.recordType, setTransactionContext.status));
        }
        return transactionFieldsToUpdate;
    }
    exports.getTransactionEDocumentStatusFields = getTransactionEDocumentStatusFields;
    function setTransactionGnreEDocumentStatusFields(context) {
        var setTransactionContext = {
            recordId: context.recordId,
            recordType: context.recordType,
            status: context.status,
            returnedInfo: {
                message: context.returnedInfo.message,
                certificationReturnFileId: context.returnedInfo.certificationReturnFileId,
                ecsReturnRecordUrl: context.returnedInfo.ecsReturnRecordUrl,
                pdfFileId: context.returnedInfo.pdfFileId
            }
        };
        if (setTransactionContext.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified) {
            (0, transactionDAO_1.setCertifiedGnreEDocumentStatusFields)(setTransactionContext);
        }
        else {
            (0, transactionDAO_1.setDefaultGnreEDocumentStatusFields)(setTransactionContext);
        }
    }
    exports.setTransactionGnreEDocumentStatusFields = setTransactionGnreEDocumentStatusFields;
    function checkUpdateTransactionEDocumentStatusContext(context) {
        var _a, _b, _c;
        var ACCEPTED_RECORD_TYPES = [
            transaction_1.InvoiceRecordType,
            eDocumentCancellation_1.EDocumentCancellationCustomTransactionType,
            cancellationJournal_1.CancellationJournalTransactionType,
            correctionLetter_1.CorrectionLetterCustomTransactionType,
            goodsReturn_1.GoodsReturnCustomTransactionType,
            outboundDelivery_1.OutboundDeliveryCustomTransactionType,
            inboundDelivery_1.InboundDeliveryCustomTransactionType,
            inboundDelivery_1.InboundDeliveryCreditCustomTransactionType,
            importBill_1.ImportBillTransactionType,
            vendorCredit_1.VendorCreditRecordType,
            transaction_1.TransactionTypes.CashSale
        ];
        if (!context) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_IS_REQUIRED));
        }
        if (!((_a = context.recordType) === null || _a === void 0 ? void 0 : _a.trim())) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_TYPE_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_TYPE_IS_REQUIRED));
        }
        if (!(0, validationLib_1.checkValueIsAccepted)(context.recordType, ACCEPTED_RECORD_TYPES)) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_TYPE_VALUE_IS_NOT_ACCEPTED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_TYPE_VALUE_IS_NOT_ACCEPTED));
        }
        if (!((_b = context.recordId) === null || _b === void 0 ? void 0 : _b.trim())) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_ID_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_RECORD_ID_IS_REQUIRED));
        }
        if (!context.status) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_STATUS_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_STATUS_IS_REQUIRED));
        }
        if (!((_c = context.returnedInfo.message) === null || _c === void 0 ? void 0 : _c.trim())) {
            throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_RETURNED_MESSAGE_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_RETURNED_MESSAGE_IS_REQUIRED));
        }
        validateFieldsWhenCertifiedStatus(context);
    }
    function validateFieldsWhenCertifiedStatus(context) {
        var _a, _b;
        if (context.status == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified) {
            if (context.recordType == transaction_1.InvoiceRecordType) {
                if (!((_a = context.returnedInfo.certifiedDocumentNumber) === null || _a === void 0 ? void 0 : _a.trim())) {
                    throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_DOCUMENT_NUMBER_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_DOCUMENT_NUMBER_IS_REQUIRED));
                }
            }
            if (!((_b = context.returnedInfo.certificationDate) === null || _b === void 0 ? void 0 : _b.trim())) {
                throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_CERT_DATE_IS_REQUIRED", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_CERT_DATE_IS_REQUIRED));
            }
            if (!(0, datetimeLib_1.isDateValid)(context.returnedInfo.certificationDate)) {
                throw new customError_1.CustomError("TRANS_UPD_EDOC_STATUS_CONTEXT_CERT_DATE_INVALID_FORMAT", (0, translator_1.translate)(translationKeys_1.TranslationKeys.TRANS_UPD_EDOC_STATUS_CONTEXT_CERT_DATE_INVALID_FORMAT));
            }
        }
    }
    /**
     * Verifies if an invoice has an associated E-Document Cancellation
     *
     * @param {string} invoiceId The invoice ID
     * @return {Boolean} true if invoice has associated E-Document Cancellation, false otherwise
     */
    var hasEDocumentCancellation = function (invoiceId) {
        var invoiceIds = (0, eDocumentCancellationDAO_1.queryCancellationByInvoiceId)(invoiceId);
        return invoiceIds && invoiceIds.length > 0;
    };
    exports.hasEDocumentCancellation = hasEDocumentCancellation;
    /**
     * Verifies if an invoice has a non-canceled associated Goods Return
     *
     * @param {string} invoiceId The invoice ID
     * @return {Boolean} true if invoice has associated Goods Return, false otherwise
     */
    var hasNotCanceledGoodsReturn = function (invoiceId) {
        var invoiceIds = (0, goodsReturnDAO_1.queryNotCanceledGoodsReturnByInvoiceId)(invoiceId);
        return invoiceIds && invoiceIds.length > 0;
    };
    exports.hasNotCanceledGoodsReturn = hasNotCanceledGoodsReturn;
    /**
     * Fetches the IDs from the given transaction certified e-document XML and PDF files
     * @param {string} transactionId The transaction ID from which the certified e-document files are being fetched
     * @returns {string[]} An array containing the e-document files IDs
     */
    var getTransactionEDocumentFileIds = function (transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryTransactionEDocumentFileIds)(transactionId);
    };
    exports.getTransactionEDocumentFileIds = getTransactionEDocumentFileIds;
    /**
     * Updates the EI Status Fields for the transaction
     * @param {UpdateTransactionEIStatusContext} context
     * @param {string} context.recordType The transaction type
     * @param {string} context.recordId The transaction internal ID
     * @param {string} context.certificationReturnFileId The certification return file ID in the file cabinet (if exists)
     * @param {string} context.pdfFileId The generated pdf file ID in the file cabinet (if exists)
     */
    var setTransactionEIStatusFields = function (context) {
        if (context.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.SentForCertification || context.status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
            return;
        var eiStatus = getEIStatusByEDocumentStatusAndMessage(context.status);
        context.fieldsToUpdate.push({ id: transaction_1.TransactionEIFields.CertifiedEDocument, value: context.certificationReturnFileId });
        context.fieldsToUpdate.push({ id: transaction_1.TransactionEIFields.GeneratedPdfDocument, value: context.pdfFileId });
        context.fieldsToUpdate.push({ id: transaction_1.TransactionEIFields.Status, value: eiStatus.status });
        var recordWrapper = new dao_1.RecordWrapper(context.recordType);
        recordWrapper.submitFields(context.recordId, context.fieldsToUpdate);
        (0, eiStatusUpdateAPILib_1.updateTransactionEIStatus)({
            transactionId: context.recordId,
            transactionType: context.recordType,
            eDocStatus: eiStatus.status,
            eventType: eiStatus.status,
            details: eiStatus.message,
            isUpdateFields: false
        });
    };
    exports.setTransactionEIStatusFields = setTransactionEIStatusFields;
    var getTermByTransactionId = function (transactionId) {
        return (0, transactionDAO_1.queryTermByTransactionId)(transactionId);
    };
    exports.getTermByTransactionId = getTermByTransactionId;
    var getEIStatusByEDocumentStatusAndMessage = function (eDocumentStatus) {
        var _a, _b;
        var statusMap = (_a = {},
            _a[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = eiStatusUpdateAPILib_1.EIStatusEnum.READY_FOR_SENDING,
            _a[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = eiStatusUpdateAPILib_1.EIStatusEnum.READY_FOR_SENDING,
            _a[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = eiStatusUpdateAPILib_1.EIStatusEnum.CERTIFICATION_DATA_ERROR,
            _a[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided] = eiStatusUpdateAPILib_1.EIStatusEnum.READY_FOR_SENDING,
            _a);
        var messageMap = (_b = {},
            _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.UPDATE_EI_STATUS_MESSAGE_CERTIFIED),
            _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.UPDATE_EI_STATUS_MESSAGE_CANCELED),
            _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.UPDATE_EI_STATUS_MESSAGE_REJECTED),
            _b[certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Voided] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.UPDATE_EI_STATUS_MESSAGE_VOIDED),
            _b);
        var result = {
            status: statusMap[eDocumentStatus],
            message: messageMap[eDocumentStatus]
        };
        return result.status ? result : null;
    };
    var shouldUpdateTransactionStatus = function (recordType, status) {
        return (recordType === goodsReturn_1.GoodsReturnCustomTransactionType ||
            recordType === outboundDelivery_1.OutboundDeliveryCustomTransactionType ||
            recordType === inboundDelivery_1.InboundDeliveryCustomTransactionType ||
            recordType === inboundDelivery_1.InboundDeliveryCreditCustomTransactionType ||
            recordType === correctionLetter_1.CorrectionLetterCustomTransactionType ||
            recordType === cancellationJournal_1.CancellationJournalTransactionType ||
            recordType === importBill_1.ImportBillTransactionType ||
            (status === certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected && recordType === eDocumentCancellation_1.EDocumentCancellationCustomTransactionType));
    };
    exports.shouldUpdateTransactionStatus = shouldUpdateTransactionStatus;
    var isCorrectionLetterOrGoodsReturn = function (transactionType) {
        return transactionType === correctionLetter_1.CorrectionLetterCustomTransactionType || transactionType === goodsReturn_1.GoodsReturnCustomTransactionType;
    };
    var getAfrmmExpenseAmount = function (transactionId) {
        return (0, transactionDAO_1.queryAfrmmExpenseAmount)(transactionId);
    };
    exports.getAfrmmExpenseAmount = getAfrmmExpenseAmount;
    var assignNewNumber = function (transactionId, seriesId, currentNumber, transactionType) {
        var newNumber = (0, transactionDAO_1.incrementSeriesDocumentNumberEcsAPI)({ seriesId: seriesId });
        var certifiedEDocumentStatus = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId);
        var auditTrailEvents = new dao_1.CustomListWrapper(auditTrail_1.AuditTrailEventsCustomList);
        var transactionNotStartedStatus = (0, transactionDAO_1.getTransactionStatusFromEDocumentStatus)(transactionType, certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
        var fieldValue = [
            {
                id: transaction_1.TransactionFields.CertifiedDocumentNumber,
                value: newNumber.toFixed()
            },
            {
                id: transaction_1.TransactionFields.EDocumentStatus,
                value: certifiedEDocumentStatus.getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
            },
            {
                id: transaction_1.TransactionFields.EDocumentReturnMessage,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
            },
            {
                id: transaction_1.TransactionEIFields.Status,
                value: eiStatusUpdateAPILib_1.EIStatusEnum.FOR_GENERATION
            }
        ];
        if (transactionNotStartedStatus !== null) {
            fieldValue.push({
                id: transaction_1.TransactionFields.TransactionStatus,
                value: transactionNotStartedStatus
            });
        }
        (0, transactionDAO_1.assignNewNumberSubmitFields)(fieldValue, transactionId, transactionType);
        var auditTrailFields = [
            { id: auditTrail_1.AuditTrailFields.Transaction, value: transactionId },
            {
                id: auditTrail_1.AuditTrailFields.Event,
                value: auditTrailEvents.getCustomListOptionId(auditTrail_1.AuditTrailEvents.TaggedForGeneration)
            },
            { id: auditTrail_1.AuditTrailFields.Owner, value: runtime.getCurrentUser().id },
            {
                id: auditTrail_1.AuditTrailFields.Details,
                value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_AUDIT_TRAIL_MSG, [newNumber.toString(), currentNumber.toString()])
            }
        ];
        (0, auditTrailDAO_1.createAuditTrail)(auditTrailFields);
    };
    exports.assignNewNumber = assignNewNumber;
    function getTransactionEDocNumbersToVoid(options) {
        return (0, transactionDAO_1.queryTransactionEDocNumbersToVoid)(options);
    }
    exports.getTransactionEDocNumbersToVoid = getTransactionEDocNumbersToVoid;
    function isTransactionVoided(transactionId) {
        return (0, transactionDAO_1.queryTransactionVoided)(transactionId);
    }
    exports.isTransactionVoided = isTransactionVoided;
    function transactionHasGnreTaxes(transactionId) {
        return (0, transactionDAO_1.queryTransactionHasGnreTaxes)(transactionId);
    }
    exports.transactionHasGnreTaxes = transactionHasGnreTaxes;
    function getTransactionRecordType(transactionId) {
        if (!transactionId) {
            return null;
        }
        return getTransactionRecordTypeByIdCache.get({
            key: transactionId.toString(),
            loader: function () { return (0, transactionDAO_1.queryTransactionRecordType)(transactionId); }
        });
    }
    exports.getTransactionRecordType = getTransactionRecordType;
    var updateCnabPaymentFields = function (recordId, cnabPaymentFields) {
        (0, transactionDAO_1.setCnabPaymentFields)(recordId, cnabPaymentFields);
    };
    exports.updateCnabPaymentFields = updateCnabPaymentFields;
    function getEntityIdByTransactionId(transactionId) {
        if (!transactionId) {
            return null;
        }
        return getEntityIdByTransactionIdCache.get({
            key: transactionId.toString(),
            loader: function () { return (0, transactionDAO_1.queryEntityIdByTransactionId)(transactionId); }
        });
    }
    exports.getEntityIdByTransactionId = getEntityIdByTransactionId;
    function getTransactionAmountRemaining(transactionId) {
        return (0, transactionDAO_1.searchTransactionAmountRemaining)(transactionId);
    }
    exports.getTransactionAmountRemaining = getTransactionAmountRemaining;
    var hasTransactionWithAccessKey = function (transactionId, accessKey, filterOutbound, filterCancellation) {
        if (filterOutbound === void 0) { filterOutbound = false; }
        if (filterCancellation === void 0) { filterCancellation = false; }
        if (!accessKey)
            return false;
        var transactionCount = (0, transactionDAO_1.queryTransactionWithAccessKey)(transactionId, accessKey, filterOutbound, filterCancellation);
        return transactionCount > 0;
    };
    exports.hasTransactionWithAccessKey = hasTransactionWithAccessKey;
    var getBillableByTransactionLine = function (transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryBillableByTransactionLine)(transactionId);
    };
    exports.getBillableByTransactionLine = getBillableByTransactionLine;
    var getAcccessKeyFromTransaction = function (transactionId) {
        if (!transactionId)
            return null;
        return (0, transactionDAO_1.queryAcccessKeyFromTransaction)(transactionId);
    };
    exports.getAcccessKeyFromTransaction = getAcccessKeyFromTransaction;
    var getItemsQuantityFromVendorBillByVendorReturnAuth = function (vendorReturnAuthId) {
        if (!vendorReturnAuthId)
            return {};
        return (0, transactionDAO_1.queryItemsQuantityFromVendorBillByVendorReturnAuth)(vendorReturnAuthId);
    };
    exports.getItemsQuantityFromVendorBillByVendorReturnAuth = getItemsQuantityFromVendorBillByVendorReturnAuth;
    var updateCsrfIrrfPjWithheldAmount = function (transactionId, transactionType, withheldIrrfPJAmount, withheldCsrfAmount) {
        (0, transactionDAO_1.setCsrfIrrfPjWithheldAmount)(transactionId, transactionType, withheldIrrfPJAmount, withheldCsrfAmount);
    };
    exports.updateCsrfIrrfPjWithheldAmount = updateCsrfIrrfPjWithheldAmount;
    var getTransactionPaymentData = function (transactionId, installmentNumber) {
        if (!transactionId)
            return null;
        return getTransactionPaymentDataCache.get({
            key: "".concat(transactionId.toString(), "-").concat(installmentNumber.toString()),
            loader: function () { return (0, transactionDAO_1.searchTransactionPaymentData)(transactionId, installmentNumber); }
        });
    };
    exports.getTransactionPaymentData = getTransactionPaymentData;
    var isCentralizedPaymentTransaction = function (transactionId, installmentNumber) {
        var transactionPaymentData = (0, exports.getTransactionPaymentData)(transactionId, installmentNumber);
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(String(transactionPaymentData.cnabDeliveryFile));
        return transactionPaymentData.subsidiaryId !== cnabDeliveryFile.subsidiary;
    };
    exports.isCentralizedPaymentTransaction = isCentralizedPaymentTransaction;
    var getCentralizedPaymentBankNameAndGLAccount = function (transactionId, installmentNumber) {
        var transactionPaymentData = (0, exports.getTransactionPaymentData)(transactionId, installmentNumber);
        var bankGlSubaccount = (0, bankGlSubaccountEntity_1.getBankGlSubaccountByCnabDeliveryFileId)(transactionPaymentData.cnabDeliveryFile, transactionPaymentData.subsidiaryId);
        return {
            bankInfoName: bankGlSubaccount === null || bankGlSubaccount === void 0 ? void 0 : bankGlSubaccount.bankingInformationName,
            glAccountId: bankGlSubaccount === null || bankGlSubaccount === void 0 ? void 0 : bankGlSubaccount.account,
            subsidiaryName: transactionPaymentData.subsidiaryName
        };
    };
    exports.getCentralizedPaymentBankNameAndGLAccount = getCentralizedPaymentBankNameAndGLAccount;
    function updateTransactionInstallmentFields(transactionId, installmentFields) {
        if (installmentFields.length === 0) {
            return;
        }
        var recordType = getTransactionRecordType(transactionId);
        for (var i = 0; i < constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS; i++) {
            try {
                log.debug("Update transaction ".concat(transactionId, " fields attempt"), i + 1);
                (0, transactionDAO_1.setTransactionInstallmentFields)(transactionId, recordType, installmentFields);
                break;
            }
            catch (e) {
                if (shouldThrowError(i, e.name)) {
                    log.error("Error on updateTransactionInstallmentFields", JSON.stringify(e));
                    throw e;
                }
            }
        }
    }
    exports.updateTransactionInstallmentFields = updateTransactionInstallmentFields;
    function shouldThrowError(i, exceptionName) {
        return i + 1 === constants_1.Constants.CNAB_UPDATE_INSTALLMENT_FIELDS_MAX_ATTEMPTS || exceptionName !== constants_1.Constants.RCRD_HAS_BEEN_CHANGED_ERROR;
    }
    function getPaymentFileStatusByTransactionIdAndInstallment(transactionId, installment) {
        return (0, transactionDAO_1.queryPaymentFileStatusByTransactionIdAndInstallment)(transactionId, installment);
    }
    exports.getPaymentFileStatusByTransactionIdAndInstallment = getPaymentFileStatusByTransactionIdAndInstallment;
    function getTransactionsDataForBankingIntegration(transactionIds) {
        return (0, transactionDAO_1.queryTransactionsDataForBankingIntegration)(transactionIds);
    }
    exports.getTransactionsDataForBankingIntegration = getTransactionsDataForBankingIntegration;
});
