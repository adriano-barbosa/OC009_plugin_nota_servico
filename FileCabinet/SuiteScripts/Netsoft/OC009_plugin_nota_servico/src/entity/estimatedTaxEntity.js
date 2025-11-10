/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/estimatedTaxDAO"], function (require, exports, estimatedTaxDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEstimatedTaxByItemCodeAndItemRecord = void 0;
    var getEstimatedTaxByItemCodeAndItemRecord = function (itemCode, effectiveFrom, effectiveUntil, itemRecord) {
        return (0, estimatedTaxDAO_1.queryEstimatedTaxByItemCodeAndItemRecord)(itemCode, effectiveFrom, effectiveUntil, itemRecord);
    };
    exports.getEstimatedTaxByItemCodeAndItemRecord = getEstimatedTaxByItemCodeAndItemRecord;
});
