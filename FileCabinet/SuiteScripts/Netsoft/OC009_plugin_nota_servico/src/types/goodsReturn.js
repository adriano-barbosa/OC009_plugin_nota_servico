/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GoodsReturnStatusEnum = exports.GoodsReturnTable = exports.GoodsReturnCustomTransactionType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.GoodsReturnCustomTransactionType = "customsale_brl_goods_return";
    exports.GoodsReturnTable = "transaction";
    // Stryker restore all
    var GoodsReturnStatusEnum;
    (function (GoodsReturnStatusEnum) {
        GoodsReturnStatusEnum["NotStarted"] = "A";
        GoodsReturnStatusEnum["SentForCertification"] = "B";
        GoodsReturnStatusEnum["Certified"] = "C";
        GoodsReturnStatusEnum["Rejected"] = "D";
        GoodsReturnStatusEnum["Canceled"] = "E";
    })(GoodsReturnStatusEnum = exports.GoodsReturnStatusEnum || (exports.GoodsReturnStatusEnum = {}));
});
