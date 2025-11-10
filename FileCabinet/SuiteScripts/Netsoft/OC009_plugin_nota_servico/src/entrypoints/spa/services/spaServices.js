/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/url", "N/https", "../constants"], function (require, exports, tslib_1, url, https, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSuiteletUrl = exports.getInstallments = exports.getEntitiesBySubsidiaryAndName = exports.getVendorsBySubsidiaryAndName = exports.getCustomersBySubsidiaryAndName = exports.getSubsidiaries = exports.SPA_SS_DEPLOY_ID = exports.SPA_SS_SCRIPT_ID = void 0;
    url = tslib_1.__importStar(url);
    https = tslib_1.__importStar(https);
    exports.SPA_SS_SCRIPT_ID = "customscript_brl_ss_spa";
    exports.SPA_SS_DEPLOY_ID = "customdeploy_brl_ss_spa";
    async function getSubsidiaries() {
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SPA_ENDPOINTS.SUBSIDIARIES,
                    params: {}
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return [];
        }
    }
    exports.getSubsidiaries = getSubsidiaries;
    async function getCustomersBySubsidiaryAndName(subsidiaryId, name) {
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SPA_ENDPOINTS.CUSTOMERS,
                    params: {
                        subsidiary: subsidiaryId,
                        name: name
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return [];
        }
    }
    exports.getCustomersBySubsidiaryAndName = getCustomersBySubsidiaryAndName;
    async function getVendorsBySubsidiaryAndName(subsidiaryId, name) {
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SPA_ENDPOINTS.VENDORS,
                    params: {
                        subsidiary: subsidiaryId,
                        name: name
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return [];
        }
    }
    exports.getVendorsBySubsidiaryAndName = getVendorsBySubsidiaryAndName;
    async function getEntitiesBySubsidiaryAndName(subsidiaries, name, entityTypes) {
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SPA_ENDPOINTS.ENTITIES,
                    params: {
                        subsidiaries: subsidiaries,
                        name: name,
                        entityTypes: entityTypes
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return [];
        }
    }
    exports.getEntitiesBySubsidiaryAndName = getEntitiesBySubsidiaryAndName;
    async function getInstallments(options) {
        var _a;
        try {
            const response = await https.post.promise({
                url: getSuiteletUrl(),
                body: JSON.stringify({
                    endpoint: constants_1.SPA_ENDPOINTS.INSTALLMENTS,
                    params: {
                        transactionType: options.transactionType,
                        page: options.page,
                        pageSize: options.pageSize,
                        subsidiaries: options.subsidiaries,
                        dateRange: options.dateRange,
                        entities: options.entities,
                        bankInfo: options.bankInfo,
                        cnabStandard: options.cnabStandard,
                        purposeOfFileGeneration: options.purposeOfFileGeneration,
                        calculateFinanceCharge: options.calculateFinanceCharge,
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
    function getSuiteletUrl() {
        return url.resolveScript({
            scriptId: exports.SPA_SS_SCRIPT_ID,
            deploymentId: exports.SPA_SS_DEPLOY_ID,
            returnExternalUrl: false
        });
    }
    exports.getSuiteletUrl = getSuiteletUrl;
});
