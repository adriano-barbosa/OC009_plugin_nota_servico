/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/pixTransferMethodDAO"], function (require, exports, pixTransferMethodDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getPixTransferMethodsIdMap = void 0;
    var getPixTransferMethodsIdMap = function () {
        return (0, pixTransferMethodDAO_1.queryPixTransferMethodsIdMap)();
    };
    exports.getPixTransferMethodsIdMap = getPixTransferMethodsIdMap;
});
