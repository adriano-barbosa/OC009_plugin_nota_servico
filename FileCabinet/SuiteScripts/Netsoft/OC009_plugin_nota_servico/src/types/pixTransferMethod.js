/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PixTransferMethodValues = exports.PixTransferMethodFields = exports.PixTransferMethodList = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.PixTransferMethodList = "customlist_brl_pix_transfer_method";
    var PixTransferMethodFields;
    (function (PixTransferMethodFields) {
        PixTransferMethodFields["Id"] = "id";
        PixTransferMethodFields["ScriptId"] = "scriptid";
    })(PixTransferMethodFields = exports.PixTransferMethodFields || (exports.PixTransferMethodFields = {}));
    var PixTransferMethodValues;
    (function (PixTransferMethodValues) {
        PixTransferMethodValues["PixTransferMethodCodeStatic"] = "BRL_PIX_TRANSFER_METHOD_CODE_STATIC";
        PixTransferMethodValues["PixTransferMethodCodeDynamic"] = "BRL_PIX_TRANSFER_METHOD_CODE_DYNAMIC";
        PixTransferMethodValues["PixTransferMethodCodeTransfer"] = "BRL_PIX_TRANSFER_METHOD_CODE_TRANSFER";
    })(PixTransferMethodValues = exports.PixTransferMethodValues || (exports.PixTransferMethodValues = {}));
});
