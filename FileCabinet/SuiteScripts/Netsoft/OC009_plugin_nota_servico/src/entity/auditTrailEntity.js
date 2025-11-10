/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/runtime", "N/log", "../dao/auditTrailDAO", "../dao/dao", "../types/auditTrail", "../dao/employeeDAO"], function (require, exports, runtime, log, auditTrailDAO_1, dao_1, auditTrail_1, employeeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addAuditTrail = void 0;
    var addAuditTrail = function (transactionId, details, auditTrailEvent) {
        if (auditTrailEvent === void 0) { auditTrailEvent = null; }
        try {
            var auditTrailEvents = new dao_1.CustomListWrapper(auditTrail_1.AuditTrailEventsCustomList);
            var currentUserId = runtime.getCurrentUser().id;
            var auditTrailFields = [
                { id: auditTrail_1.AuditTrailFields.Transaction, value: transactionId },
                {
                    id: auditTrail_1.AuditTrailFields.Event,
                    value: !auditTrailEvent ? null : auditTrailEvents.getCustomListOptionId(auditTrailEvent)
                },
                { id: auditTrail_1.AuditTrailFields.Owner, value: currentUserId > 0 ? currentUserId : (0, employeeDAO_1.queryFirstActiveAdministrator)() },
                {
                    id: auditTrail_1.AuditTrailFields.Details,
                    value: details
                }
            ];
            (0, auditTrailDAO_1.createAuditTrail)(auditTrailFields);
        }
        catch (e) {
            log.error("Error trying to create Audit Trail", e);
        }
    };
    exports.addAuditTrail = addAuditTrail;
});
