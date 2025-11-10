/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/billingPortfolioDAO"], function (require, exports, billingPortfolioDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBillingPortfolioById = void 0;
    var getBillingPortfolioById = function (id) {
        if (!id)
            return null;
        return (0, billingPortfolioDAO_1.queryBillingPortfolioById)(id);
    };
    exports.getBillingPortfolioById = getBillingPortfolioById;
});
