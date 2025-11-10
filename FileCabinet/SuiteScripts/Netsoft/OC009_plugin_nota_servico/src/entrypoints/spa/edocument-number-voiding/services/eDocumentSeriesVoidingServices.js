/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/url", "N/https", "../../constants"], function (require, exports, tslib_1, url, https, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createNumberVoidingRequest = exports.searchEDocNumbersToVoid = exports.getEDocumentSeriesBySubsidiary = exports.EDOC_NUM_VOID_SS_DEPLOY_ID = exports.EDOC_NUM_VOID_SS_SCRIPT_ID = void 0;
    url = tslib_1.__importStar(url);
    https = tslib_1.__importStar(https);
    exports.EDOC_NUM_VOID_SS_SCRIPT_ID = "customscript_brl_ss_edoc_num_void";
    exports.EDOC_NUM_VOID_SS_DEPLOY_ID = "customdeploy_brl_ss_edoc_num_void";
    async function getEDocumentSeriesBySubsidiary(subsidiaryId) {
        try {
            const URL = getSuiteletUrl();
            const response = await https.post.promise({
                url: URL,
                body: JSON.stringify({
                    endpoint: constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.SERIES,
                    params: {
                        subsidiary: subsidiaryId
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
    exports.getEDocumentSeriesBySubsidiary = getEDocumentSeriesBySubsidiary;
    async function searchEDocNumbersToVoid(options) {
        try {
            const URL = getSuiteletUrl();
            const response = await https.post.promise({
                url: URL,
                body: JSON.stringify({
                    endpoint: constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.NUMBERS_TO_VOID,
                    params: {
                        subsidiary: options.subsidiary,
                        eDocumentSeries: options.eDocumentSeries,
                        dateRange: options.dateRange
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return { numbers: [], total: 0 };
        }
    }
    exports.searchEDocNumbersToVoid = searchEDocNumbersToVoid;
    async function createNumberVoidingRequest(options) {
        try {
            const URL = getSuiteletUrl();
            const response = await https.post.promise({
                url: URL,
                body: JSON.stringify({
                    endpoint: constants_1.EDOC_NUMBER_VOIDING_ENDPOINTS.VOID_NUMBERS,
                    params: {
                        subsidiary: options.subsidiary,
                        eDocumentSeries: options.eDocumentSeries,
                        numbersToVoid: options.numbersToVoid
                    }
                })
            });
            return JSON.parse(response.body);
        }
        catch (error) {
            console.log(error);
            return null;
        }
    }
    exports.createNumberVoidingRequest = createNumberVoidingRequest;
    function getSuiteletUrl() {
        return url.resolveScript({
            scriptId: exports.EDOC_NUM_VOID_SS_SCRIPT_ID,
            deploymentId: exports.EDOC_NUM_VOID_SS_DEPLOY_ID,
            returnExternalUrl: false
        });
    }
});
