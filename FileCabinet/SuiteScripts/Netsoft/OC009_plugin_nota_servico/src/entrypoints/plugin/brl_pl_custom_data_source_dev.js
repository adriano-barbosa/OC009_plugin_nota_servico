/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.x
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "N/log", "N/render", "../../lib/customDataSourceDataLib", "../../lib/ecsAPILib", "../../lib/ecsEDocumentModelAdapterLib", "../../lib/logUtilsLib", "../../types/cancellationJournal", "../../types/correctionLetter", "../../types/eDocumentCancellation", "../../types/goodsReturn", "../../types/numberVoidingProcess", "../../types/outboundDelivery", "../../types/taxAuthority", "../../types/vendorCredit", "../../types/inboundDelivery", "../../types/transaction", "../spa/constants"], function (require, exports, log, nsrender, customDataSourceDataLib_1, ecsAPILib_1, ecsEDocumentModelAdapterLib_1, logUtilsLib_1, cancellationJournal_1, correctionLetter_1, eDocumentCancellation_1, goodsReturn_1, numberVoidingProcess_1, outboundDelivery_1, taxAuthority_1, vendorCredit_1, inboundDelivery_1, transaction_1, constants_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getOperationTypeByTransactionType = exports.inject = void 0;
    function inject(param) {
        var transactionId = param.transactionRecord.id;
        var transactionType = param.transactionRecord.type;
        log.debug("transactionRecord", param.transactionRecord);
        var customDataSourceData = (0, customDataSourceDataLib_1.getCustomDataSourceData)(transactionId, transactionType);
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(customDataSourceData), logUtilsLib_1.LogType.Debug, "customDataSourceData before adapter");
        if (!customDataSourceData.success) {
            return {
                customDataSources: [],
                result: {
                    success: false,
                    eiAuditTrailMsg: customDataSourceData.message
                }
            };
        }
        var eDocumentModel = (0, ecsEDocumentModelAdapterLib_1.getEDocumentModelFromCustomDataSource)(customDataSourceData.data);
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(eDocumentModel), logUtilsLib_1.LogType.Debug, "customDataSourceData after adapter");
        var returnedModel = (0, ecsAPILib_1.externalGetEDocumentModel)({
            subsidiaryId: Number(customDataSourceData.data.transaction.subsidiary),
            categoryId: Number(customDataSourceData.data.transaction.categoryId),
            operationTypeId: (0, exports.getOperationTypeByTransactionType)(transactionType),
            eDocumentModel: eDocumentModel
        });
        (0, logUtilsLib_1.logLargeText)(JSON.stringify(returnedModel.eDocumentModel), logUtilsLib_1.LogType.Debug, "customDataSourceData after ECS getEDocumentModel");
        if (!returnedModel.success) {
            log.error("ECS Get E-Document Model did not succeed.", returnedModel.message);
            return {
                customDataSources: [],
                result: {
                    success: false,
                    eiAuditTrailMsg: returnedModel.message
                }
            };
        }
        return {
            customDataSources: [
                {
                    format: nsrender.DataSource.OBJECT,
                    alias: "eDocCDS",
                    data: returnedModel.eDocumentModel
                }
            ],
            result: {
                success: true
            }
        };
    }
    exports.inject = inject;
    var getOperationTypeByTransactionType = function (transactionType) {
        switch (transactionType) {
            case constants_1.InvoiceRecordType:
            case goodsReturn_1.GoodsReturnCustomTransactionType:
            case inboundDelivery_1.InboundDeliveryCustomTransactionType:
            case inboundDelivery_1.InboundDeliveryCreditCustomTransactionType:
            case outboundDelivery_1.OutboundDeliveryCustomTransactionType:
            case vendorCredit_1.VendorCreditRecordType:
            case transaction_1.TransactionGnreRecordType:
            case transaction_1.TransactionTypes.CashSale:
                return taxAuthority_1.OperationTypeEnum["Send E-Document"];
            case cancellationJournal_1.CancellationJournalTransactionType:
            case eDocumentCancellation_1.EDocumentCancellationCustomTransactionType:
                return taxAuthority_1.OperationTypeEnum.Cancel;
            case correctionLetter_1.CorrectionLetterCustomTransactionType:
                return taxAuthority_1.OperationTypeEnum.Update;
            case numberVoidingProcess_1.NumberVoidingProcessRecordType:
                return taxAuthority_1.OperationTypeEnum["Void Number"];
            default:
                return null;
        }
    };
    exports.getOperationTypeByTransactionType = getOperationTypeByTransactionType;
});
