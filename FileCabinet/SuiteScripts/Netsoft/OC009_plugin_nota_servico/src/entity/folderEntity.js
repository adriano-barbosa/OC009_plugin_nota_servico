/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/folderDAO"], function (require, exports, folderDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFolderNameById = exports.USER_DOCUMENTS_FOLDER_ID = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.USER_DOCUMENTS_FOLDER_ID = -20;
    var getFolderNameById = function (id) {
        return (0, folderDAO_1.queryFolderNameById)(id);
    };
    exports.getFolderNameById = getFolderNameById;
});
