/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.x
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define([
    "require", 
    "exports", 
    "N/log", 
    "N/render", 
    "../../src/types/correctionLetter", 
    "../../src/types/eDocumentCancellation", 
    "../../src/types/goodsReturn", 
    "../../src/types/invoice", 
    "../../src/types/taxAuthority", 
    "../../lib/ituran_customDataSourceDataLib", 
    "../../src/lib/ecsAPILib", 
    "../../src/lib/ecsEDocumentModelAdapterLib", 
    "../../src/lib/logUtilsLib", 
    "../../src/types/inboundDelivery", 
    "../../src/types/outboundDelivery", 
    "../../src/types/cancellationJournal", 
    "../../src/types/numberVoidingProcess", 
    "../../src/types/vendorCredit", 
    "../../src/types/transaction"
], function (
    require, 
    exports, 
    log, 
    nsrender, 
    correctionLetterDAO_1, 
    eDocumentCancellationDAO_1, 
    goodsReturnDAO_1, 
    invoiceDAO_1, 
    taxAuthorityEntity_1, 
    customDataSourceDataLib_1, 
    ecsAPILib_1, 
    ecsEDocumentModelAdapterLib_1, 
    logUtilsLib_1, 
    inboundDeliveryDAO_1, 
    outboundDeliveryDAO_1, 
    cancellationJournalDAO_1, 
    numberVoidingProcessDAO_1, 
    vendorCreditDAO_1, 
    transactionDAO_1
) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOperationTypeByTransactionType = exports.inject = void 0;
    function inject(param) {
        var transactionId = param.transactionRecord.id;
        var transactionType = param.transactionRecord.type;
        log.debug("transactionId", transactionId);
        log.debug("transactionType", transactionType);
        var customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceInvoiceData)(transactionId, transactionType);
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(customDataSourceData), logUtilsLib_1.LogType.Debug, "customDataSourceData before adapter");
        var eDocumentModel = (0, ecsEDocumentModelAdapterLib_1.getEDocumentModelFromCustomDataSource)(customDataSourceData);
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(eDocumentModel), logUtilsLib_1.LogType.Debug, "customDataSourceData after adapter");
        var returnedModel = (0, ecsAPILib_1.externalGetEDocumentModel)({
            subsidiaryId: Number(customDataSourceData.transaction.subsidiary),
            categoryId: Number(customDataSourceData.transaction.categoryId),
            operationTypeId: (0, exports.getOperationTypeByTransactionType)(transactionType),
            eDocumentModel: eDocumentModel
        });
        if (!returnedModel.success) {
            log.error("ECS Get E-Document Model did not succeed.", returnedModel.message);
        }
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(returnedModel.eDocumentModel), logUtilsLib_1.LogType.Debug, "customDataSourceData after ECS getEDocumentModel");
        return {
            customDataSources: [
                {
                    format: nsrender.DataSource.OBJECT,
                    alias: "eDocCDS",
                    data: returnedModel.eDocumentModel
                }
            ]
        };
    }
    exports.inject = inject;
    var getOperationTypeByTransactionType = function (transactionType) {
        switch (transactionType) {
            case invoiceDAO_1.InvoiceRecordType:
            case goodsReturnDAO_1.GoodsReturnCustomTransactionType:
            case inboundDeliveryDAO_1.InboundDeliveryCustomTransactionType:
            case outboundDeliveryDAO_1.OutboundDeliveryCustomTransactionType:
            case vendorCreditDAO_1.VendorCreditRecordType:
            case invoiceDAO_1.InvoiceGnreRecordType:
            case transactionDAO_1.TransactionTypes.CashSale:
                return taxAuthorityEntity_1.OperationTypeEnum["Send E-Document"];
            case cancellationJournalDAO_1.CancellationJournalTransactionType:
            case eDocumentCancellationDAO_1.EDocumentCancellationCustomTransactionType:
                return taxAuthorityEntity_1.OperationTypeEnum.Cancel;
            case correctionLetterDAO_1.CorrectionLetterCustomTransactionType:
                return taxAuthorityEntity_1.OperationTypeEnum.Update;
            case numberVoidingProcessDAO_1.NumberVoidingProcessRecordType:
                return taxAuthorityEntity_1.OperationTypeEnum["Void Number"];
            default:
                return null;
        }
    };
    exports.getOperationTypeByTransactionType = getOperationTypeByTransactionType;
});
