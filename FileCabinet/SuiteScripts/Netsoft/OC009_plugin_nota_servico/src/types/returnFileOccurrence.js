/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ReturnFileOccurrenceFields = exports.ReturnFileOccurrenceRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ReturnFileOccurrenceRecordType = "customrecord_brl_ret_file_occurrence";
    var ReturnFileOccurrenceFields;
    (function (ReturnFileOccurrenceFields) {
        ReturnFileOccurrenceFields["Id"] = "id";
        ReturnFileOccurrenceFields["CnabReturnFile"] = "custrecord_brl_retflocc_l_ret_file";
        ReturnFileOccurrenceFields["Row"] = "custrecord_brl_retflocc_i_row_number";
        ReturnFileOccurrenceFields["Transaction"] = "custrecord_brl_retflocc_l_transaction";
        ReturnFileOccurrenceFields["Installment"] = "custrecord_brl_retflocc_i_installment";
        ReturnFileOccurrenceFields["Status"] = "custrecord_brl_retflocc_l_status";
        ReturnFileOccurrenceFields["Code"] = "custrecord_brl_retflocc_t_code";
        ReturnFileOccurrenceFields["Details"] = "custrecord_brl_retflocc_ta_details";
    })(ReturnFileOccurrenceFields = exports.ReturnFileOccurrenceFields || (exports.ReturnFileOccurrenceFields = {}));
});
