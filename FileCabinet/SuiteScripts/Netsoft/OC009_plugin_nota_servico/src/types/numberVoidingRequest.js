/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NumberVoidingRequestFields = exports.NumberVoidingRequestRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.NumberVoidingRequestRecordType = "customrecord_brl_number_voiding_request";
    var NumberVoidingRequestFields;
    (function (NumberVoidingRequestFields) {
        NumberVoidingRequestFields["EDocumentSeries"] = "custrecord_brl_numvoidreq_t_edoc_series";
        NumberVoidingRequestFields["ExternalId"] = "externalid";
        NumberVoidingRequestFields["Id"] = "id";
        NumberVoidingRequestFields["Status"] = "custrecord_brl_numvoidreq_l_status";
        NumberVoidingRequestFields["StatusDetails"] = "custrecord_brl_numvoidreq_ta_status_det";
        NumberVoidingRequestFields["Subsidiary"] = "custrecord_brl_numvoidreq_l_subsidiary";
        NumberVoidingRequestFields["VoidedEDocumentNumbers"] = "custrecord_brl_numvoidreq_lt_numbers";
    })(NumberVoidingRequestFields = exports.NumberVoidingRequestFields || (exports.NumberVoidingRequestFields = {}));
});
