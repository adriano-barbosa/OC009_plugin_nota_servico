/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabEmailDAO"], function (require, exports, cnabEmailDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabReturnFileEmailData = void 0;
    var getCnabReturnFileEmailData = function (transactionId, installmentNumber) {
        return (0, cnabEmailDAO_1.searchCnabReturnFileEmailData)(transactionId, installmentNumber);
    };
    exports.getCnabReturnFileEmailData = getCnabReturnFileEmailData;
});
