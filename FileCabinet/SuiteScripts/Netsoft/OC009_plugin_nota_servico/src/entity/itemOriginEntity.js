/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../dao/itemOriginDAO", "../lib/clientCacheLib"], function (require, exports, tslib_1, itemOriginDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getItemOriginIdMapping = exports.getCodeFromItemOriginById = exports.getItemOriginCodeMapping = void 0;
    var getCodeFromItemOriginByIdCache = new clientCacheLib_1.ClientCache();
    var getItemOriginCodeMapping = function () {
        var itemOrign = (0, itemOriginDAO_1.queryItemOrigin)();
        return itemOrign.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.code] = current.id, _a));
        }, {});
    };
    exports.getItemOriginCodeMapping = getItemOriginCodeMapping;
    var getCodeFromItemOriginById = function (id) {
        if (!id) {
            return null;
        }
        return getCodeFromItemOriginByIdCache.get({
            key: String(id),
            loader: function () { return (0, itemOriginDAO_1.queryCodeFromItemOriginById)(id); }
        });
    };
    exports.getCodeFromItemOriginById = getCodeFromItemOriginById;
    var getItemOriginIdMapping = function () {
        var itemOrign = (0, itemOriginDAO_1.queryItemOrigin)();
        return itemOrign.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.id] = current.code, _a));
        }, {});
    };
    exports.getItemOriginIdMapping = getItemOriginIdMapping;
});
