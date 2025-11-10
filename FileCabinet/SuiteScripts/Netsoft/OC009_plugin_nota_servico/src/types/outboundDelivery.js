/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.OutboundDeliveryStatusEnum = exports.OutboundDeliveryTable = exports.OutboundDeliveryCustomTransactionType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.OutboundDeliveryCustomTransactionType = "customsale_brl_outbound_delivery";
    exports.OutboundDeliveryTable = "transaction";
    // Stryker restore all
    var OutboundDeliveryStatusEnum;
    (function (OutboundDeliveryStatusEnum) {
        OutboundDeliveryStatusEnum["NotStarted"] = "A";
        OutboundDeliveryStatusEnum["SentForCertification"] = "B";
        OutboundDeliveryStatusEnum["Certified"] = "C";
        OutboundDeliveryStatusEnum["Rejected"] = "D";
        OutboundDeliveryStatusEnum["Canceled"] = "E";
    })(OutboundDeliveryStatusEnum = exports.OutboundDeliveryStatusEnum || (exports.OutboundDeliveryStatusEnum = {}));
});
