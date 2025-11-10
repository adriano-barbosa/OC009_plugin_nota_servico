/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OperationTypeEnum = exports.TaxAuthorityRecordFields = exports.TaxAuthorityRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TaxAuthorityRecordType = "customrecord_ecs_tax_authority";
    var TaxAuthorityRecordFields;
    (function (TaxAuthorityRecordFields) {
        TaxAuthorityRecordFields["Plugin"] = "custrecord_ecs_tauth_t_tax_auth_pl_impl";
        TaxAuthorityRecordFields["SendEDocumentsInSequentialOrder"] = "custrecord_ecs_tauth_f_doc_num_ordered";
        TaxAuthorityRecordFields["RemoveEmptyTags"] = "custrecord_ecs_tauth_f_remove_empty_tags";
        TaxAuthorityRecordFields["StandardRecord"] = "custrecord_ecs_tauth_f_std_record";
        TaxAuthorityRecordFields["Name"] = "name";
        TaxAuthorityRecordFields["Description"] = "custrecord_ecs_tauth_t_desc";
        TaxAuthorityRecordFields["InternalId"] = "internalid";
        TaxAuthorityRecordFields["Id"] = "id";
        TaxAuthorityRecordFields["ExternalId"] = "externalid";
    })(TaxAuthorityRecordFields = exports.TaxAuthorityRecordFields || (exports.TaxAuthorityRecordFields = {}));
    var OperationTypeEnum;
    (function (OperationTypeEnum) {
        OperationTypeEnum["Send E-Document"] = "Send E-Document";
        OperationTypeEnum["Check Status"] = "Check Status";
        OperationTypeEnum["Update"] = "Update";
        OperationTypeEnum["Cancel"] = "Cancel";
        OperationTypeEnum["Void Number"] = "Void Number";
    })(OperationTypeEnum = exports.OperationTypeEnum || (exports.OperationTypeEnum = {}));
});
