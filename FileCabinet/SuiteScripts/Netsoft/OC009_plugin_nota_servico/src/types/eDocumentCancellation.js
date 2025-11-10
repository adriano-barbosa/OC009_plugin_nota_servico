/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EDocumentCancellationStatusEnum = exports.EDocumentCancellationTable = exports.EDocumentCancellationCustomTransactionType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.EDocumentCancellationCustomTransactionType = "customsale_brl_edoc_cancel";
    exports.EDocumentCancellationTable = "transaction";
    // Stryker restore all
    var EDocumentCancellationStatusEnum;
    (function (EDocumentCancellationStatusEnum) {
        EDocumentCancellationStatusEnum["NotStarted"] = "A";
        EDocumentCancellationStatusEnum["SentForCertification"] = "B";
        EDocumentCancellationStatusEnum["Certified"] = "C";
        EDocumentCancellationStatusEnum["Rejected"] = "D";
    })(EDocumentCancellationStatusEnum = exports.EDocumentCancellationStatusEnum || (exports.EDocumentCancellationStatusEnum = {}));
});
