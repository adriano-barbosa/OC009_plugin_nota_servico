/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/bankGlSubaccountDAO"], function (require, exports, bankGlSubaccountDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBankGlSubaccountByCnabDeliveryFileId = exports.getBankGlIdsByBankingInformation = void 0;
    var getBankGlIdsByBankingInformation = function (bankingInformationId) {
        return (0, bankGlSubaccountDAO_1.queryBankGlIdsByBankingInformation)(bankingInformationId);
    };
    exports.getBankGlIdsByBankingInformation = getBankGlIdsByBankingInformation;
    var getBankGlSubaccountByCnabDeliveryFileId = function (cnabDeliveryFileId, subsidiary) {
        return (0, bankGlSubaccountDAO_1.queryBankGlSubaccountByCnabDeliveryFileId)(cnabDeliveryFileId, subsidiary);
    };
    exports.getBankGlSubaccountByCnabDeliveryFileId = getBankGlSubaccountByCnabDeliveryFileId;
});
