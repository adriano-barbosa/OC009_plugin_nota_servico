/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 */
/**
 * GL impact customization entrypoint, this function is called while saving a transaction that was configured to run the gl impact plugin
 * @param transactionRecord Record with information from the current transaction
 * @param _standardLines Standard GL lines
 * @param customLines Object used to manage gl custom lines
 * @param book
 */
function customizeGlImpact(transactionRecord, _standardLines, customLines, book) {
    var start = Date.now();
    nlapiLogExecution("AUDIT", "Starting Brazil GL Lines plug-in execution...");
    var transactionType = transactionRecord.getRecordType();
    switch (transactionType) {
        case TransactionTypes.CashRefund:
        case TransactionTypes.CreditMemo:
        case TransactionTypes.ReturnAuthorization:
        case TransactionTypes.VendorBill:
        case TransactionTypes.VendorCredit:
        case TransactionTypes.VendorReturnAuthorization:
        case TransactionTypes.Estimate:
        case TransactionTypes.Opportunity:
        case TransactionTypes.SalesOrder:
        case TransactionTypes.PurchaseOrder:
            nlapiLogExecution("DEBUG", "Transaction type not implemented", transactionType + " not implemented");
            break;
        case TransactionTypes.BrlGoodsReturn:
            goodsReturnHandler(transactionRecord, customLines, book);
            break;
        case TransactionTypes.Invoice:
            invoiceGLHandler(transactionRecord, customLines, book);
            break;
        case TransactionTypes.BrlEDocumentCancellation:
            eDocumentCancellationGLHandler(transactionRecord, customLines, book);
            break;
        case TransactionTypes.BrlOutboundDelivery:
            outboundDeliveryGLHandler(transactionRecord, customLines, book);
            break;
        case TransactionTypes.CustomerPayment:
            paymentGLHandler(transactionRecord, customLines, false, book);
            break;
        case TransactionTypes.VendorPayment:
            paymentGLHandler(transactionRecord, customLines, true, book);
            break;
        case TransactionTypes.CashSale:
            cashSaleGLHandler(transactionRecord, customLines, book);
            break;
    }
    var end = Date.now();
    nlapiLogExecution("AUDIT", "Brazil GL Lines execution time: ", end - start + " ms");
}
