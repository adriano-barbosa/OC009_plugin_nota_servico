/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/render", "N/log", "./customDataSourceDataLib", "../enum/certifiedEDocumentStatusEnum", "../entity/eDocumentCertificationSettingsEntity", "../entity/transactionEntity", "../dao/transactionDAO", "../entity/eDocumentCategoryEntity", "./objectLib", "../types/cancellationJournal", "../types/correctionLetter", "../types/eDocumentCancellation", "../types/goodsReturn", "../types/importBill", "../types/outboundDelivery", "../types/vendorCredit", "../types/transaction", "../types/inboundDelivery", "./logUtilsLib"], function (require, exports, render, log, customDataSourceDataLib_1, certifiedEDocumentStatusEnum_1, eDocumentCertificationSettingsEntity_1, transactionEntity_1, transactionDAO_1, eDocumentCategoryEntity_1, objectLib_1, cancellationJournal_1, correctionLetter_1, eDocumentCancellation_1, goodsReturn_1, importBill_1, outboundDelivery_1, vendorCredit_1, transaction_1, inboundDelivery_1, logUtilsLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEDocumentPDFTemplate = exports.generatePdf = exports.TransactionDescription = exports.EDocumentPDFTemplate = void 0;
    var EDocumentPDFTemplate;
    (function (EDocumentPDFTemplate) {
        EDocumentPDFTemplate["Invoice"] = "CUSTTMPL_BRL_TEMPLATE_INVOICE_PDF";
        EDocumentPDFTemplate["ServiceInvoice"] = "CUSTTMPL_BRL_TEMPLATE_SERVICE_INVOICE_PDF";
        EDocumentPDFTemplate["CorrectionLetter"] = "CUSTTMPL_BRL_TEMPLATE_CORRECTION_LETTER_PDF";
        EDocumentPDFTemplate["GoodsReturn"] = "CUSTTMPL_BRL_TEMPLATE_GOODS_RETURN_PDF";
        EDocumentPDFTemplate["OutboundDelivery"] = "CUSTTMPL_BRL_TEMPLATE_OUTBOUND_DELIVERY_PDF";
        EDocumentPDFTemplate["InboundDelivery"] = "CUSTTMPL_BRL_TEMPLATE_INBOUND_DELIVERY_PDF";
        EDocumentPDFTemplate["InboundDeliveryCredit"] = "CUSTTMPL_BRL_TEMPLATE_INBOUND_DLVRY_CRED_PDF";
        EDocumentPDFTemplate["ImportBill"] = "CUSTTMPL_BRL_TEMPLATE_IMPORT_BILL_PDF";
        EDocumentPDFTemplate["VendorCredit"] = "CUSTTMPL_BRL_TEMPLATE_VENDOR_CREDIT_PDF";
        EDocumentPDFTemplate["CashSale"] = "CUSTTMPL_BRL_TEMPLATE_CASH_SALE_PDF";
    })(EDocumentPDFTemplate = exports.EDocumentPDFTemplate || (exports.EDocumentPDFTemplate = {}));
    var TransactionDescription;
    (function (TransactionDescription) {
        TransactionDescription["Invoice"] = "Invoice";
        TransactionDescription["GoodsReturn"] = "Goods Return";
        TransactionDescription["CorrectionLetter"] = "Correction Letter";
        TransactionDescription["OutboundDelivery"] = "Outbound Delivery";
        TransactionDescription["InboundDelivery"] = "Inbound Delivery";
        TransactionDescription["ImportBill"] = "Import Bill";
        TransactionDescription["CancellationJournal"] = "Cancellation Journal";
        TransactionDescription["VendorCredit"] = "Bill Credit";
        TransactionDescription["CashSale"] = "Cash Sale";
    })(TransactionDescription = exports.TransactionDescription || (exports.TransactionDescription = {}));
    function generatePdf(transactionId, transactionType, returnedInfo, status) {
        var _a;
        if (returnedInfo === void 0) { returnedInfo = null; }
        if (status === void 0) { status = null; }
        if (transactionId == null || transactionType == null)
            return null;
        var fileId = null;
        var sourceTransactionId = null;
        var customDataSourceData = null;
        var isCancellation = false;
        var transactionLabel = "";
        var transactionSourceType = "";
        var renderer = render.create();
        var TransactionDescriptionMap = (_a = {},
            _a[transaction_1.InvoiceRecordType] = TransactionDescription.Invoice,
            _a[goodsReturn_1.GoodsReturnCustomTransactionType] = TransactionDescription.GoodsReturn,
            _a[outboundDelivery_1.OutboundDeliveryCustomTransactionType] = TransactionDescription.OutboundDelivery,
            _a[inboundDelivery_1.InboundDeliveryCustomTransactionType] = TransactionDescription.InboundDelivery,
            _a[inboundDelivery_1.InboundDeliveryCreditCustomTransactionType] = TransactionDescription.InboundDelivery,
            _a[importBill_1.ImportBillTransactionType] = TransactionDescription.ImportBill,
            _a[vendorCredit_1.VendorCreditRecordType] = TransactionDescription.VendorCredit,
            _a[transaction_1.TransactionTypes.CashSale] = TransactionDescription.CashSale,
            _a);
        if (isSourceTransaction(transactionType)) {
            customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceData)(transactionId, transactionType);
            transactionLabel = TransactionDescriptionMap[transactionType];
        }
        if (transactionType == eDocumentCancellation_1.EDocumentCancellationCustomTransactionType) {
            var sourceTransactionData = (0, transactionDAO_1.querySourceTransactionData)(transactionId);
            sourceTransactionId = sourceTransactionData.transactionId;
            isCancellation = true;
            transactionSourceType = sourceTransactionData.recordType;
            customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceData)(sourceTransactionId, sourceTransactionData.recordType);
            transactionLabel = TransactionDescriptionMap[sourceTransactionData.recordType];
        }
        if (transactionType == cancellationJournal_1.CancellationJournalTransactionType) {
            var sourceTransactionData = (0, transactionDAO_1.querySourceTransactionData)(transactionId);
            sourceTransactionId = sourceTransactionData.transactionId;
            isCancellation = true;
            transactionSourceType = sourceTransactionData.recordType;
            customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceData)(sourceTransactionId, sourceTransactionData.recordType);
            transactionLabel = TransactionDescription.CancellationJournal;
        }
        if (transactionType == correctionLetter_1.CorrectionLetterCustomTransactionType) {
            sourceTransactionId = (0, transactionDAO_1.querySourceTransactionData)(transactionId).transactionId;
            customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceData)(transactionId, transactionType);
            transactionLabel = TransactionDescription.CorrectionLetter;
        }
        if (customDataSourceData.data != null) {
            if (returnedInfo) {
                customDataSourceData.data.transaction.accessKey = returnedInfo.accessKey;
                customDataSourceData.data.transaction.certificationDate = returnedInfo.certificationDate;
                customDataSourceData.data.transaction.certificationProtocol = returnedInfo.certificationProtocol;
                customDataSourceData.data.transaction.certifiedDocumentNumber = returnedInfo.certifiedDocumentNumber;
            }
            var subsidiaryId = customDataSourceData.data.transaction.subsidiary;
            var categoryId = customDataSourceData.data.transaction.categoryId;
            var pdfTemplateTransactionType = transactionSourceType || transactionType;
            var eDocumentPDFTemplate = getEDocumentPDFTemplate(pdfTemplateTransactionType, categoryId).toUpperCase();
            if (eDocumentPDFTemplate) {
                renderer.setTemplateByScriptId({
                    scriptId: eDocumentPDFTemplate
                });
            }
            else {
                log.error("Generate PDF", "Invalid Transaction Type: ".concat(pdfTemplateTransactionType));
            }
            (0, logUtilsLib_1.logLargeText)(JSON.stringify((0, objectLib_1.replaceAmpersand)(customDataSourceData.data)), logUtilsLib_1.LogType.Debug, "pdfGeneration customDataSourceData");
            renderer.addCustomDataSource({
                format: render.DataSource.OBJECT,
                alias: "br",
                data: (0, objectLib_1.replaceAmpersand)(customDataSourceData.data)
            });
            var pdfFile = renderer.renderAsPdf();
            pdfFile.folder = (0, eDocumentCertificationSettingsEntity_1.getFolderIdFromEDocCertificationSettings)(subsidiaryId, categoryId);
            pdfFile.name = "".concat(transactionId, " - ").concat(transactionLabel, " - ").concat((0, certifiedEDocumentStatusEnum_1.getCertifiedEDocumentStatusDescriptionMap)()[status || customDataSourceData.data.transaction.status], " - E-Document PDF.pdf");
            fileId = pdfFile.save();
            //update PDF in Source transaction
            if (isCancellation) {
                (0, transactionEntity_1.updateTransactionPdfFile)(sourceTransactionId, transactionSourceType, fileId);
            }
        }
        return fileId;
    }
    exports.generatePdf = generatePdf;
    var isSourceTransaction = function (transactionType) {
        return (transactionType === transaction_1.InvoiceRecordType ||
            transactionType === goodsReturn_1.GoodsReturnCustomTransactionType ||
            transactionType === outboundDelivery_1.OutboundDeliveryCustomTransactionType ||
            transactionType === inboundDelivery_1.InboundDeliveryCustomTransactionType ||
            transactionType === inboundDelivery_1.InboundDeliveryCreditCustomTransactionType ||
            transactionType === importBill_1.ImportBillTransactionType ||
            transactionType === vendorCredit_1.VendorCreditRecordType ||
            transactionType === transaction_1.TransactionTypes.CashSale);
    };
    function getEDocumentPDFTemplate(transactionType, categoryId) {
        var _a;
        var isService = categoryId ? (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(categoryId) : false;
        var transactionTypeMap = (_a = {},
            _a[transaction_1.InvoiceRecordType] = isService ? EDocumentPDFTemplate.ServiceInvoice : EDocumentPDFTemplate.Invoice,
            _a[eDocumentCancellation_1.EDocumentCancellationCustomTransactionType] = isService ? EDocumentPDFTemplate.ServiceInvoice : EDocumentPDFTemplate.Invoice,
            _a[goodsReturn_1.GoodsReturnCustomTransactionType] = EDocumentPDFTemplate.GoodsReturn,
            _a[correctionLetter_1.CorrectionLetterCustomTransactionType] = EDocumentPDFTemplate.CorrectionLetter,
            _a[outboundDelivery_1.OutboundDeliveryCustomTransactionType] = EDocumentPDFTemplate.OutboundDelivery,
            _a[inboundDelivery_1.InboundDeliveryCustomTransactionType] = EDocumentPDFTemplate.InboundDelivery,
            _a[inboundDelivery_1.InboundDeliveryCreditCustomTransactionType] = EDocumentPDFTemplate.InboundDeliveryCredit,
            _a[importBill_1.ImportBillTransactionType] = EDocumentPDFTemplate.ImportBill,
            _a[vendorCredit_1.VendorCreditRecordType] = EDocumentPDFTemplate.VendorCredit,
            _a[transaction_1.TransactionTypes.CashSale] = EDocumentPDFTemplate.CashSale,
            _a);
        return transactionTypeMap[transactionType] || null;
    }
    exports.getEDocumentPDFTemplate = getEDocumentPDFTemplate;
});
