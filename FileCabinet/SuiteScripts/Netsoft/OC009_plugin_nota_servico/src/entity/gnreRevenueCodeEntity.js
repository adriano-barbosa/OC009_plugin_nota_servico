/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/gnreRevenueCodeDAO"], function (require, exports, gnreRevenueCodeDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getAllRevenueCode = void 0;
    var getAllRevenueCode = function () {
        return (0, gnreRevenueCodeDAO_1.queryAllRevenueCodes)();
    };
    exports.getAllRevenueCode = getAllRevenueCode;
});
