/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/transferOrderDAO"], function (require, exports, transferOrderDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isOriginTransferOrderIntercompany = void 0;
    var isOriginTransferOrderIntercompany = function (itemFulfillmentId) {
        return !!(0, transferOrderDAO_1.queryToSubsidiaryFromOriginTransferOrder)(itemFulfillmentId);
    };
    exports.isOriginTransferOrderIntercompany = isOriginTransferOrderIntercompany;
});
