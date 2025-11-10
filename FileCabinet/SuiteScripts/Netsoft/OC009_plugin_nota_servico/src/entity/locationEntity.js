/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/locationDAO"], function (require, exports, locationDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionLocationFromMainLine = exports.getTransactionLocationFromFirstItem = void 0;
    var getTransactionLocationFromFirstItem = function (transactionId) {
        return (0, locationDAO_1.queryTransactionLocationFromFirstItem)(transactionId);
    };
    exports.getTransactionLocationFromFirstItem = getTransactionLocationFromFirstItem;
    var getTransactionLocationFromMainLine = function (transactionId) {
        return (0, locationDAO_1.queryTransactionLocationFromMainLine)(transactionId);
    };
    exports.getTransactionLocationFromMainLine = getTransactionLocationFromMainLine;
});
