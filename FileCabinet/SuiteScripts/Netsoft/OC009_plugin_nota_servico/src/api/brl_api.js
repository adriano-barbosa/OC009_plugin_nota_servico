/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "../translator/translator", "../const/translationKeys", "../entity/transactionEntity", "../enum/certifiedEDocumentStatusEnum"], function (require, exports, log, translator_1, translationKeys_1, transactionEntity_1, certifiedEDocumentStatusEnum_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.updateECSSourceRecordEDocumentStatus = exports.checkToken = exports.getToken = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var UUID_MAP = {
        "ecsbta_a6fd1ac7-445b-4d26-857b-351ede35b110": "8926db06-167a-49e2-97f8-6251c06d9432",
        "testautomation_32d286cb-4418-4493-a1db-f08bf6759f85": "a7b317d8-8598-44d0-8a4b-1ea3cc84a5ec"
    };
    /**
     * This is the exposed API method for retrieving a token.
     *
     * @param {string} srcName
     * @param {string} uuid
     * @return {string} token
     */
    function getToken(srcName, uuid) {
        return UUID_MAP[srcName + "_" + uuid] || null;
    }
    exports.getToken = getToken;
    /**
     * This is the exposed API method for checking token validity.
     *
     * @param {string} token
     * @return {boolean}
     */
    function checkToken(token) {
        if (!token) {
            return false;
        }
        for (var key in UUID_MAP) {
            if (UUID_MAP[key] === token) {
                var keyVals = key.split("_");
                log.debug("checkToken", "valid token from " + keyVals[0]);
                return true;
            }
        }
        return false;
    }
    exports.checkToken = checkToken;
    /**
     * Updates e-document source record status with information returned by tax authorities
     *
     * @param {Object} apiContext
     * @param {string} apiContext.recordType The ID of the record type to be updated - Accepted values: invoice
     * @param {string} apiContext.recordId The internal ID of the record type isntance to be updated - ex. 123456
     * @param {number} apiContext.status The status to be set. Accepted values: 1- Not Started; 2- Sent for Certification; 3- Certified; 4- Rejected; 5- Canceled; 6- Voided;
     * @param {Object} apiContext.returnedInfo
     * @param {string} apiContext.returnedInfo.message The message returned by the tax authority that describes the status.
     * @param {string} apiContext.returnedInfo.certifiedDocumentSeries The certified document series. Mandatory when status "3- Certified"; Ignored for other statuses
     * @param {string} apiContext.returnedInfo.certifiedDocumentNumber The certified document number. Mandatory when status "3- Certified"; Ignored for other statuses
     * @param {string} apiContext.returnedInfo.accessKey The certified e-document access key or verification code. Optional; Ignored for statuses other than "3- Certified"
     * @param {string} apiContext.returnedInfo.certificationProtocol The certified e-document certification protocol. Optional; Ignored for statuses other than "3- Certified"
     * @param {string} apiContext.returnedInfo.certifiedDocumentViewUrl The URL for viewing the certified e-document at tax authority website. Optional; Ignored for statuses other than "3- Certified"
     * @param {string} apiContext.returnedInfo.certificationReturnFileId The ID of the certification return file saved in File Cabinet. Optional; Ignored for statuses other than "3- Certified"
     * @param {string} apiContext.returnedInfo.certificationDate The date/time of certification in ISO format - ex. "2021-09-12T20:55:12" Mandatory when status "3- Certified"; Ignored for other statuses
     * @param {string} apiContext.returnedInfo.cancellationDate The date/time of cancellation in ISO format - ex. "2021-09-12T20:55:12" Mandatory when status "5- Canceled"; Ignored for other statuses
     * @param {string} apiContext.returnedInfo.ecsReturnRecordUrl The URL for viewing the e-document certification return record on ECS SuiteApp. Mandatory when status "3- Certified"; Ignored for other statuses
     * @param {string} token The authentication token
     * @returns {Object} result
     * @returns {boolean} result.success
     * @returns {string} result.message
     */
    function updateECSSourceRecordEDocumentStatus(apiContext, token) {
        var result = {
            success: false,
            message: null
        };
        if (!checkToken(token)) {
            result.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_API_INVALID_TOKEN, [token]);
            return result;
        }
        if (!apiContext) {
            result.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_API_UPDATESTATUS_CONTEXT_IS_REQUIRED);
            return result;
        }
        try {
            (0, transactionEntity_1.updateTransactionEDocumentStatus)(Object.assign(apiContext, { status: certifiedEDocumentStatusEnum_1.BrlApiCertifiedEDocumentStatusMap[apiContext.status] }));
            result.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_API_UPDATESTATUS_SUCCESS);
            result.success = true;
        }
        catch (err) {
            var errorName = err === null || err === void 0 ? void 0 : err.name;
            var errorMessage = (err === null || err === void 0 ? void 0 : err.message) ? err.message : "";
            var knownExceptionPrefix = "TRANS_UPD_EDOC_STATUS";
            if (errorName && errorName.substring(0, knownExceptionPrefix.length) === knownExceptionPrefix) {
                result.message = errorMessage;
            }
            else if (!errorMessage) {
                result.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_API_UNKNOWN_ERROR_X, [errorMessage]);
            }
            else {
                result.message = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_API_UNKNOWN_ERROR_OCCURRED);
            }
            log.error("Error occurred on BRL API - updateECSSourceRecordEDocumentStatus", err);
        }
        return result;
    }
    exports.updateECSSourceRecordEDocumentStatus = updateECSSourceRecordEDocumentStatus;
});
