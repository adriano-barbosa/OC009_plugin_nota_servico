/**
 * Copyright (c) 2025, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/gnreProductCodeDAO"], function (require, exports, gnreProductCodeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.doesGnreProductCodeExistWithCode = exports.getAllGnreProductCodesSorted = void 0;
    var getAllGnreProductCodesSorted = function () {
        return (0, gnreProductCodeDAO_1.queryAllGnreProductCodesSorted)();
    };
    exports.getAllGnreProductCodesSorted = getAllGnreProductCodesSorted;
    var doesGnreProductCodeExistWithCode = function (code, internalId) {
        if (!internalId) {
            internalId = null;
        }
        var productWithSameCode = (0, gnreProductCodeDAO_1.queryGnreProductsByCodeExcludingInternalId)(code, internalId);
        return productWithSameCode.length > 0;
    };
    exports.doesGnreProductCodeExistWithCode = doesGnreProductCodeExistWithCode;
});
