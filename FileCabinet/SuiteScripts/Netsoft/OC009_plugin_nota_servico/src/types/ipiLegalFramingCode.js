/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.IpiLegalFramingCodeFields = exports.IpiLegalFramingCodeTable = exports.IpiLegalFramingCodeRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.IpiLegalFramingCodeRecordType = "customrecord_brl_ipi_legal_framing_code";
    exports.IpiLegalFramingCodeTable = "customrecord_brl_ipi_legal_framing_code";
    // Stryker restore all
    var IpiLegalFramingCodeFields;
    (function (IpiLegalFramingCodeFields) {
        IpiLegalFramingCodeFields["Id"] = "id";
        IpiLegalFramingCodeFields["Name"] = "name";
        IpiLegalFramingCodeFields["Code"] = "custrecord_brl_ipilgfrmcd_t_code";
        IpiLegalFramingCodeFields["Description"] = "custrecord_brl_ipilgfrmcd_ta_description";
        IpiLegalFramingCodeFields["StandardRecord"] = "custrecord_brl_ipilgfrmcd_f_std_record";
        IpiLegalFramingCodeFields["ExternalId"] = "externalid";
    })(IpiLegalFramingCodeFields = exports.IpiLegalFramingCodeFields || (exports.IpiLegalFramingCodeFields = {}));
});
