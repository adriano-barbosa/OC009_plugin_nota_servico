/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InboundDeliveryStatusEnum = exports.InboundDeliveryTable = exports.InboundDeliveryCreditCustomTransactionType = exports.InboundDeliveryCustomTransactionType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InboundDeliveryCustomTransactionType = "custompurchase_brl_inbound_delivery";
    exports.InboundDeliveryCreditCustomTransactionType = "custompurchase_brl_inbound_dlvry_cred";
    exports.InboundDeliveryTable = "transaction";
    // Stryker restore all
    var InboundDeliveryStatusEnum;
    (function (InboundDeliveryStatusEnum) {
        InboundDeliveryStatusEnum["NotStarted"] = "A";
        InboundDeliveryStatusEnum["SentForCertification"] = "B";
        InboundDeliveryStatusEnum["Certified"] = "C";
        InboundDeliveryStatusEnum["Rejected"] = "D";
        InboundDeliveryStatusEnum["Canceled"] = "E";
    })(InboundDeliveryStatusEnum = exports.InboundDeliveryStatusEnum || (exports.InboundDeliveryStatusEnum = {}));
});
