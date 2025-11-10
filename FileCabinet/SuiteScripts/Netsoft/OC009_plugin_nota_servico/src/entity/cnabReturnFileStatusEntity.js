/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabReturnFileStatusDAO"], function (require, exports, cnabReturnFileStatusDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabReturnFileStatusById = void 0;
    var getCnabReturnFileStatusById = function (id) {
        return (0, cnabReturnFileStatusDAO_1.queryCnabReturnFileStatusById)(id);
    };
    exports.getCnabReturnFileStatusById = getCnabReturnFileStatusById;
});
