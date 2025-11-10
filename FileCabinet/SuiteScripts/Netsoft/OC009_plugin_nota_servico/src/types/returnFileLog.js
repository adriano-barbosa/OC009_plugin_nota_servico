/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ReturnFileLogFields = exports.ReturnFileLogRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ReturnFileLogRecordType = "customrecord_brl_ret_file_log";
    var ReturnFileLogFields;
    (function (ReturnFileLogFields) {
        ReturnFileLogFields["Id"] = "id";
        ReturnFileLogFields["CnabReturnFile"] = "custrecord_brl_rfilelog_l_ret_file";
        ReturnFileLogFields["Transaction"] = "custrecord_brl_rfilelog_l_transaction";
        ReturnFileLogFields["Installment"] = "custrecord_brl_rfilelog_i_installment";
        ReturnFileLogFields["Row"] = "custrecord_brl_rfilelog_i_row";
        ReturnFileLogFields["Details"] = "custrecord_brl_rfilelog_ta_details";
    })(ReturnFileLogFields = exports.ReturnFileLogFields || (exports.ReturnFileLogFields = {}));
});
