/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/contact", "../types/eDocumentEmail", "../types/subsidiary", "./dao", "../types/transaction", "N/query"], function (require, exports, contact_1, eDocumentEmail_1, subsidiary_1, dao_1, transaction_1, query_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryEDocumentCustomerEmailRecipients = exports.queryTransactionEDocumentEmailData = void 0;
    var queryTransactionEDocumentEmailData = function (transactionId) {
        // TODO: NSCorp issue 652591 - PDF and XML fields are DOCUMENT fields, therefore not exposed on N/query -- Search error occurred: Field 'custbody_brl_tran_dc_cert_pdf_file' for record 'transaction' was not found. Reason: UNSUITABLE - Unsupported data type 'DOCUMENT'
        var sql = "SELECT ".concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " as transactionId,\n                        --").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentXmlFile, " as xmlFile,\n                        --").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentPdfFile, " as pdfFile,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.TransactionId, " as tranId,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " as tranType,\n                        ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.PONumber, " as poNum,\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.LegalName, " as companyLegalName,\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Name, " as companyName,\n                        ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.EDocumentSender, " as eDocumentSender,\n                        ").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateTable, ".").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateFields.EmailSubject, " as emailSubject,\n                        ").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateTable, ".").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateFields.EmailBody, " as emailBody,\n                        ").concat(contact_1.ContactTable, ".").concat(contact_1.ContactFields.Email, " as recipientEmailAddress\n                    FROM   ").concat(transaction_1.TransactionTable, " (NOLOCK)\n                    INNER JOIN ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (\n                            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionLineStandardFields.Id, " AND \n                            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Mainline, " = 'T')\n                    INNER JOIN ").concat(subsidiary_1.SubsidiaryTable, " (NOLOCK) ON (\n                            ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.Id, " = ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Subsidiary, " )\n                    LEFT JOIN ").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateTable, " (NOLOCK) ON (\n                            ").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateTable, ".").concat(eDocumentEmail_1.EDocumentEmailCustomizationTemplateFields.Id, " = ").concat(subsidiary_1.SubsidiaryTable, ".").concat(subsidiary_1.SubsidiaryFields.EDocumentEmailCustomizationTemplate, " )\n                    LEFT JOIN ").concat(eDocumentEmail_1.EDocumentCustomerEmailRecipientTable, " (NOLOCK) ON (\n                            ").concat(eDocumentEmail_1.EDocumentCustomerEmailRecipientTable, ".").concat(eDocumentEmail_1.EDocumentCustomerEmailRecipientFields.Customer, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.Entity, " )\n                    LEFT JOIN ").concat(contact_1.ContactTable, " (NOLOCK) ON (\n                            ").concat(contact_1.ContactTable, ".").concat(contact_1.ContactFields.Id, " = ").concat(eDocumentEmail_1.EDocumentCustomerEmailRecipientTable, ".").concat(eDocumentEmail_1.EDocumentCustomerEmailRecipientFields.Contact, " )\n                    WHERE ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, " = ").concat(transactionId);
        var results = new dao_1.QueryWrapper().runSuiteQL(sql);
        var emailData = null;
        if (results && results.length > 0) {
            emailData = {
                transactionId: results[0]["transactionid"],
                tranId: results[0]["tranid"],
                tranType: results[0]["trantype"],
                poNum: results[0]["ponum"],
                companyLegalName: results[0]["companylegalname"],
                companyName: results[0]["companyname"],
                eDocumentSender: results[0]["edocumentsender"],
                emailSubject: results[0]["emailsubject"],
                emailBody: results[0]["emailbody"],
                recipientsEmailAddresses: []
            };
            results.forEach(function (row) {
                var recipient = row["recipientemailaddress"];
                if (recipient) {
                    emailData.recipientsEmailAddresses.push(recipient);
                }
            });
        }
        return emailData;
    };
    exports.queryTransactionEDocumentEmailData = queryTransactionEDocumentEmailData;
    var queryEDocumentCustomerEmailRecipients = function (customerId) {
        if (!customerId)
            return null;
        var queryWrapper = new dao_1.QueryWrapper(eDocumentEmail_1.EDocumentCustomerEmailRecipientTable);
        var contactJoin = queryWrapper.query.join({ fieldId: eDocumentEmail_1.EDocumentCustomerEmailRecipientFields.Contact });
        var columns = [
            contactJoin.createColumn({
                fieldId: contact_1.ContactFields.Email
            })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: eDocumentEmail_1.EDocumentCustomerEmailRecipientFields.Customer,
            operator: query_1.Operator.EQUAL,
            values: [customerId]
        });
        var queryResult = queryWrapper.run(condition, columns);
        var customerEmailRecipients = [];
        if (queryResult) {
            queryResult.forEach(function (result) {
                customerEmailRecipients.push(result[contact_1.ContactFields.Email]);
            });
        }
        return customerEmailRecipients;
    };
    exports.queryEDocumentCustomerEmailRecipients = queryEDocumentCustomerEmailRecipients;
});
