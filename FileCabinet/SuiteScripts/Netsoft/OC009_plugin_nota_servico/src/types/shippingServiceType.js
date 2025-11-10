/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ShippingServiceTypeFields = exports.ShippingServiceTypeTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ShippingServiceTypeTable = "customlist_brl_shipping_service_type";
    var ShippingServiceTypeFields;
    (function (ShippingServiceTypeFields) {
        ShippingServiceTypeFields["Id"] = "id";
        ShippingServiceTypeFields["Name"] = "name";
    })(ShippingServiceTypeFields = exports.ShippingServiceTypeFields || (exports.ShippingServiceTypeFields = {}));
});
