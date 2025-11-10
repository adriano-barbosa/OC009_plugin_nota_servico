/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ReturnOccurrenceStatusFields = exports.ReturnOccurrenceStatusEnum = exports.ReturnOccurrenceStatusList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ReturnOccurrenceStatusList = "customlist_brl_ret_occurrence_status";
    var ReturnOccurrenceStatusEnum;
    (function (ReturnOccurrenceStatusEnum) {
        ReturnOccurrenceStatusEnum["Registered"] = "BRL_RET_OCCURRENCE_STATUS_REGISTERED";
        ReturnOccurrenceStatusEnum["Rejected"] = "BRL_RET_OCCURRENCE_STATUS_REJECTED";
        ReturnOccurrenceStatusEnum["Paid"] = "BRL_RET_OCCURRENCE_STATUS_PAID";
        ReturnOccurrenceStatusEnum["WrittenOff"] = "BRL_RET_OCCURRENCE_STATUS_WRITTEN_OFF";
    })(ReturnOccurrenceStatusEnum = exports.ReturnOccurrenceStatusEnum || (exports.ReturnOccurrenceStatusEnum = {}));
    var ReturnOccurrenceStatusFields;
    (function (ReturnOccurrenceStatusFields) {
        ReturnOccurrenceStatusFields["Id"] = "id";
        ReturnOccurrenceStatusFields["ScriptId"] = "scriptid";
    })(ReturnOccurrenceStatusFields = exports.ReturnOccurrenceStatusFields || (exports.ReturnOccurrenceStatusFields = {}));
});
