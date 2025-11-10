/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SearchCustomTransactionType = exports.CustomFieldFields = exports.CustomTransactionFields = exports.TransactionBodyCustomFieldFields = exports.TransactionColumnCustomFieldFields = exports.TransactionBodyCustomFieldRecordType = exports.TransactionColumnCustomFieldRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TransactionColumnCustomFieldRecordType = "transactioncolumncustomfield";
    exports.TransactionBodyCustomFieldRecordType = "transactionbodycustomfield";
    // Stryker restore all
    var TransactionColumnCustomFieldFields;
    (function (TransactionColumnCustomFieldFields) {
        TransactionColumnCustomFieldFields["ColumnCustomTransactions"] = "columncustomtransactions";
    })(TransactionColumnCustomFieldFields = exports.TransactionColumnCustomFieldFields || (exports.TransactionColumnCustomFieldFields = {}));
    var TransactionBodyCustomFieldFields;
    (function (TransactionBodyCustomFieldFields) {
        TransactionBodyCustomFieldFields["BodyCustomTransactions"] = "bodycustomtransactions";
    })(TransactionBodyCustomFieldFields = exports.TransactionBodyCustomFieldFields || (exports.TransactionBodyCustomFieldFields = {}));
    var CustomTransactionFields;
    (function (CustomTransactionFields) {
        CustomTransactionFields["Id"] = "id";
        CustomTransactionFields["ScriptId"] = "scriptid";
        CustomTransactionFields["Name"] = "name";
    })(CustomTransactionFields = exports.CustomTransactionFields || (exports.CustomTransactionFields = {}));
    var CustomFieldFields;
    (function (CustomFieldFields) {
        CustomFieldFields["InternalId"] = "internalid";
        CustomFieldFields["ScriptId"] = "scriptid";
    })(CustomFieldFields = exports.CustomFieldFields || (exports.CustomFieldFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.SearchCustomTransactionType = {
        Purchase: "CuTrPrch",
        Sales: "CuTrSale"
    };
});
// Stryker restore all
