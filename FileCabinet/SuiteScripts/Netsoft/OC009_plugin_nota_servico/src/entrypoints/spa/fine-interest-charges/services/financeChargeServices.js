/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/url", "N/https", "../../constants", "../../types"], function (require, exports, tslib_1, url, https, constants_1, types_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getFinanceChargeType = exports.createFineInterestCreationRequest = exports.FIN_CHARGES_SS_DEPLOY_ID = exports.FIN_CHARGES_SS_SCRIPT_ID = void 0;
    url = tslib_1.__importStar(url);
    https = tslib_1.__importStar(https);
    exports.FIN_CHARGES_SS_SCRIPT_ID = "customscript_brl_ss_fin_charges";
    exports.FIN_CHARGES_SS_DEPLOY_ID = "customdeploy_brl_ss_fin_charges";
    async function createFineInterestCreationRequest(options) {
        const URL = getSuiteletUrl();
        const response = await https.post.promise({
            url: URL,
            body: JSON.stringify({
                endpoint: constants_1.FIN_CHARGE_ENDPOINTS.CREATE_REQUEST,
                params: {
                    options: options
                }
            })
        });
        return JSON.parse(response.body);
    }
    exports.createFineInterestCreationRequest = createFineInterestCreationRequest;
    function getSuiteletUrl() {
        return url.resolveScript({
            scriptId: exports.FIN_CHARGES_SS_SCRIPT_ID,
            deploymentId: exports.FIN_CHARGES_SS_DEPLOY_ID,
            returnExternalUrl: false
        });
    }
    function getFinanceChargeType() {
        const type = new URLSearchParams(window.location.search).get("type");
        if (!!type && type === types_1.FinanceChargeType.Purchases) {
            return types_1.FinanceChargeType.Purchases;
        }
        else {
            return types_1.FinanceChargeType.Sales;
        }
    }
    exports.getFinanceChargeType = getFinanceChargeType;
});
