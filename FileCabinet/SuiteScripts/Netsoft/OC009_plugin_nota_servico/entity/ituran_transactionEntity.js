/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define([
    "require",
    "exports",
    "N/log",
    "N/runtime",
    "../dao/ituran_transactionDAO",
], function (
    require,
    exports,
    log,
    runtime,
    transactionDAO_1,
) {
    Object.defineProperty(exports, "__esModule", { value: true });
    var getTransactionCustomDataSourceFields = function (transactionId, transactionType) {
        return (0, transactionDAO_1.queryTransactionCustomDataSourceFieldsSuiteQL)(transactionId, transactionType);
    };
    exports.getTransactionCustomDataSourceFields = getTransactionCustomDataSourceFields;
});
