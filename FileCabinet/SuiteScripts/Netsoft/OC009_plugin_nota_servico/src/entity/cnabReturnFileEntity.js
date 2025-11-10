/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabReturnFileDAO"], function (require, exports, cnabReturnFileDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabReturnFileDataLogById = void 0;
    var getCnabReturnFileDataLogById = function (cnabReturnFileId) {
        return (0, cnabReturnFileDAO_1.queryCnabReturnFileDataLogById)(cnabReturnFileId);
    };
    exports.getCnabReturnFileDataLogById = getCnabReturnFileDataLogById;
});
