/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * Possible styles for a custom transaction
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TransactionCustomTypesEnum = void 0;
    var TransactionCustomTypesEnum;
    (function (TransactionCustomTypesEnum) {
        TransactionCustomTypesEnum["SALE"] = "customsale";
        TransactionCustomTypesEnum["PURCHASE"] = "custompurchase";
    })(TransactionCustomTypesEnum = exports.TransactionCustomTypesEnum || (exports.TransactionCustomTypesEnum = {}));
});
