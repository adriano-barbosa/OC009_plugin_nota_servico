/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentCertificationSettingsFields = exports.CertificationSettingsRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CertificationSettingsRecordType = "customrecord_ecs_edoc_cert_sett";
    var EDocumentCertificationSettingsFields;
    (function (EDocumentCertificationSettingsFields) {
        EDocumentCertificationSettingsFields["Id"] = "internalId";
        EDocumentCertificationSettingsFields["TaxAuthority"] = "custrecord_ecs_edoccertset_l_tax_auth";
        EDocumentCertificationSettingsFields["Subsidiary"] = "custrecord_ecs_edoccertset_l_subsidiary";
        EDocumentCertificationSettingsFields["EDocumentCategory"] = "custrecord_ecs_edoccertset_l_edoc_categ";
        EDocumentCertificationSettingsFields["EDocumentFolderId"] = "custrecord_ecs_edoccertset_t_folder_id";
        EDocumentCertificationSettingsFields["EDocumentFolderName"] = "custrecord_ecs_edoccertset_t_folder_name";
        EDocumentCertificationSettingsFields["Environment"] = "custrecord_ecs_edoccertset_l_environment";
        EDocumentCertificationSettingsFields["CurrentEDocumentBulkNumber"] = "custrecord_ecs_edoccertset_i_bulk_number";
    })(EDocumentCertificationSettingsFields = exports.EDocumentCertificationSettingsFields || (exports.EDocumentCertificationSettingsFields = {}));
});
