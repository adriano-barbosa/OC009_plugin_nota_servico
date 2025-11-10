/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/url", "N/https", "../../constants"], function (require, exports, tslib_1, url, https, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createCnabDeliveryFileRequest = exports.getDeliveryLayoutByBankInfoAndCnabStandard = exports.getBankingInformationBySubsidiaries = exports.CNAB_SS_DEPLOY_ID = exports.CNAB_SS_SCRIPT_ID = void 0;
    url = tslib_1.__importStar(url);
    https = tslib_1.__importStar(https);
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CNAB_SS_SCRIPT_ID = "customscript_brl_ss_cnab";
    exports.CNAB_SS_DEPLOY_ID = "customdeploy_brl_ss_cnab";
    // Stryker restore all
    async function getBankingInformationBySubsidiaries(subsidiariesIds, cnabStandard = null) {
        try {
            const URL = getSuiteletUrl();
            const response = await https.post.promise({
                url: URL,
                body: JSON.stringify({
                    endpoint: constants_1.CNAB_ENDPOINTS.BANKING_INFORMATION,
                    params: {
                        subsidiaries: subsidiariesIds,
                        cnabStandard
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
    exports.getBankingInformationBySubsidiaries = getBankingInformationBySubsidiaries;
    async function getDeliveryLayoutByBankInfoAndCnabStandard(cnabStandard, bankInfoId) {
        try {
            const URL = getSuiteletUrl();
            const response = await https.post.promise({
                url: URL,
                body: JSON.stringify({
                    endpoint: constants_1.CNAB_ENDPOINTS.LAYOUT,
                    params: {
                        cnabStandard,
                        bankInfoId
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
    exports.getDeliveryLayoutByBankInfoAndCnabStandard = getDeliveryLayoutByBankInfoAndCnabStandard;
    async function createCnabDeliveryFileRequest(options) {
        const URL = getSuiteletUrl();
        const response = await https.post.promise({
            url: URL,
            body: JSON.stringify({
                endpoint: constants_1.CNAB_ENDPOINTS.CREATE_REQUEST,
                params: {
                    subsidiaryId: options.subsidiaryId,
                    fileLayout: options.fileLayout,
                    cnabStandard: options.cnabStandard,
                    generationPurpose: options.generationPurpose,
                    installments: options.installments,
                    totalAmount: options.totalAmount,
                    bankInfoId: options.bankInfoId,
                    startDate: options.startDate,
                    endDate: options.endDate,
                    ...(options.paymentData && { paymentData: options.paymentData })
                }
            })
        });
        return JSON.parse(response.body);
    }
    exports.createCnabDeliveryFileRequest = createCnabDeliveryFileRequest;
    function getSuiteletUrl() {
        return url.resolveScript({
            scriptId: exports.CNAB_SS_SCRIPT_ID,
            deploymentId: exports.CNAB_SS_DEPLOY_ID,
            returnExternalUrl: false
        });
    }
});
