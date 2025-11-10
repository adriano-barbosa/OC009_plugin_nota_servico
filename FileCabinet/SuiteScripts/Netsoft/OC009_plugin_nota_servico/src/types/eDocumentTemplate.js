/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CertificationOperationTypeFields = exports.EDocumentCertificationSettingsFields = exports.CertificationServiceOperationFields = exports.CertificationOperationTypeRecordType = exports.EDocumentCertificationSettingsRecordType = exports.CertificationServiceOperationRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CertificationServiceOperationRecordType = "customrecord_ecs_cert_serv_operation";
    exports.EDocumentCertificationSettingsRecordType = "customrecord_ecs_edoc_cert_sett";
    exports.CertificationOperationTypeRecordType = "customrecord_ecs_cert_serv_oper_type";
    // Stryker restore all
    var CertificationServiceOperationFields;
    (function (CertificationServiceOperationFields) {
        CertificationServiceOperationFields["Template"] = "custrecord_ecs_crtsrvop_l_oper_template";
        CertificationServiceOperationFields["TaxAuthority"] = "custrecord_ecs_crtsrvop_l_tax_auth";
        CertificationServiceOperationFields["OperationType"] = "custrecord_ecs_crtsrvop_l_oper_type";
    })(CertificationServiceOperationFields = exports.CertificationServiceOperationFields || (exports.CertificationServiceOperationFields = {}));
    var EDocumentCertificationSettingsFields;
    (function (EDocumentCertificationSettingsFields) {
        EDocumentCertificationSettingsFields["Category"] = "custrecord_ecs_edoccertset_l_edoc_categ";
        EDocumentCertificationSettingsFields["TaxAuthority"] = "custrecord_ecs_edoccertset_l_tax_auth";
        EDocumentCertificationSettingsFields["Subsidiary"] = "custrecord_ecs_edoccertset_l_subsidiary";
    })(EDocumentCertificationSettingsFields = exports.EDocumentCertificationSettingsFields || (exports.EDocumentCertificationSettingsFields = {}));
    var CertificationOperationTypeFields;
    (function (CertificationOperationTypeFields) {
        CertificationOperationTypeFields["Id"] = "id";
        CertificationOperationTypeFields["ExternalId"] = "externalid";
    })(CertificationOperationTypeFields = exports.CertificationOperationTypeFields || (exports.CertificationOperationTypeFields = {}));
});
