/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/pixTransferMethod", "./dao"], function (require, exports, pixTransferMethod_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryPixTransferMethodsIdMap = void 0;
    function queryPixTransferMethodsIdMap() {
        var customListWrapper = new dao_1.CustomListWrapper(pixTransferMethod_1.PixTransferMethodList);
        return customListWrapper.getCustomListExternalIdMapping();
    }
    exports.queryPixTransferMethodsIdMap = queryPixTransferMethodsIdMap;
});
