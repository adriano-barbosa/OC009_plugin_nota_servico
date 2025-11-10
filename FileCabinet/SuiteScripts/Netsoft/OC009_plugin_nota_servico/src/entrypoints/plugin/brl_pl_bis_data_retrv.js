/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../../entity/transactionEntity"], function (require, exports, transactionEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionsData = void 0;
    function getTransactionsData(context) {
        return (0, transactionEntity_1.getTransactionsDataForBankingIntegration)(context.transactionIds);
    }
    exports.getTransactionsData = getTransactionsData;
});
