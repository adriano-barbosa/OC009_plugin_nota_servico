/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/requireLib", "../entity/fileEntity", "../const/constants"], function (require, exports, requireLib, fileEntity_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.registerCustomTransactionToElectronicInvoicing = exports.loadEIApi = void 0;
    var UUID_FILE_NAME = "de9f590c-62a5-4801-b0e1-14fbed39f9a6";
    var API_FILE_NAME = "manage_transaction_type";
    var globalEIApi = null;
    var loadEIApi = function (apiFilePath) {
        if (!globalEIApi) {
            globalEIApi = requireLib.getScriptModule(apiFilePath);
        }
        return globalEIApi;
    };
    exports.loadEIApi = loadEIApi;
    var registerCustomTransactionToElectronicInvoicing = function (customTransactionIds) {
        if (!customTransactionIds || customTransactionIds.length == 0)
            return null;
        var apiFilePath = (0, fileEntity_1.getApiFilePath)(UUID_FILE_NAME, API_FILE_NAME);
        var EIApi = (0, exports.loadEIApi)(apiFilePath);
        for (var _i = 0, customTransactionIds_1 = customTransactionIds; _i < customTransactionIds_1.length; _i++) {
            var customTransactionId = customTransactionIds_1[_i];
            EIApi.registerCustomTranType({
                tranTypeId: customTransactionId,
                bundleId: constants_1.Constants.SUITEAPP_ID,
                bundleName: constants_1.Constants.SUITEAPP_NAME
            });
        }
    };
    exports.registerCustomTransactionToElectronicInvoicing = registerCustomTransactionToElectronicInvoicing;
});
