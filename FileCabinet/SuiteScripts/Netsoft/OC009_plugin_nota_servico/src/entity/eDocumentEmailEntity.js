/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../dao/eDocumentEmailDAO", "../lib/stringFormatterLib", "../translator/translator", "../lib/transactionLib"], function (require, exports, translationKeys_1, eDocumentEmailDAO_1, stringFormatterLib_1, translator_1, transactionLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.replaceEmailParameters = exports.getTransactionEDocumentEmailData = void 0;
    var getTransactionEDocumentEmailData = function (transactionId) {
        if (!transactionId)
            return null;
        var emailData = (0, eDocumentEmailDAO_1.queryTransactionEDocumentEmailData)(transactionId);
        if (!emailData.emailSubject || !emailData.emailBody) {
            emailData.emailSubject = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_EMAIL_ENTITY_DEFAULT_EMAIL_SUBJECT);
            emailData.emailBody = (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOC_EMAIL_ENTITY_DEFAULT_EMAIL_BODY);
        }
        return (0, exports.replaceEmailParameters)(emailData);
    };
    exports.getTransactionEDocumentEmailData = getTransactionEDocumentEmailData;
    var replaceEmailParameters = function (emailData) {
        if (!emailData)
            return null;
        var parameters = {
            COMPANYNAME: emailData.companyLegalName || emailData.companyName,
            TRANID: emailData.tranId || "",
            TRANTYPE: (0, transactionLib_1.getTransactionTypeDescription)(emailData.tranType) || "",
            PONUM: emailData.poNum || ""
        };
        emailData.emailSubject = (0, stringFormatterLib_1.replaceParameters)(emailData.emailSubject, parameters);
        emailData.emailBody = (0, stringFormatterLib_1.replaceParameters)(emailData.emailBody, parameters);
        return emailData;
    };
    exports.replaceEmailParameters = replaceEmailParameters;
});
