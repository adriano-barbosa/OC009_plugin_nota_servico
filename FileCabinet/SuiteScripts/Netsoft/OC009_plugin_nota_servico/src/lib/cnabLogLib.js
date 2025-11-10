/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "../dao/dao", "../dao/returnFileLogDAO", "../types/cnabDeliveryFile", "../types/returnFileLog"], function (require, exports, dao_1, returnFileLogDAO_1, cnabDeliveryFile_1, returnFileLog_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabLogDataFromPaymentParams = exports.createReturnFileLogRecord = exports.createDeliveryFileLogRecord = void 0;
    /**
     * Creates a delivery file log record with the passed input
     * @param {CNABLogData} logData The data to be used in record creation
     * @param {number} logData.cnabFileId The data to be used in record creation
     * @param {number} logData.invoice The data to be used in record creation
     * @param {number} logData.installment The data to be used in record creation
     * @param {string} logData.details The data to be used in record creation
     * @returns {number} The new record's ID
     */
    var createDeliveryFileLogRecord = function (logData) {
        var deliveryFileLogWrapper = new dao_1.RecordWrapper(cnabDeliveryFile_1.DeliveryFileLogRecordType);
        var fieldValues = [
            { id: cnabDeliveryFile_1.DeliveryFileLogFields.Details, value: logData.details },
            { id: cnabDeliveryFile_1.DeliveryFileLogFields.CnabDeliveryFile, value: logData.cnabFileId }
        ];
        if (logData.invoice) {
            fieldValues.push({ id: cnabDeliveryFile_1.DeliveryFileLogFields.Invoice, value: logData.invoice });
        }
        if (logData.installment) {
            fieldValues.push({ id: cnabDeliveryFile_1.DeliveryFileLogFields.Installment, value: logData.installment });
        }
        deliveryFileLogWrapper.create(fieldValues, false, true);
        return deliveryFileLogWrapper.id;
    };
    exports.createDeliveryFileLogRecord = createDeliveryFileLogRecord;
    /**
     * Creates a return file log record with the passed input
     * @param {CNABLogData} logData The data to be used in record creation
     * @param {number} logData.cnabFileId The id of the cnab return id
     * @param {number} logData.invoice The invoice id
     * @param {number} logData.installment The number of the installment that caused the error
     * @param {number} logData.row The number of the installment row that caused the error
     * @param {string} logData.details The details of the error
     * @returns {number} The new record's ID
     */
    var createReturnFileLogRecord = function (logData) {
        var fieldValues = [
            { id: returnFileLog_1.ReturnFileLogFields.CnabReturnFile, value: logData.cnabFileId },
            { id: returnFileLog_1.ReturnFileLogFields.Details, value: logData.details }
        ];
        if (logData.invoice) {
            fieldValues.push({ id: returnFileLog_1.ReturnFileLogFields.Transaction, value: logData.invoice });
        }
        if (logData.installment) {
            fieldValues.push({ id: returnFileLog_1.ReturnFileLogFields.Installment, value: logData.installment });
        }
        if (logData.row) {
            fieldValues.push({ id: returnFileLog_1.ReturnFileLogFields.Row, value: logData.row });
        }
        return (0, returnFileLogDAO_1.createReturnFileLog)(fieldValues, true).id;
    };
    exports.createReturnFileLogRecord = createReturnFileLogRecord;
    /**
     * Given a PaymentParams object, maps the necessary information to a CNABLogData Object
     * @param {PaymentParams} paymentParams The payment data to extract the information
     * @param {number} paymentParams.cnabReturnFileId The id of the cnab return id
     * @param {number} paymentParams.invoiceId The invoice id
     * @param {number} paymentParams.installmentNumber The number of the installment that caused the error
     * @param {number} paymentParams.rowNumber The number of the installment row that caused the error
     * @param {string} details The details message to log
     * @returns {CNABLogData} The CNABLogData object with the extracted information
     */
    function getCnabLogDataFromPaymentParams(paymentParams, details) {
        return {
            cnabFileId: paymentParams.cnabReturnFileId,
            invoice: paymentParams.transactionId,
            installment: paymentParams.installmentNumber,
            row: paymentParams.rowNumber,
            details: details
        };
    }
    exports.getCnabLogDataFromPaymentParams = getCnabLogDataFromPaymentParams;
});
