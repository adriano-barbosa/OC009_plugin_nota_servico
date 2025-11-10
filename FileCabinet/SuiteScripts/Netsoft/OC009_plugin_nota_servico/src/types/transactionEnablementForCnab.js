/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TransactionEnablementForCnabCustPageFields = exports.TransactionEnablementForCnabFields = exports.TransactionEnablementForCnabRecordType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TransactionEnablementForCnabRecordType = "customrecord_brl_transact_enable_cnab";
    var TransactionEnablementForCnabFields;
    (function (TransactionEnablementForCnabFields) {
        TransactionEnablementForCnabFields["Id"] = "id";
        TransactionEnablementForCnabFields["TransactionTypeName"] = "custrecord_brl_trcnaben_t_tran_name";
        TransactionEnablementForCnabFields["TransactionTypeScriptId"] = "custrecord_brl_trcnaben_t_tran_scriptid";
        TransactionEnablementForCnabFields["IsInactive"] = "isinactive";
    })(TransactionEnablementForCnabFields = exports.TransactionEnablementForCnabFields || (exports.TransactionEnablementForCnabFields = {}));
    var TransactionEnablementForCnabCustPageFields;
    (function (TransactionEnablementForCnabCustPageFields) {
        TransactionEnablementForCnabCustPageFields["TransactionType"] = "custpage_brl_trcnaben_l_transaction";
    })(TransactionEnablementForCnabCustPageFields = exports.TransactionEnablementForCnabCustPageFields || (exports.TransactionEnablementForCnabCustPageFields = {}));
});
