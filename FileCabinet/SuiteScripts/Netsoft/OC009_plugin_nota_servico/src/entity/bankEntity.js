/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/bankDAO"], function (require, exports, bankDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getDeliveryFileFolderByBankingInformationId = exports.getBankById = exports.BANCO_DO_BRASIL_ISPB_CODE = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BANCO_DO_BRASIL_ISPB_CODE = "0";
    var getBankById = function (id) {
        return (0, bankDAO_1.queryBankById)(id);
    };
    exports.getBankById = getBankById;
    var getDeliveryFileFolderByBankingInformationId = function (bankingInformationId) {
        return (0, bankDAO_1.queryDeliveryFileFolderByBankingInformationId)(bankingInformationId);
    };
    exports.getDeliveryFileFolderByBankingInformationId = getDeliveryFileFolderByBankingInformationId;
});
