/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CNABReturnOccurrenceCodeActionsEnum = exports.CnabReturnOccurrenceCodeActionFields = exports.CnabReturnOccurrenceCodeAction = void 0;
    exports.CnabReturnOccurrenceCodeAction = "customlist_brl_cnab_occur_code_action";
    var CnabReturnOccurrenceCodeActionFields;
    (function (CnabReturnOccurrenceCodeActionFields) {
        CnabReturnOccurrenceCodeActionFields["Id"] = "id";
        CnabReturnOccurrenceCodeActionFields["ScriptId"] = "scriptid";
    })(CnabReturnOccurrenceCodeActionFields = exports.CnabReturnOccurrenceCodeActionFields || (exports.CnabReturnOccurrenceCodeActionFields = {}));
    var CNABReturnOccurrenceCodeActionsEnum;
    (function (CNABReturnOccurrenceCodeActionsEnum) {
        CNABReturnOccurrenceCodeActionsEnum["MakePayment"] = "BRL_CNAB_OCCUR_CODE_MAKE_PAYMENT";
        CNABReturnOccurrenceCodeActionsEnum["RejectPayment"] = "BRL_CNAB_OCCUR_CODE_REJECT";
        CNABReturnOccurrenceCodeActionsEnum["RegisterPayment"] = "BRL_CNAB_OCCUR_CODE_REGISTER";
    })(CNABReturnOccurrenceCodeActionsEnum = exports.CNABReturnOccurrenceCodeActionsEnum || (exports.CNABReturnOccurrenceCodeActionsEnum = {}));
});
