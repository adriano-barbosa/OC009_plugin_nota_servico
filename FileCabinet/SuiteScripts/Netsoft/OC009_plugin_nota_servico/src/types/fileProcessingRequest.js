/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FileProcessingRequestFields = exports.FileProcessingRequestTable = exports.FileProcessingRequestRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FileProcessingRequestRecordType = "customrecord_lfb_file_proc_request";
    exports.FileProcessingRequestTable = "customrecord_lfb_file_proc_request";
    // Stryker restore all
    var FileProcessingRequestFields;
    (function (FileProcessingRequestFields) {
        FileProcessingRequestFields["SourceRecordId"] = "custrecord_lfb_fleprcreq_i_source_rec_id";
        FileProcessingRequestFields["InternalId"] = "id";
        FileProcessingRequestFields["RequestParameters"] = "custrecord_lfb_fleprcreq_lt_req_params";
    })(FileProcessingRequestFields = exports.FileProcessingRequestFields || (exports.FileProcessingRequestFields = {}));
});
