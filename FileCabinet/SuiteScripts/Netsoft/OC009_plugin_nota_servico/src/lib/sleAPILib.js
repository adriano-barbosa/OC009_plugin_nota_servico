/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/requireLib"], function (require, exports, requireLib) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSLEApiAdditionalTaxDetails = exports.loadSleApi = exports.TAX_CODES = exports.TYPE_OF_DATE_VALUE = exports.TYPE_OF_DATE = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var SLE_API_PATH = "SuiteApps/com.netsuite.fasttaxengine/src/api/additionalTaxDetailsApi";
    var globalSleApi = null;
    exports.TYPE_OF_DATE = "TYPE_OF_DATE";
    exports.TYPE_OF_DATE_VALUE = {
        CERTIFICATION: "CERTIFICATION",
        PAYMENT: "PAYMENT"
    };
    exports.TAX_CODES = {
        CSRF_RETIDO_BR: "CSRF_RETIDO_BR",
        CSRF_RETIDO_COMPRA_BR: "CSRF_RETIDO_COMPRA_BR",
        IRRF_PJ_RETIDO_BR: "IRRF_PJ_RETIDO_BR",
        IRRF_PJ_RETIDO_COMPRA_BR: "IRRF_PJ_RETIDO_COMPRA_BR",
        ICMS_IMPORTACAO_BENS_BR: "ICMS_IMPORTACAO_BENS_BR",
        ICMS_ST_BR: "ICMS_ST_BR",
        ICMS_DIFAL_BR: "ICMS_DIFAL_BR",
        FCP_ST_BR: "FCP_ST_BR",
        ICMS_DESONERADO_BR: "ICMS_DESONERADO_BR",
        CIDE_IMPORTACAO_BR: "CIDE_IMPORTACAO_BR",
        COFINS_IMPORTACAO_BENS_BR: "COFINS_IMPORTACAO_BENS_BR",
        II_IMPORTACAO_BENS_BR: "II_IMPORTACAO_BENS_BR",
        IPI_IMPORTACAO_BENS_BR: "IPI_IMPORTACAO_BENS_BR",
        PIS_IMPORTACAO_BENS_BR: "PIS_IMPORTACAO_BENS_BR"
    };
    var loadSleApi = function () {
        if (!globalSleApi) {
            globalSleApi = requireLib.getScriptModule(SLE_API_PATH);
        }
        return globalSleApi;
    };
    exports.loadSleApi = loadSleApi;
    var getSLEApiAdditionalTaxDetails = function (transactionId) {
        var sleApi = (0, exports.loadSleApi)();
        return sleApi.getAdditionalTaxDetails(transactionId);
    };
    exports.getSLEApiAdditionalTaxDetails = getSLEApiAdditionalTaxDetails;
});
