/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/termCustomFieldsDAO"], function (require, exports, termCustomFieldsDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTermCustomFieldsByTerm = void 0;
    var getTermCustomFieldsByTerm = function (termId) {
        return (0, termCustomFieldsDAO_1.queryTermCustomFieldsByTerm)(termId);
    };
    exports.getTermCustomFieldsByTerm = getTermCustomFieldsByTerm;
});
