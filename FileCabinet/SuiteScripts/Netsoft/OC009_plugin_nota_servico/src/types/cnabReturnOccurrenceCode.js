define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CNABReturnOccurrenceCodeBankMapFields = exports.CNABReturnOccurrenceCodeFields = exports.CNABReturnOccurrenceCodeBankMap = exports.CNABReturnOccurrenceCode = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CNABReturnOccurrenceCode = "customrecord_brl_cnab_return_occur_code";
    exports.CNABReturnOccurrenceCodeBankMap = "map_customrecord_brl_cnab_return_occur_code_custrecord_brl_cnab_retcode_m_bank";
    // Stryker restore all
    var CNABReturnOccurrenceCodeFields;
    (function (CNABReturnOccurrenceCodeFields) {
        CNABReturnOccurrenceCodeFields["Id"] = "id";
        CNABReturnOccurrenceCodeFields["Bank"] = "custrecord_brl_cnab_retcode_m_bank";
        CNABReturnOccurrenceCodeFields["Code"] = "custrecord_brl_cnab_retcode_t_code";
        CNABReturnOccurrenceCodeFields["Description"] = "custrecord_brl_cnab_retcode_t_desc";
        CNABReturnOccurrenceCodeFields["StandardRecord"] = "custrecord_brl_cnab_retcode_f_std_record";
        CNABReturnOccurrenceCodeFields["CnabStandard"] = "custrecord_brl_cnab_retcode_l_standard";
        CNABReturnOccurrenceCodeFields["Action"] = "custrecord_brl_cnab_retcode_l_action";
    })(CNABReturnOccurrenceCodeFields = exports.CNABReturnOccurrenceCodeFields || (exports.CNABReturnOccurrenceCodeFields = {}));
    var CNABReturnOccurrenceCodeBankMapFields;
    (function (CNABReturnOccurrenceCodeBankMapFields) {
        CNABReturnOccurrenceCodeBankMapFields["CNABReturnOccurrenceCodeId"] = "mapone";
        CNABReturnOccurrenceCodeBankMapFields["BankId"] = "maptwo";
    })(CNABReturnOccurrenceCodeBankMapFields = exports.CNABReturnOccurrenceCodeBankMapFields || (exports.CNABReturnOccurrenceCodeBankMapFields = {}));
});
