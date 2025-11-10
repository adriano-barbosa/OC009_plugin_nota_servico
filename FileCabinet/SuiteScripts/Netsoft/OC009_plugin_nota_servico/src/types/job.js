/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.JobFields = exports.JobTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.JobTable = "job";
    var JobFields;
    (function (JobFields) {
        JobFields["Id"] = "id";
        JobFields["DefaultBillingAddress"] = "defaultbillingaddress";
        JobFields["DefaultShippingAddress"] = "defaultshippingaddress";
    })(JobFields = exports.JobFields || (exports.JobFields = {}));
});
// Stryker restore all
