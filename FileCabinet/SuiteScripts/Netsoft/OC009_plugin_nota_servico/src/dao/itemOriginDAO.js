/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../types/item", "../types/itemOrigin", "./dao"], function (require, exports, item_1, itemOrigin_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCodeFromItemOriginById = exports.queryItemOrigin = void 0;
    var queryItemOrigin = function () {
        var itemOrigin = [];
        var queryWrapper = new dao_1.QueryWrapper();
        var result = queryWrapper.runSuiteQL("\n        SELECT \n            ".concat(item_1.ItemOriginFields.Id, ",  \n            SUBSTR(").concat(item_1.ItemOriginFields.Name, ", 0,1) AS code, \n        FROM \n            ").concat(itemOrigin_1.ItemOriginTable, "\n    "));
        result.forEach(function (result) {
            itemOrigin.push({ code: result["code"], id: result["id"] });
        });
        return itemOrigin;
    };
    exports.queryItemOrigin = queryItemOrigin;
    var queryCodeFromItemOriginById = function (id) {
        if (!id) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var result = queryWrapper.runSuiteQL("\n        SELECT \n            SUBSTR(".concat(item_1.ItemOriginFields.Name, ", 0,1) AS code, \n        FROM \n            ").concat(itemOrigin_1.ItemOriginTable, "\n        WHERE\n            ").concat(item_1.ItemOriginFields.Id, " = ").concat(id, "\n    "));
        var code = null;
        if (result && result.length > 0) {
            code = result[0]["code"];
        }
        return code;
    };
    exports.queryCodeFromItemOriginById = queryCodeFromItemOriginById;
});
