/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/auditTrail", "./dao"], function (require, exports, auditTrail_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createAuditTrail = void 0;
    var createAuditTrail = function (fieldValues) {
        var auditTralRecordWrapper = new dao_1.RecordWrapper(auditTrail_1.AuditTrailRecordType);
        auditTralRecordWrapper.create(fieldValues, false, true);
    };
    exports.createAuditTrail = createAuditTrail;
});
