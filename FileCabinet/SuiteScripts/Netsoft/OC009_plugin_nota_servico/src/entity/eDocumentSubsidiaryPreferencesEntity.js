/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/eDocumentSubsidiaryPreferencesDAO", "../lib/clientCacheLib"], function (require, exports, eDocumentSubsidiaryPreferencesDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEDocumentSenderBySubsidiary = void 0;
    var eDocumentSenderCache = new clientCacheLib_1.ClientCache();
    function getEDocumentSenderBySubsidiary(subsidiaryId) {
        if (!subsidiaryId) {
            return null;
        }
        return eDocumentSenderCache.get({
            key: subsidiaryId.toString(),
            loader: function () { return (0, eDocumentSubsidiaryPreferencesDAO_1.queryEDocumentSenderBySubsidiary)(subsidiaryId); }
        });
    }
    exports.getEDocumentSenderBySubsidiary = getEDocumentSenderBySubsidiary;
});
