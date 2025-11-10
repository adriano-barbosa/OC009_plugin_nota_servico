/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentCustomerEmailRecipientFields = exports.EDocumentCustomerEmailRecipientTable = exports.EDocumentEmailCustomizationTemplateFields = exports.EDocumentEmailCustomizationTemplateTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EDocumentEmailCustomizationTemplateTable = "customrecord_psg_ei_email_custom";
    var EDocumentEmailCustomizationTemplateFields;
    (function (EDocumentEmailCustomizationTemplateFields) {
        EDocumentEmailCustomizationTemplateFields["Id"] = "id";
        EDocumentEmailCustomizationTemplateFields["Name"] = "name";
        EDocumentEmailCustomizationTemplateFields["EmailSubject"] = "custrecord_psg_ei_subject_template";
        EDocumentEmailCustomizationTemplateFields["EmailBody"] = "custrecord_psg_ei_body_template";
    })(EDocumentEmailCustomizationTemplateFields = exports.EDocumentEmailCustomizationTemplateFields || (exports.EDocumentEmailCustomizationTemplateFields = {}));
    exports.EDocumentCustomerEmailRecipientTable = "customrecord_psg_ei_email_recipient";
    var EDocumentCustomerEmailRecipientFields;
    (function (EDocumentCustomerEmailRecipientFields) {
        EDocumentCustomerEmailRecipientFields["Id"] = "id";
        EDocumentCustomerEmailRecipientFields["Name"] = "name";
        EDocumentCustomerEmailRecipientFields["Customer"] = "custrecord_psg_ei_email_recipient_cust";
        EDocumentCustomerEmailRecipientFields["Contact"] = "custrecord_psg_ei_email_recipient_cont";
        EDocumentCustomerEmailRecipientFields["Email"] = "custrecord_psg_ei_email_customer";
    })(EDocumentCustomerEmailRecipientFields = exports.EDocumentCustomerEmailRecipientFields || (exports.EDocumentCustomerEmailRecipientFields = {}));
});
