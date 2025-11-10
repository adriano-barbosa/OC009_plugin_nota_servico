/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/url", "N/https", "../../constants"], function (require, exports, tslib_1, url, https, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createSalesDiscountRequest = exports.getInstallments = exports.SALES_DISCOUNT_SS_DEPLOY_ID = exports.SALES_DISCOUNT_SS_SCRIPT_ID = void 0;
    url = tslib_1.__importStar(url);
    https = tslib_1.__importStar(https);
    exports.SALES_DISCOUNT_SS_SCRIPT_ID = "customscript_brl_ss_sales_discount";
    exports.SALES_DISCOUNT_SS_DEPLOY_ID = "customdeploy_brl_ss_sales_discount";
    async function getInstallments(options) {
        var _a;
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SALES_DISCOUNT_ENDPOINTS.INSTALLMENTS,
                    params: {
                        page: options.page,
                        pageSize: options.pageSize,
                        subsidiaryId: options.subsidiaryId,
                        dateRange: options.dateRange,
                        customerId: options.customerId,
                        ...(((_a = options.sort) === null || _a === void 0 ? void 0 : _a.column) && { sort: options.sort })
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return { total: 0, installments: [] };
        }
    }
    exports.getInstallments = getInstallments;
    async function createSalesDiscountRequest(salesDiscountRequestParams) {
        const URL = getSuiteletUrl();
        const response = await https.post.promise({
            url: URL,
            body: JSON.stringify({
                endpoint: constants_1.SALES_DISCOUNT_ENDPOINTS.CREATE_REQUEST,
                params: salesDiscountRequestParams
            })
        });
        return JSON.parse(response.body);
    }
    exports.createSalesDiscountRequest = createSalesDiscountRequest;
    function getSuiteletUrl() {
        return url.resolveScript({
            scriptId: exports.SALES_DISCOUNT_SS_SCRIPT_ID,
            deploymentId: exports.SALES_DISCOUNT_SS_DEPLOY_ID,
            returnExternalUrl: false
        });
    }
});
