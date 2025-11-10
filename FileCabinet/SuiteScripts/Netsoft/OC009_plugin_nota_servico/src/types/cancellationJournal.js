/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CancellationJournalLineSublistFields = exports.CancellationJournalSublists = exports.CancellationJournalStatusEnum = exports.CancellationJournalTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CancellationJournalTransactionType = "customtransaction_brl_dlvr_canc_journal";
    var CancellationJournalStatusEnum;
    (function (CancellationJournalStatusEnum) {
        CancellationJournalStatusEnum["NotStarted"] = "A";
        CancellationJournalStatusEnum["SentForCertification"] = "B";
        CancellationJournalStatusEnum["Certified"] = "C";
        CancellationJournalStatusEnum["Rejected"] = "D";
    })(CancellationJournalStatusEnum = exports.CancellationJournalStatusEnum || (exports.CancellationJournalStatusEnum = {}));
    var CancellationJournalSublists;
    (function (CancellationJournalSublists) {
        CancellationJournalSublists["Line"] = "line";
    })(CancellationJournalSublists = exports.CancellationJournalSublists || (exports.CancellationJournalSublists = {}));
    var CancellationJournalLineSublistFields;
    (function (CancellationJournalLineSublistFields) {
        CancellationJournalLineSublistFields["Account"] = "account";
        CancellationJournalLineSublistFields["Debit"] = "debit";
        CancellationJournalLineSublistFields["Credit"] = "credit";
        CancellationJournalLineSublistFields["Memo"] = "memo";
    })(CancellationJournalLineSublistFields = exports.CancellationJournalLineSublistFields || (exports.CancellationJournalLineSublistFields = {}));
});
