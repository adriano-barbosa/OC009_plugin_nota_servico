/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../runtime/runtime"], function (require, exports, runtime_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isUnsupportedRole = void 0;
    function isUnsupportedRole() {
        return runtime_1.Runtime.isEmployeeCenter() || runtime_1.Runtime.isCustomerCenter() || runtime_1.Runtime.isVendorCenter();
    }
    exports.isUnsupportedRole = isUnsupportedRole;
});
