/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AccountingBookFields = exports.AccountingBookTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.AccountingBookTable = "accountingbook";
    // Stryker restore all
    var AccountingBookFields;
    (function (AccountingBookFields) {
        AccountingBookFields["Id"] = "id";
        AccountingBookFields["IsPrimary"] = "isprimary";
    })(AccountingBookFields = exports.AccountingBookFields || (exports.AccountingBookFields = {}));
});
