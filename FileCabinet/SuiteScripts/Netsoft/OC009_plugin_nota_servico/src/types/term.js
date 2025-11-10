/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TermInstallmentFields = exports.TermFields = exports.TermInstallmentRecord = exports.TermTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TermTable = "term";
    exports.TermInstallmentRecord = "customInstallmentPercent";
    exports.TermFields = {
        Id: "id",
        Name: "name",
        DaysUntilExpiry: "daysuntilexpiry",
        isInactive: "isinactive",
        Country: "country",
        Installment: "installment",
        SplitEvenly: "splitevenly",
        RecurrenceCount: "recurrencecount"
    };
    exports.TermInstallmentFields = {
        Amount: "amount",
        Term: "term",
        Percentage: "percentage",
        InstallmentLineNum: "installmentlinenum"
    };
});
