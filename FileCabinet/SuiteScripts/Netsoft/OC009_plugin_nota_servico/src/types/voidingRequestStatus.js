/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VoidingRequestStatusValues = exports.VoidingRequestStatusFields = exports.VoidingRequestStatusList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.VoidingRequestStatusList = "customlist_brl_voiding_request_status";
    var VoidingRequestStatusFields;
    (function (VoidingRequestStatusFields) {
        VoidingRequestStatusFields["Id"] = "id";
        VoidingRequestStatusFields["ScriptId"] = "scriptid";
    })(VoidingRequestStatusFields = exports.VoidingRequestStatusFields || (exports.VoidingRequestStatusFields = {}));
    var VoidingRequestStatusValues;
    (function (VoidingRequestStatusValues) {
        VoidingRequestStatusValues["Pending"] = "BRL_VOIDING_REQUEST_STATUS_PENDING";
        VoidingRequestStatusValues["Processing"] = "BRL_VOIDING_REQUEST_STATUS_PROCESSING";
        VoidingRequestStatusValues["Completed"] = "BRL_VOIDING_REQUEST_STATUS_COMPLETED";
        VoidingRequestStatusValues["Failed"] = "BRL_VOIDING_REQUEST_STATUS_FAILED";
    })(VoidingRequestStatusValues = exports.VoidingRequestStatusValues || (exports.VoidingRequestStatusValues = {}));
});
