/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/typeOfPaymentInformationDAO", "../lib/clientCacheLib", "../types/typeOfPaymentInformation"], function (require, exports, typeOfPaymentInformationDAO_1, clientCacheLib_1, typeOfPaymentInformation_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isBankAccountTypeOfPaymentInformation = exports.getTypeOfPaymentInformationScriptIdById = void 0;
    var typeOfPaymentInformationCache = new clientCacheLib_1.ClientCache();
    var getTypeOfPaymentInformationScriptIdById = function (id) {
        if (!id) {
            return null;
        }
        return typeOfPaymentInformationCache.get({
            key: id.toString(),
            loader: function () { return (0, typeOfPaymentInformationDAO_1.queryTypeOfPaymentInformationScriptIdById)(id); }
        });
    };
    exports.getTypeOfPaymentInformationScriptIdById = getTypeOfPaymentInformationScriptIdById;
    var isBankAccountTypeOfPaymentInformation = function (typeOfPaymentInformationId) {
        var typeOfPaymentInformationExternalId = (0, exports.getTypeOfPaymentInformationScriptIdById)(typeOfPaymentInformationId);
        var typeOfPaymentInfomationBankAccountsOptions = [typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.ContaCorrente, typeOfPaymentInformation_1.TypeOfPaymentInformationOptions.ContaPoupanca];
        return typeOfPaymentInfomationBankAccountsOptions.indexOf(typeOfPaymentInformationExternalId) > -1;
    };
    exports.isBankAccountTypeOfPaymentInformation = isBankAccountTypeOfPaymentInformation;
});
