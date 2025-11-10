/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/https", "./spaServices", "../constants"], function (require, exports, tslib_1, https, spaServices_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTranslations = exports.getTranslation = void 0;
    https = tslib_1.__importStar(https);
    let translationsMap = {};
    const getTranslation = (key, params) => {
        let translation = translationsMap[key];
        if (params && translation) {
            params.forEach((param, index) => {
                translation = translation.replace(`{${index + 1}}`, param);
            });
        }
        return translation;
    };
    exports.getTranslation = getTranslation;
    function getTranslations(keys) {
        const response = https.post({
            url: (0, spaServices_1.getSuiteletUrl)(),
            body: JSON.stringify({
                endpoint: constants_1.SPA_ENDPOINTS.TRANSLATIONS,
                params: keys
            })
        });
        translationsMap = JSON.parse(response.body);
    }
    exports.getTranslations = getTranslations;
});
