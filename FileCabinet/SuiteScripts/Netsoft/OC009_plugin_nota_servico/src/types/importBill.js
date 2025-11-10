/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ImportBillTStatusEnum = exports.ImportBillTransactionType = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ImportBillTransactionType = "custompurchase_brl_import_bill";
    var ImportBillTStatusEnum;
    (function (ImportBillTStatusEnum) {
        ImportBillTStatusEnum["NotStarted"] = "A";
        ImportBillTStatusEnum["SentForCertification"] = "B";
        ImportBillTStatusEnum["Certified"] = "C";
        ImportBillTStatusEnum["Rejected"] = "D";
        ImportBillTStatusEnum["Canceled"] = "E";
        ImportBillTStatusEnum["CertifiedWithoutPosting"] = "F";
    })(ImportBillTStatusEnum = exports.ImportBillTStatusEnum || (exports.ImportBillTStatusEnum = {}));
});
