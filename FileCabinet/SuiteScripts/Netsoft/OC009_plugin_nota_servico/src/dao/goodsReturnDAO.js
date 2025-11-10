/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/record", "../enum/certifiedEDocumentStatusEnum", "../lib/fieldUtilsLib", "./dao", "../types/transaction", "./transactionNatureDAO", "./eDocumentCategoryDAO", "../types/eDocumentCategory", "../lib/transactionLib", "../types/goodsReturn", "../types/transactionNature", "./transactionDAO", "../entity/cfopDeterminationRuleEntity"], function (require, exports, record, certifiedEDocumentStatusEnum_1, fieldUtilsLib_1, dao_1, transaction_1, transactionNatureDAO_1, eDocumentCategoryDAO_1, eDocumentCategory_1, transactionLib_1, goodsReturn_1, transactionNature_1, transactionDAO_1, cfopDeterminationRuleEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.removeAppliedTransactionsFromGoodsReturn = exports.setReferencedElectronicInvoice = exports.setItemsCfop = exports.queryNotCanceledGoodsReturnByInvoiceId = exports.transformFromInvoice = void 0;
    var transformFromInvoice = function (invoiceId) {
        var goodsReturn = record.transform({
            fromType: record.Type.INVOICE,
            fromId: invoiceId,
            toType: goodsReturn_1.GoodsReturnCustomTransactionType,
            isDynamic: false
        });
        var transactionAccountId = (0, transactionDAO_1.queryTransactionAccountId)(invoiceId);
        if (transactionAccountId) {
            goodsReturn.setValue({
                fieldId: transaction_1.TransactionStandardFields.Account,
                value: transactionAccountId
            });
        }
        goodsReturn.setValue({
            fieldId: transaction_1.TransactionEIFields.GeneratePdf,
            value: false
        });
        goodsReturn.setValue({
            fieldId: transaction_1.TransactionEIFields.IsDigitallySigned,
            value: false
        });
        goodsReturn.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentStatus,
            value: new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted)
        });
        var goodsCategory = (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods);
        goodsReturn.setValue({
            fieldId: transaction_1.TransactionFields.EDocumentCategory,
            value: goodsCategory === null || goodsCategory === void 0 ? void 0 : goodsCategory.id
        });
        (0, exports.setReferencedElectronicInvoice)(goodsReturn);
        var goodsReturnTransactionNature = (0, transactionNatureDAO_1.queryTransactionNatureByExternalId)(transactionNature_1.TransactionNatureExternalId.NotaFiscalDevolucao);
        if (goodsReturnTransactionNature) {
            goodsReturn.setValue({ fieldId: transaction_1.TransactionFields.TransactionNature, value: goodsReturnTransactionNature.id });
            (0, exports.setItemsCfop)(goodsReturn, goodsReturnTransactionNature.id);
        }
        (0, fieldUtilsLib_1.setFieldsBlank)(goodsReturn, [
            // Brazil Localization E-Document fields
            transaction_1.TransactionFields.CertificationDate,
            transaction_1.TransactionFields.CertificationProtocol,
            transaction_1.TransactionFields.AccessKey,
            transaction_1.TransactionFields.EDocumentXmlFile,
            transaction_1.TransactionFields.EDocumentPdfFile,
            transaction_1.TransactionFields.CancellationDate,
            transaction_1.TransactionFields.EDocumentCertificationReturnLink,
            // Electronic Invoicing fields
            transaction_1.TransactionEIFields.Status,
            transaction_1.TransactionEIFields.GeneratedEDocument,
            transaction_1.TransactionEIFields.CertifiedEDocument,
            transaction_1.TransactionEIFields.GeneratedPdfDocument,
            transaction_1.TransactionEIFields.EIContent
        ]);
        return goodsReturn.save();
    };
    exports.transformFromInvoice = transformFromInvoice;
    var queryNotCanceledGoodsReturnByInvoiceId = function (invoiceId) {
        if (!invoiceId)
            return null;
        var sql = "\n        SELECT \n            ".concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, "\n        FROM \n            ").concat(transaction_1.TransactionTable, " (NOLOCK) \n        INNER JOIN \n            ").concat(transaction_1.TransactionLineTable, " (NOLOCK) ON (").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.Transaction, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.Id, ")\n        LEFT JOIN \n            ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, " ON ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.Id, " = ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionFields.EDocumentStatus, "\n        WHERE \n            ").concat(transaction_1.TransactionLineTable, ".").concat(transaction_1.TransactionLineStandardFields.CreatedFrom, " = ").concat(invoiceId, " AND \n            ").concat(transaction_1.TransactionTable, ".").concat(transaction_1.TransactionStandardFields.RecordType, " = '").concat(goodsReturn_1.GoodsReturnCustomTransactionType, "' AND\n            ").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId, ".").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusFields.ScriptId, " <> '").concat(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Canceled, "'\n    ");
        return new dao_1.QueryWrapper().runSuiteQL(sql);
    };
    exports.queryNotCanceledGoodsReturnByInvoiceId = queryNotCanceledGoodsReturnByInvoiceId;
    var setItemsCfop = function (tranRecord, transactionNatureId) {
        var transactionType = tranRecord.type;
        var customerId = tranRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var subsidiaryId = tranRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        if (customerId && subsidiaryId) {
            var entityAddress = (0, cfopDeterminationRuleEntity_1.getCfopSuggestionTransactionData)(subsidiaryId, customerId, transactionNatureId, transactionType);
            var cfop = (0, transactionLib_1.getDefaultItemCfop)(entityAddress.transactionAddress);
            if (!cfop) {
                cfop = "";
            }
            var itemCount = tranRecord.getLineCount(transaction_1.TransactionSublists.Item);
            for (var i = 0; i < itemCount; i++) {
                tranRecord.setSublistValue({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemFields.CFOP,
                    line: i,
                    value: cfop
                });
            }
        }
    };
    exports.setItemsCfop = setItemsCfop;
    var setReferencedElectronicInvoice = function (goodsReturn) {
        // On transform operations, the Access Key value is copied from the original invoice, so we don't need to fetch the value through queries.
        var originalAccessKey = goodsReturn.getValue({ fieldId: transaction_1.TransactionFields.AccessKey });
        if (originalAccessKey) {
            goodsReturn.setValue({
                fieldId: transaction_1.TransactionFields.ReferencedElectronicInvoice,
                value: originalAccessKey
            });
        }
    };
    exports.setReferencedElectronicInvoice = setReferencedElectronicInvoice;
    var removeAppliedTransactionsFromGoodsReturn = function (goodsReturnId) {
        var recordWrapper = new dao_1.RecordWrapper(goodsReturn_1.GoodsReturnCustomTransactionType);
        recordWrapper.load(goodsReturnId, false);
        var applySublistCount = recordWrapper.recordObj.getLineCount({ sublistId: transaction_1.TransactionSublists.Apply });
        var sublistFieldValues = [];
        for (var i = 0; i < applySublistCount; i++) {
            sublistFieldValues.push({ id: transaction_1.TransactionApplySublistFields.Apply, line: i, value: false });
        }
        recordWrapper.updateSublistFields(sublistFieldValues, transaction_1.TransactionSublists.Apply, true);
    };
    exports.removeAppliedTransactionsFromGoodsReturn = removeAppliedTransactionsFromGoodsReturn;
});
