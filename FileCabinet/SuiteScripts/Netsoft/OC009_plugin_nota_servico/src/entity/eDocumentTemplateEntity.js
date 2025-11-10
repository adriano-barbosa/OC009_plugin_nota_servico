/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/eDocumentTemplateDAO", "../lib/clientCacheLib"], function (require, exports, eDocumentTemplateDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getGnreEDocTemplate = exports.getNumberVoidingEDocTemplate = void 0;
    var gnreTemplateCache = new clientCacheLib_1.ClientCache();
    function getNumberVoidingEDocTemplate(subsidiaryId) {
        return (0, eDocumentTemplateDAO_1.queryNumberVoidingEDocTemplate)(subsidiaryId);
    }
    exports.getNumberVoidingEDocTemplate = getNumberVoidingEDocTemplate;
    /**
     * Get GNRE e-document category internal ID from cache
     * @returns GNRE e-document category internal ID
     */
    var getGnreEDocTemplate = function (subsidiaryId) {
        return gnreTemplateCache.get({
            key: subsidiaryId.toString(),
            loader: function () { return (0, eDocumentTemplateDAO_1.queryGnreEDocTemplate)(subsidiaryId); }
        });
    };
    exports.getGnreEDocTemplate = getGnreEDocTemplate;
});
