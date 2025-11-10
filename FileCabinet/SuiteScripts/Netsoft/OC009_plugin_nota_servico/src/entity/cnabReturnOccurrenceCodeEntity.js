/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/cnabReturnOccurrenceCodeDAO", "../lib/clientCacheLib"], function (require, exports, cnabReturnOccurrenceCodeDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = exports.hasCnabReturnOccurenceCodeWithCodeBanksAndStandard = void 0;
    var getCnabReturnOccurrenceCodeByCnabStandardAndBankIspbCache = new clientCacheLib_1.ClientCache();
    var hasCnabReturnOccurenceCodeWithCodeBanksAndStandard = function (code, bankIds, cnabStandard, cnabReturnOccurrenceCodeId) {
        if (!code || !cnabStandard || !bankIds || bankIds.length === 0) {
            return false;
        }
        var cnabReturnOccurenceCode = (0, cnabReturnOccurrenceCodeDAO_1.queryCnabReturnOccurenceCodeByCodeBanksAndStandard)(code, bankIds, cnabStandard, cnabReturnOccurrenceCodeId);
        return cnabReturnOccurenceCode.length > 0;
    };
    exports.hasCnabReturnOccurenceCodeWithCodeBanksAndStandard = hasCnabReturnOccurenceCodeWithCodeBanksAndStandard;
    var getCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = function (cnabStandard, bankExternalId) {
        if (!cnabStandard || !bankExternalId) {
            return {};
        }
        return getCnabReturnOccurrenceCodeByCnabStandardAndBankIspbCache.get({
            key: "".concat(cnabStandard, "-").concat(bankExternalId),
            loader: function () { return (0, cnabReturnOccurrenceCodeDAO_1.queryCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId)(cnabStandard, bankExternalId); }
        });
    };
    exports.getCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId = getCnabReturnOccurrenceCodeByCnabStandardAndBankExternalId;
});
