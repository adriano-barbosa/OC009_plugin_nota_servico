/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/billingInstructionDAO"], function (require, exports, billingInstructionDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBillingInstructionById = void 0;
    var getBillingInstructionById = function (id) {
        return (0, billingInstructionDAO_1.queryBillingInstructionById)(id);
    };
    exports.getBillingInstructionById = getBillingInstructionById;
});
