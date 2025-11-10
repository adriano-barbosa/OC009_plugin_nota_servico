/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/log", "../const/translationKeys", "../entity/cnabDeliveryFileEntity", "../entity/fileProcessingRequestEntity", "../translator/translator", "./cnabLogLib", "./datetimeLib", "./roundingLib", "./cnabUtilsServerLib", "./formatLib"], function (require, exports, log, translationKeys_1, cnabDeliveryFileEntity_1, fileProcessingRequestEntity_1, translator_1, cnabLogLib_1, datetimeLib_1, roundingLib_1, cnabUtilsServerLib_1, formatLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatDecimalNumberWithOnlyDigits = exports.getCurrencyValueFromPaymentData = exports.separatePixInstallmentsIds = exports.createPixInstallmentsCNABDeliveryFile = exports.handleCnab240PixInstallments = void 0;
    var Cnab240RequestParameters;
    (function (Cnab240RequestParameters) {
        Cnab240RequestParameters["InstallmentsAndTransactionIds"] = "installmentsAndTransactionIds";
        Cnab240RequestParameters["BankingInformationId"] = "bankingInformationId";
    })(Cnab240RequestParameters || (Cnab240RequestParameters = {}));
    var handleCnab240PixInstallments = function (request, installmentsInformationMap, pixCnabTypeOfPaymentsExternalIds) {
        var _a = (0, exports.separatePixInstallmentsIds)(request, installmentsInformationMap, pixCnabTypeOfPaymentsExternalIds), pixInstallments = _a.pixInstallments, pixInstallmentsTotalAmount = _a.pixInstallmentsTotalAmount, nonPixInstallments = _a.nonPixInstallments;
        if (pixInstallments.length > 0 && nonPixInstallments.length > 0) {
            (0, exports.createPixInstallmentsCNABDeliveryFile)(request, pixInstallments, pixInstallmentsTotalAmount, nonPixInstallments);
        }
    };
    exports.handleCnab240PixInstallments = handleCnab240PixInstallments;
    var createPixInstallmentsCNABDeliveryFile = function (request, pixInstallmentsIds, pixInstallmentsTotalAmount, nonPixInstallmentsIds) {
        var cnabDeliveryFile = (0, cnabDeliveryFileEntity_1.getCnabDeliveryFileById)(request.sourceRecordId);
        var requestParams = request.requestParams;
        // Split payment data between new and original CNAB Delivery Files
        var updatedPaymentData = {};
        var newCnabDeliveryFilePaymentData = {};
        var paymentData = JSON.parse(cnabDeliveryFile.paymentData);
        Object.keys(paymentData).forEach(function (installmentId) {
            if (nonPixInstallmentsIds.indexOf(installmentId) > -1) {
                updatedPaymentData[installmentId] = paymentData[installmentId];
                updatedPaymentData[installmentId].isPix = false;
            }
            else {
                newCnabDeliveryFilePaymentData[installmentId] = paymentData[installmentId];
                newCnabDeliveryFilePaymentData[installmentId].isPix = true;
            }
        });
        var pixTransferCnabDeliveryFileId = (0, cnabUtilsServerLib_1.createCnabDeliveryFileRequest)({
            subsidiaryId: Number(request.subsidiaryId),
            bankInfoId: requestParams[Cnab240RequestParameters.BankingInformationId],
            cnabStandard: cnabDeliveryFile.cnabStandard,
            totalAmount: pixInstallmentsTotalAmount,
            fileLayout: Number(request.fileLayoutId),
            installments: pixInstallmentsIds.join("|"),
            paymentData: JSON.stringify(newCnabDeliveryFilePaymentData),
            startDate: (0, datetimeLib_1.formatDateStringToISODateString)(String(cnabDeliveryFile.startDate)),
            endDate: (0, datetimeLib_1.formatDateStringToISODateString)(String(cnabDeliveryFile.endDate))
        });
        (0, cnabLogLib_1.createDeliveryFileLogRecord)({
            cnabFileId: cnabDeliveryFile.id,
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB240D_CNAB_DLVR_FILE_PIX_SPLIT_ORIGIN_INFO_MSG, [pixTransferCnabDeliveryFileId === null || pixTransferCnabDeliveryFileId === void 0 ? void 0 : pixTransferCnabDeliveryFileId.toString()])
        });
        (0, cnabLogLib_1.createDeliveryFileLogRecord)({
            cnabFileId: pixTransferCnabDeliveryFileId,
            details: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CNAB240D_CNAB_DLVR_FILE_PIX_SPLIT_DEST_INFO_MSG, [cnabDeliveryFile.id.toString()])
        });
        var updatedTotalInstallmentValue = (0, roundingLib_1.minus)(cnabDeliveryFile.totalAmount, pixInstallmentsTotalAmount);
        // Update original CNAB Delivery File fields
        (0, cnabDeliveryFileEntity_1.updateCnabDeliveryFields)(cnabDeliveryFile.id.toString(), updatedTotalInstallmentValue, nonPixInstallmentsIds.join("|"), JSON.stringify(updatedPaymentData));
        // Remove Pix Transfer installments from requestParams
        if (nonPixInstallmentsIds && nonPixInstallmentsIds.length > 0) {
            requestParams[Cnab240RequestParameters.InstallmentsAndTransactionIds] = nonPixInstallmentsIds.map(function (installmentId) { return installmentId.replace("-", "|"); });
            (0, fileProcessingRequestEntity_1.updateRequestParams)(request.requestId, JSON.stringify(requestParams));
        }
    };
    exports.createPixInstallmentsCNABDeliveryFile = createPixInstallmentsCNABDeliveryFile;
    var separatePixInstallmentsIds = function (request, installmentsInformationMap, pixCnabTypeOfPaymentsExternalIds) {
        var _a;
        var pixInstallments = [];
        var nonPixInstallments = [];
        var pixInstallmentsTotalAmount = 0;
        var installmentIds = (_a = request.requestParams) === null || _a === void 0 ? void 0 : _a.installmentsAndTransactionIds;
        if (installmentIds && installmentIds.length > 0) {
            installmentIds.forEach(function (installmentId) {
                var _a, _b;
                var installmentKey = installmentId.replace("|", "-");
                var installmentTypeOfPaymentExternalId = (_a = installmentsInformationMap[installmentKey]) === null || _a === void 0 ? void 0 : _a.typeOfPaymentExternalId;
                if (pixCnabTypeOfPaymentsExternalIds.indexOf(installmentTypeOfPaymentExternalId) === -1) {
                    nonPixInstallments.push(installmentKey);
                }
                else {
                    pixInstallments.push(installmentKey);
                    pixInstallmentsTotalAmount = (0, roundingLib_1.sum)(pixInstallmentsTotalAmount, (_b = installmentsInformationMap[installmentKey]) === null || _b === void 0 ? void 0 : _b.amount);
                }
            });
        }
        log.debug("Separate Pix Installments - pixInstallments", JSON.stringify(pixInstallments));
        log.debug("Separate Pix Installments - pixInstallmentsTotalAmount", pixInstallmentsTotalAmount);
        log.debug("Separate Pix Installments - nonPixInstallments", JSON.stringify(nonPixInstallments));
        return {
            pixInstallments: pixInstallments,
            pixInstallmentsTotalAmount: pixInstallmentsTotalAmount,
            nonPixInstallments: nonPixInstallments
        };
    };
    exports.separatePixInstallmentsIds = separatePixInstallmentsIds;
    var getCurrencyValueFromPaymentData = function (paymentData, installmentKey, valueKey) {
        var _a;
        return ((_a = paymentData === null || paymentData === void 0 ? void 0 : paymentData[installmentKey]) === null || _a === void 0 ? void 0 : _a[valueKey]) ? (0, formatLib_1.parseCurrencyValue)(paymentData[installmentKey][valueKey]) : 0;
    };
    exports.getCurrencyValueFromPaymentData = getCurrencyValueFromPaymentData;
    var formatDecimalNumberWithOnlyDigits = function (value) {
        return value ? value.toFixed(2).replace(".", "").replace(",", "") : "0";
    };
    exports.formatDecimalNumberWithOnlyDigits = formatDecimalNumberWithOnlyDigits;
});
