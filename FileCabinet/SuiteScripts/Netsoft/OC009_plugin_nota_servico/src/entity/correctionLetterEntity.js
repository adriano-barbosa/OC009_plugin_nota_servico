/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/correctionLetterDAO", "../dao/transactionDAO", "../enum/certifiedEDocumentStatusEnum", "../types/eDocumentCategory"], function (require, exports, correctionLetterDAO_1, transactionDAO_1, certifiedEDocumentStatusEnum_1, eDocumentCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionCustomDataSourceCorrectionLetterFields = exports.isCorrectionLetterAllowed = exports.getLastCorrectionLetterSequenceNumber = exports.createFromTransaction = void 0;
    var createFromTransaction = function (transactionId) {
        if (!transactionId)
            return null;
        if (!(0, exports.isCorrectionLetterAllowed)(transactionId))
            return null;
        return (0, correctionLetterDAO_1.createCorrectionLetterTransactionFromTransaction)(transactionId);
    };
    exports.createFromTransaction = createFromTransaction;
    var getLastCorrectionLetterSequenceNumber = function (transactionId) {
        if (!transactionId)
            return null;
        return (0, correctionLetterDAO_1.queryLastCorrectionLetterSequenceNumberFromTransaction)(transactionId);
    };
    exports.getLastCorrectionLetterSequenceNumber = getLastCorrectionLetterSequenceNumber;
    var isCorrectionLetterAllowed = function (transactionId) {
        if (!transactionId)
            return false;
        var transactionData = (0, transactionDAO_1.queryTransactionEDocumentStatusAndCategory)(transactionId);
        var isGoodsTransaction = (transactionData === null || transactionData === void 0 ? void 0 : transactionData.categoryExternalId) == eDocumentCategory_1.EDocumentCategoryExternalId.Goods;
        var sequenceNumber = (0, exports.getLastCorrectionLetterSequenceNumber)(transactionId);
        return (transactionData === null || transactionData === void 0 ? void 0 : transactionData.status) == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Certified && isGoodsTransaction && sequenceNumber < 20;
    };
    exports.isCorrectionLetterAllowed = isCorrectionLetterAllowed;
    var getTransactionCustomDataSourceCorrectionLetterFields = function (transactionId) {
        return (0, correctionLetterDAO_1.queryTransactionCustomDataSourceCorrectionLetterFieldsSuiteQL)(transactionId);
    };
    exports.getTransactionCustomDataSourceCorrectionLetterFields = getTransactionCustomDataSourceCorrectionLetterFields;
});
