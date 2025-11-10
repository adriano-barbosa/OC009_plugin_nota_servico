/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TermCustomFields = exports.TermCustomFieldsRecordType = exports.TermCustomFieldsTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TermCustomFieldsTable = "customrecord_brl_term_custom_fields";
    exports.TermCustomFieldsRecordType = "customrecord_brl_term_custom_fields";
    var TermCustomFields;
    (function (TermCustomFields) {
        TermCustomFields["Id"] = "id";
        TermCustomFields["DailyInterest"] = "custrecord_brl_p_trmcstfld_daily_intr";
        TermCustomFields["Fine"] = "custrecord_brl_p_trmcstfld_fine";
        TermCustomFields["Term"] = "custrecord_brl_i_trmcstfld_term";
    })(TermCustomFields = exports.TermCustomFields || (exports.TermCustomFields = {}));
});
