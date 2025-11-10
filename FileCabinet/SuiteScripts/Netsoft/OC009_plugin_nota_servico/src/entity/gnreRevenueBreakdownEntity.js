/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/gnreRevenueBreakdownDAO"], function (require, exports, gnreRevenueBreakdownDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRevenueBreakdown = exports.getAllRevenueBreakdown = void 0;
    var getAllRevenueBreakdown = function () {
        return (0, gnreRevenueBreakdownDAO_1.queryAllRevenueBreakdown)();
    };
    exports.getAllRevenueBreakdown = getAllRevenueBreakdown;
    var getRevenueBreakdown = function (id) {
        return (0, gnreRevenueBreakdownDAO_1.queryRevenueBreakdown)(id);
    };
    exports.getRevenueBreakdown = getRevenueBreakdown;
});
