/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ItemCodeFields = exports.ItemCodeTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ItemCodeTable = "customrecord_fte_itemcode";
    var ItemCodeFields;
    (function (ItemCodeFields) {
        ItemCodeFields["Id"] = "id";
        ItemCodeFields["Code"] = "custrecord_fte_itemcode_t_code";
        ItemCodeFields["Name"] = "name";
    })(ItemCodeFields = exports.ItemCodeFields || (exports.ItemCodeFields = {}));
});
