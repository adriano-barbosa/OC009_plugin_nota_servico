/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/returnFileLog", "./dao"], function (require, exports, returnFileLog_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createReturnFileLog = void 0;
    function createReturnFileLog(fieldValues, saveRecord) {
        var recordWrapperObj = new dao_1.RecordWrapper(returnFileLog_1.ReturnFileLogRecordType);
        recordWrapperObj.create(fieldValues, false, saveRecord);
        return recordWrapperObj;
    }
    exports.createReturnFileLog = createReturnFileLog;
});
