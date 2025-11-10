/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/email", "N/log", "N/file", "N/format", "N/format", "../translator/translator", "../const/translationKeys", "../entity/cnabEmailEntity", "./datetimeLib", "./formatLib", "../const/constants", "./cnabLogLib"], function (require, exports, email, log, file, format, format_1, translator_1, translationKeys_1, cnabEmailEntity_1, datetimeLib_1, formatLib_1, constants_1, cnabLogLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEmailAttachments = exports.sendCnabEmail = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var ADMINISTRATOR_USER_ID = -5;
    /**
     * Send CNAB e-mail with bank slip attached to transaction customer's recipients
     * @param {number} transactionId The transaction ID for which the e-mail data you be fetch
     * @param {number} installmentNumber The installment number for which the bank slip information will be fetch
     * @param {number} cnabReturnFileId The CNAB Return File ID
     */
    var sendCnabEmail = function (transactionId, installmentNumber, cnabReturnFileId) {
        var translator = new translator_1.Translator(constants_1.Constants.DEFAULT_TRANSLATION_COLLECTION, constants_1.Constants.LOCALE_PT_BR);
        try {
            var emailData = (0, cnabEmailEntity_1.getCnabReturnFileEmailData)(transactionId, installmentNumber);
            if (!emailData.bankSlipFile) {
                return;
            }
            if (emailData.recipientsEmailAddresses.length === 0) {
                (0, cnabLogLib_1.createReturnFileLogRecord)({
                    cnabFileId: cnabReturnFileId,
                    installment: installmentNumber,
                    invoice: transactionId,
                    details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_NO_RECIPIENT_EMAIL_ERROR_MSG)
                });
                log.error("No e-document e-mail recipient was defined", (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_EMAIL_LIB_NO_EDOC_RECIPIENTS_FOR_CUST_ERROR_MSG));
            }
            else {
                email.send({
                    author: emailData.sender || ADMINISTRATOR_USER_ID,
                    recipients: emailData.recipientsEmailAddresses,
                    subject: translator.translate(translationKeys_1.TranslationKeys.CNAB_RETURN_EMAIL_TITLE, [
                        emailData.subsidiaryLegalName || emailData.subsidiaryName,
                        emailData.installmentNumber.toString(),
                        emailData.totalNumberOfInstallments.toString()
                    ]),
                    body: getEmailBody(emailData, translator),
                    attachments: (0, exports.getEmailAttachments)(emailData.bankSlipFile),
                    relatedRecords: {
                        transactionId: transactionId
                    }
                });
            }
        }
        catch (err) {
            var message = err.message || err;
            (0, cnabLogLib_1.createReturnFileLogRecord)({
                cnabFileId: cnabReturnFileId,
                installment: installmentNumber,
                invoice: transactionId,
                details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB_RETURN_FILE_ERROR_WHEN_SENDING_EMAIL_ERROR_MSG, [message])
            });
            log.error("Error when sending CNAB email", message);
        }
    };
    exports.sendCnabEmail = sendCnabEmail;
    function getEmailBody(emailData, translator) {
        return emailData.certifiedDocumentNumber
            ? translator.translate(translationKeys_1.TranslationKeys.CNAB_RETURN_EMAIL_BODY, [
                emailData.installmentNumber.toString(),
                emailData.certifiedDocumentNumber,
                emailData.installmentNumber.toString(),
                emailData.totalNumberOfInstallments.toString(),
                (0, formatLib_1.formatNumberToBrazilCurrency)(Number(emailData.amount)),
                (0, datetimeLib_1.formatDateToDDMMYYYY)(format.parse({ value: emailData.dueDate, type: format_1.Type.DATE })),
                emailData.barcodeNumber
            ])
            : translator.translate(translationKeys_1.TranslationKeys.CNAB_RETURN_EMAIL_BODY_WITHOUT_EDOC_NUMBER, [
                emailData.installmentNumber.toString(),
                emailData.installmentNumber.toString(),
                emailData.totalNumberOfInstallments.toString(),
                (0, formatLib_1.formatNumberToBrazilCurrency)(Number(emailData.amount)),
                (0, datetimeLib_1.formatDateToDDMMYYYY)(format.parse({ value: emailData.dueDate, type: format_1.Type.DATE })),
                emailData.barcodeNumber
            ]);
    }
    var getEmailAttachments = function (fileId) {
        var attachments = [];
        if (fileId) {
            try {
                var attachment = file.load({
                    id: fileId
                });
                if (attachment) {
                    attachments.push(attachment);
                }
            }
            catch (err) {
                log.error("Error when trying to get CNAB e-mail attachments", err);
            }
        }
        return attachments;
    };
    exports.getEmailAttachments = getEmailAttachments;
});
