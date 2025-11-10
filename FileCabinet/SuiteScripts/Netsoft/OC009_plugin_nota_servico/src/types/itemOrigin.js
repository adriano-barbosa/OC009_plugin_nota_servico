/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ItemOriginFields = exports.ItemOriginCodes = exports.ItemOriginTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ItemOriginTable = "customlist_brl_item_origin";
    exports.ItemOriginCodes = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
    var ItemOriginFields;
    (function (ItemOriginFields) {
        ItemOriginFields["Id"] = "id";
        ItemOriginFields["Name"] = "name";
    })(ItemOriginFields = exports.ItemOriginFields || (exports.ItemOriginFields = {}));
});
// Stryker restore all
