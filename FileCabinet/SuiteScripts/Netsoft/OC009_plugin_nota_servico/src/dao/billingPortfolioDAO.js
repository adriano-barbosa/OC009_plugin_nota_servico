/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/billingPortfolio", "./dao"], function (require, exports, billingPortfolio_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryBillingPortfolioById = void 0;
    var queryBillingPortfolioById = function (id) {
        if (!id) {
            return null;
        }
        var queryWrapper = new dao_1.QueryWrapper();
        var suiteQlQuery = "\n        SELECT\n\t\t\t".concat(billingPortfolio_1.BillingPortfolioRecordType, ".").concat(billingPortfolio_1.BillingPortfolioFields.Abbreviation, ",\n\t\t\t").concat(billingPortfolio_1.BillingPortfolioRecordType, ".").concat(billingPortfolio_1.BillingPortfolioFields.Code, ",\n\t\t\t").concat(billingPortfolio_1.BillingPortfolioRecordType, ".").concat(billingPortfolio_1.BillingPortfolioFields.Id, ",\n\t\t\t").concat(billingPortfolio_1.BillingPortfolioRecordType, ".").concat(billingPortfolio_1.BillingPortfolioFields.Name, "\n        FROM\n            ").concat(billingPortfolio_1.BillingPortfolioRecordType, " (NOLOCK)\n        WHERE\n            ").concat(billingPortfolio_1.BillingPortfolioRecordType, ".").concat(billingPortfolio_1.BillingPortfolioFields.Id, " = ").concat(id, "\n    ");
        var queryResult = queryWrapper.runSuiteQL(suiteQlQuery);
        if (queryResult && queryResult.length > 0) {
            return {
                id: queryResult[0][billingPortfolio_1.BillingPortfolioFields.Id],
                name: queryResult[0][billingPortfolio_1.BillingPortfolioFields.Name],
                code: queryResult[0][billingPortfolio_1.BillingPortfolioFields.Code],
                abbreviation: queryResult[0][billingPortfolio_1.BillingPortfolioFields.Abbreviation]
            };
        }
        return null;
    };
    exports.queryBillingPortfolioById = queryBillingPortfolioById;
});
