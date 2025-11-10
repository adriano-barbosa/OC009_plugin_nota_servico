/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AuditTrailFields = exports.AuditTrailEvents = exports.AuditTrailEventsCustomList = exports.AuditTrailRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.AuditTrailRecordType = "customrecord_psg_ei_audit_trail";
    exports.AuditTrailEventsCustomList = "customlist_psg_ei_audit_trail_events";
    // Stryker restore all
    var AuditTrailEvents;
    (function (AuditTrailEvents) {
        AuditTrailEvents["TaggedForGeneration"] = "VALUE_1_4346104_349";
        AuditTrailEvents["ReadyForSending"] = "VALUE_3_4346104_349";
    })(AuditTrailEvents = exports.AuditTrailEvents || (exports.AuditTrailEvents = {}));
    var AuditTrailFields;
    (function (AuditTrailFields) {
        AuditTrailFields["Transaction"] = "custrecord_psg_ei_audit_transaction";
        AuditTrailFields["Event"] = "custrecord_psg_ei_audit_event";
        AuditTrailFields["Owner"] = "custrecord_psg_ei_audit_owner";
        AuditTrailFields["Details"] = "custrecord_psg_ei_audit_details";
    })(AuditTrailFields = exports.AuditTrailFields || (exports.AuditTrailFields = {}));
});
