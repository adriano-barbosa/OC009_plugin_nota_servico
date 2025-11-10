/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/returnFileOccurrence", "./dao"], function (require, exports, returnFileOccurrence_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createReturnFileOccurence = void 0;
    var createReturnFileOccurence = function (fieldValues) {
        var recordWrapperObj = new dao_1.RecordWrapper(returnFileOccurrence_1.ReturnFileOccurrenceRecordType);
        recordWrapperObj.create(fieldValues, true);
    };
    exports.createReturnFileOccurence = createReturnFileOccurence;
});
