/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NumberVoidingProcessFields = exports.NumberVoidingProcessRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.NumberVoidingProcessRecordType = "customrecord_brl_number_voiding_proc";
    var NumberVoidingProcessFields;
    (function (NumberVoidingProcessFields) {
        NumberVoidingProcessFields["EDocumentCertificationReturn"] = "custrecord_brl_numvoidproc_hl_edoc_ret";
        NumberVoidingProcessFields["EDocumentNumber"] = "custrecord_brl_numvoidproc_t_edoc_number";
        NumberVoidingProcessFields["EDocumentSeries"] = "custrecord_brl_numvoidproc_t_edoc_series";
        NumberVoidingProcessFields["ExternalId"] = "externalid";
        NumberVoidingProcessFields["Id"] = "id";
        NumberVoidingProcessFields["Justification"] = "custrecord_brl_numvoidproc_ta_justif";
        NumberVoidingProcessFields["NumberVoidingRequest"] = "custrecord_brl_numvoidproc_l_numvoid_req";
        NumberVoidingProcessFields["ReturnMessage"] = "custrecord_brl_numvoidproc_lt_return_msg";
        NumberVoidingProcessFields["Status"] = "custrecord_brl_numvoidproc_l_status";
        NumberVoidingProcessFields["VoidingDate"] = "custrecord_brl_numvoidproc_dt_void_data";
        NumberVoidingProcessFields["Transaction"] = "custrecord_brl_numvoidproc_l_transaction";
    })(NumberVoidingProcessFields = exports.NumberVoidingProcessFields || (exports.NumberVoidingProcessFields = {}));
});
