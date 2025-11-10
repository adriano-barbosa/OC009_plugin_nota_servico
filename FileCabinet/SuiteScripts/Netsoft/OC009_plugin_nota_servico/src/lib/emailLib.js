/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/email", "N/log", "../runtime/runtime"], function (require, exports, email, log, runtime_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sendEmail = void 0;
    /**
     * Sends e-mail to recipients
     * @param {EmailData} emailData The data to be sent
     */
    var sendEmail = function (emailData) {
        try {
            email.send({
                author: emailData.sender || runtime_1.Runtime.getCurrentUserID(),
                recipients: emailData.recipients,
                subject: emailData.subject,
                body: emailData.body,
                attachments: emailData.attachments,
                relatedRecords: emailData.relatedRecords
            });
        }
        catch (err) {
            var message = err.message || err;
            log.error("Error when sending email", message);
        }
    };
    exports.sendEmail = sendEmail;
});
