/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/email", "N/log", "N/file", "../entity/eDocumentEmailEntity", "../entity/transactionEntity", "../runtime/runtime", "../translator/translator", "../const/translationKeys", "../error/customError"], function (require, exports, email, log, file, eDocumentEmailEntity_1, transactionEntity_1, runtime_1, translator_1, translationKeys_1, customError_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEmailAttachments = exports.sendEDocumentEmail = void 0;
    /**
     * Send e-document e-mail to transaction customer's recipients
     * @param {string|number} transactionId The transaction ID for which the e-mail will be sent
     */
    var sendEDocumentEmail = function (transactionId) {
        // Governance: 51 units
        // N/query - runSuiteQL - 10 units
        // N/search - getEmailAttachments - lookupFields - 1 unit
        // N/file - getEmailAttachments - file.load - 20 units
        // N/email - send - 20 units
        var emailData = (0, eDocumentEmailEntity_1.getTransactionEDocumentEmailData)(transactionId.toString());
        var attachments = (0, exports.getEmailAttachments)(transactionId);
        try {
            if (emailData.recipientsEmailAddresses.length < 1) {
                throw new customError_1.CustomError("NO_EDOCUMENT_EMAIL_RECIPIENTS_FOUND_FOR_CUSTOMER", (0, translator_1.translate)(translationKeys_1.TranslationKeys.NO_EDOC_EMAIL_RECIPIENTS_FOR_CUSTOMER_ERROR_MSG));
            }
            email.send({
                author: emailData.eDocumentSender || runtime_1.Runtime.getCurrentUserID(),
                recipients: emailData.recipientsEmailAddresses,
                subject: emailData.emailSubject,
                body: emailData.emailBody,
                attachments: attachments,
                relatedRecords: {
                    transactionId: Number(transactionId.toString())
                }
            });
        }
        catch (err) {
            var message = err.message || err;
            log.error("Error when sending e-document email", message);
        }
    };
    exports.sendEDocumentEmail = sendEDocumentEmail;
    /**
     * Get e-mail attachments for the given transaction. The attachments are the Certified XML and the Certified PDF
     * @param {string|number} transactionId The transaction ID for which the attachments will be read from
     * @returns {File[]} An array containing the files to be attached
     */
    var getEmailAttachments = function (transactionId) {
        var attachments = [];
        var attachmentIds = (0, transactionEntity_1.getTransactionEDocumentFileIds)(transactionId.toString());
        if (attachmentIds) {
            attachmentIds.forEach(function (fileId) {
                try {
                    var attachment = file.load({
                        id: fileId
                    });
                    if (attachment) {
                        attachments.push(attachment);
                    }
                }
                catch (err) {
                    log.error("Error when trying to get e-document e-mail attachments", err);
                }
            });
        }
        return attachments;
    };
    exports.getEmailAttachments = getEmailAttachments;
});
