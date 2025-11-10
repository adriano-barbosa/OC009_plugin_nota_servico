/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FineInterestCreationRequestFields = exports.FineInterestBatchProcessingMapReduceScriptDeploymentId = exports.FineInterestBatchProcessingMapReduceScriptId = exports.FineInterestCreationRequestRecordType = exports.FineInterestCreationRequestTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FineInterestCreationRequestTable = "customrecord_brl_fine_int_creation_req";
    exports.FineInterestCreationRequestRecordType = "customrecord_brl_fine_int_creation_req";
    exports.FineInterestBatchProcessingMapReduceScriptId = "customscript_brl_mr_fine_int_batch";
    exports.FineInterestBatchProcessingMapReduceScriptDeploymentId = "customdeploy_brl_mr_fine_int_batch";
    // Stryker restore all
    var FineInterestCreationRequestFields;
    (function (FineInterestCreationRequestFields) {
        FineInterestCreationRequestFields["InternalId"] = "id";
        FineInterestCreationRequestFields["RequestParameters"] = "custrecord_brl_finintreq_lt_req_param";
        FineInterestCreationRequestFields["Status"] = "custrecord_brl_finintreq_l_status";
        FineInterestCreationRequestFields["ResultMessage"] = "custrecord_brl_finintreq_ta_result_msg";
        FineInterestCreationRequestFields["CreationDate"] = "created";
        FineInterestCreationRequestFields["Owner"] = "owner";
    })(FineInterestCreationRequestFields = exports.FineInterestCreationRequestFields || (exports.FineInterestCreationRequestFields = {}));
});
