/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/eDocumentCertificationSettingsDAO"], function (require, exports, eDocumentCertificationSettingsDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFolderIdFromEDocCertificationSettings = void 0;
    var getFolderIdFromEDocCertificationSettings = function (subsidiaryId, categoryId) {
        return (0, eDocumentCertificationSettingsDAO_1.queryFolderIdFromEDocCertificationSettings)(subsidiaryId, categoryId);
    };
    exports.getFolderIdFromEDocCertificationSettings = getFolderIdFromEDocCertificationSettings;
});
