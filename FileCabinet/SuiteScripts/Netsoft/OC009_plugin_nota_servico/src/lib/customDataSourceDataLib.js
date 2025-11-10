/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "N/log", "N/url", "../dao/fileDAO", "../types/transaction", "../entity/correctionLetterEntity", "../entity/eDocumentCancellationEntity", "../entity/fileEntity", "../entity/installmentEntity", "../entity/parameterTypeAliasMappingEntity", "../entity/transactionEntity", "../enum/certifiedEDocumentStatusEnum", "./discountsLib", "./roundingLib", "./sleAPILib", "./stringFormatterLib", "./types/customDataSourceDataLibTypes", "./csrfCustomDataSourceLib", "../entity/cancellationJournalEntity", "../entity/numberVoidingProcessEntity", "../entity/inventoryDetailEntity", "../entity/taxCodeEntity", "./transactionLib", "../types/cest", "../types/correctionLetter", "../types/customer", "../types/eDocumentCancellation", "../types/estimatedTax", "../types/goodsReturn", "../types/subsidiary", "../types/taxMapping", "../types/taxType", "../types/crtCode", "../types/itemCode", "../types/transactionNature", "../dao/eDocumentCategoryDAO", "../types/cancellationJournal", "../types/eDocumentCategory", "../types/expenseCategory", "../types/importBill", "../types/inboundDelivery", "../types/item", "../types/lineOfBusiness", "../types/numberVoidingProcess", "../types/outboundDelivery", "../types/vendor", "../types/vendorCredit", "../translator/translator", "../const/translationKeys", "N/runtime"], function (require, exports, log, url, fileDAO_1, transaction_1, correctionLetterEntity_1, eDocumentCancellationEntity_1, fileEntity_1, installmentEntity_1, parameterTypeAliasMappingEntity_1, transactionEntity_1, certifiedEDocumentStatusEnum_1, discountsLib_1, roundingLib_1, sleAPILib_1, stringFormatterLib_1, customDataSourceDataLibTypes_1, csrfCustomDataSourceLib_1, cancellationJournalEntity_1, numberVoidingProcessEntity_1, inventoryDetailEntity_1, taxCodeEntity_1, transactionLib_1, cest_1, correctionLetter_1, customer_1, eDocumentCancellation_1, estimatedTax_1, goodsReturn_1, subsidiary_1, taxMapping_1, taxType_1, crtCode_1, itemCode_1, transactionNature_1, eDocumentCategoryDAO_1, cancellationJournal_1, eDocumentCategory_1, expenseCategory_1, importBill_1, inboundDelivery_1, item_1, lineOfBusiness_1, numberVoidingProcess_1, outboundDelivery_1, vendor_1, vendorCredit_1, translator_1, translationKeys_1, runtime) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEmptyCustomDataSourceInvoiceResult = exports.getItemDescription = exports.replaceNumberWhenNull = exports.replaceStringWhenNull = exports.getFontsData = exports.getTemplateUtils = exports.rewriteItemLineSequenceNumbers = exports.createMissingTaxDetails = exports.getTransactionDestination = exports.toBoolean = exports.getTransactionCancelData = exports.getTransactionCorrectionLetterData = exports.getTaxSummaryData = exports.getItemServiceData = exports.getVendorData = exports.getCustomerData = exports.getSubsidiaryData = exports.setParameterTypeAliasMappingValue = exports.getTaxDetailsData = exports.getShippingHandlingAndExpensesData = exports.getTransactionItemFields = exports.isBillableExpense = exports.getNetAmountIfBillableExpense = exports.getItemGrossAmount = exports.getShipmentInformationData = exports.getCarrierInformationData = exports.getTransactionData = exports.accumulateEstimatedTaxAmounts = exports.getItemTotalAndEstimatedTaxes = exports.getCustomDataSourceGnreData = exports.getCustomDataSourceNumberVoidingProcessData = exports.handleEstimatedTaxes = exports.getCustomDataSourceImportBill = exports.getCustomDataSourceVendorCreditData = exports.getCustomDataSourceInvoiceData = exports.getCustomDataSourceCancelJournalData = exports.getCustomDataSourceCancelData = exports.getCustomDataSourceCorrectionLetterData = exports.getCustomDataSourceData = void 0;
    function getCustomDataSourceData(transactionId, transactionType) {
        switch (transactionType) {
            case transaction_1.InvoiceRecordType:
            case goodsReturn_1.GoodsReturnCustomTransactionType:
            case inboundDelivery_1.InboundDeliveryCustomTransactionType:
            case inboundDelivery_1.InboundDeliveryCreditCustomTransactionType:
            case outboundDelivery_1.OutboundDeliveryCustomTransactionType:
            case transaction_1.TransactionTypes.CashSale:
                return getCustomDataSourceInvoiceData(transactionId, transactionType);
            case vendorCredit_1.VendorCreditRecordType:
                return getCustomDataSourceVendorCreditData(transactionId, transactionType);
            case eDocumentCancellation_1.EDocumentCancellationCustomTransactionType:
                return getCustomDataSourceCancelData(transactionId);
            case cancellationJournal_1.CancellationJournalTransactionType:
                return getCustomDataSourceCancelJournalData(transactionId);
            case correctionLetter_1.CorrectionLetterCustomTransactionType:
                return getCustomDataSourceCorrectionLetterData(transactionId);
            case importBill_1.ImportBillTransactionType:
                return getCustomDataSourceImportBill(transactionId, transactionType);
            case numberVoidingProcess_1.NumberVoidingProcessRecordType:
                return getCustomDataSourceNumberVoidingProcessData(transactionId);
            case transaction_1.TransactionGnreRecordType:
                return (0, exports.getCustomDataSourceGnreData)(transactionId);
        }
        log.error("getCustomDataSourceData ERROR", "".concat(transactionType, " not supported by custom data source"));
    }
    exports.getCustomDataSourceData = getCustomDataSourceData;
    function getCustomDataSourceCorrectionLetterData(transactionId) {
        var transactionCustomDataSourceFields = {
            transaction: null,
            subsidiary: null,
            customer: null,
            vendor: null,
            goods: null,
            templateUtils: null
        };
        try {
            var searchResult = (0, correctionLetterEntity_1.getTransactionCustomDataSourceCorrectionLetterFields)(transactionId);
            if (!isValidSearchResult(searchResult)) {
                log.error("getCustomDataSourceCorrectionLetterData Error", "No rows returned by the Custom Data Source Query");
                return {
                    success: false,
                    message: buildEDocumentGenerationUnexpectedErrorMessage(),
                    data: getEmptyCustomDataSourceInvoiceResult()
                };
            }
            var row = searchResult[0];
            transactionCustomDataSourceFields.transaction = getTransactionCorrectionLetterData(row);
            transactionCustomDataSourceFields.subsidiary = getSubsidiaryData(row);
            transactionCustomDataSourceFields.customer = getCustomerData(row);
            transactionCustomDataSourceFields.vendor = getVendorData(row);
            transactionCustomDataSourceFields.goods = getGoodsData(null);
            transactionCustomDataSourceFields.templateUtils = (0, exports.getTemplateUtils)();
            return {
                success: true,
                data: transactionCustomDataSourceFields
            };
        }
        catch (error) {
            log.error("getCustomDataSourceCorrectionLetterData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: transactionCustomDataSourceFields
            };
        }
    }
    exports.getCustomDataSourceCorrectionLetterData = getCustomDataSourceCorrectionLetterData;
    function getCustomDataSourceCancelData(transactionId) {
        try {
            var searchResult = (0, eDocumentCancellationEntity_1.getTransactionCustomDataSourceCancelFields)(transactionId);
            if (!isValidSearchResult(searchResult)) {
                log.error("getCustomDataSourceCancelData Error", "No rows returned by the Custom Data Source Query");
                return {
                    success: false,
                    message: buildEDocumentGenerationUnexpectedErrorMessage(),
                    data: getEmptyCustomDataSourceInvoiceResult()
                };
            }
            var canceledTransactionResult = getTransactionCancelData(searchResult[0]);
            var dataSourceCancellation = getCustomDataSourceInvoiceData(canceledTransactionResult.transactionId, canceledTransactionResult.transactionType);
            if (dataSourceCancellation.success) {
                dataSourceCancellation.data.transaction.motiveCancellation = "Cancelamento da nota fiscal eletr\u00F4nica ".concat(canceledTransactionResult.transactionId, " por erro de cadastro ou digita\u00E7\u00E3o, c\u00E1lculo de impostos incorreto, ou por desist\u00EAncia do cliente.");
            }
            return dataSourceCancellation;
        }
        catch (error) {
            log.error("getCustomDataSourceCancelData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: getEmptyCustomDataSourceInvoiceResult()
            };
        }
    }
    exports.getCustomDataSourceCancelData = getCustomDataSourceCancelData;
    function getCustomDataSourceCancelJournalData(transactionId) {
        try {
            var searchResult = (0, cancellationJournalEntity_1.getTransactionCustomDataSourceCancelJournalFields)(transactionId);
            if (!isValidSearchResult(searchResult)) {
                log.error("getCustomDataSourceCancelData Error", "No rows returned by the Custom Data Source Query");
                return {
                    success: false,
                    message: buildEDocumentGenerationUnexpectedErrorMessage(),
                    data: getEmptyCustomDataSourceInvoiceResult()
                };
            }
            var canceledTransactionResult = getTransactionCancelData(searchResult[0]);
            var dataSourceCancellation = getCustomDataSourceInvoiceData(canceledTransactionResult.transactionId, canceledTransactionResult.transactionType);
            if (dataSourceCancellation.success) {
                dataSourceCancellation.data.transaction.motiveCancellation = "Cancelamento da transa\u00E7\u00E3o ".concat(canceledTransactionResult.transactionId, " por erro de cadastro ou digita\u00E7\u00E3o, c\u00E1lculo de impostos incorreto, ou por desist\u00EAncia do fornecedor.");
            }
            return dataSourceCancellation;
        }
        catch (error) {
            log.debug("getCustomDataSourceCancelData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: getEmptyCustomDataSourceInvoiceResult()
            };
        }
    }
    exports.getCustomDataSourceCancelJournalData = getCustomDataSourceCancelJournalData;
    function getCustomDataSourceInvoiceData(transactionId, transactionType) {
        var transactionCustomDataSourceFields = getEmptyCustomDataSourceInvoiceResult();
        try {
            var isPurchase_1 = isPurchaseTransaction(transactionType);
            var searchResult = (0, transactionEntity_1.getTransactionCustomDataSourceFields)(transactionId, transactionType);
            var searchResultStatus = getSearchResultStatus(searchResult);
            if (!searchResultStatus.success) {
                return {
                    success: false,
                    message: searchResultStatus.message,
                    data: transactionCustomDataSourceFields
                };
            }
            var discountsMap_1 = (0, discountsLib_1.getDiscountsMap)(searchResult);
            searchResult = (0, discountsLib_1.removeDiscountItems)(searchResult);
            var description_1 = "";
            var deductionsTotal_1 = 0;
            var transactionTotal_1 = 0;
            var insuranceTotal_1 = 0;
            var otherExpensesTotal_1 = 0;
            var shippingTotal_1 = 0;
            var afrmmTotal_1 = 0;
            var clearanceTotal_1 = 0;
            var goodsTotalAmount_1 = 0;
            var servicesTotalAmount_1 = 0;
            var transactionEstimatedTaxAmounts_1 = {
                estimatedTotalTaxAmount: 0,
                estimatedFederalTaxAmount: 0,
                estimatedStateTaxAmount: 0,
                estimatedMunicipalTaxAmount: 0
            };
            var transactionData_1 = null;
            var subsidiaryData_1 = null;
            var entityData_1 = null;
            var carrierInformationData_1 = null;
            var shipmentInformationData_1 = null;
            var additionalTaxDetails_1 = getAdditionalTaxDetails(transactionId);
            var parameterTypeAliasMapping_1 = (0, parameterTypeAliasMappingEntity_1.getParameterTypeAliasMappingByTransactionId)(transactionId, additionalTaxDetails_1);
            var icmsDesoneradoId_1 = (0, taxCodeEntity_1.getTaxCodeIdByName)(sleAPILib_1.TAX_CODES.ICMS_DESONERADO_BR);
            (0, exports.rewriteItemLineSequenceNumbers)(searchResult);
            searchResult.forEach(function (row) {
                var _a;
                if (!transactionData_1) {
                    transactionData_1 = getTransactionData(row, transactionType);
                    subsidiaryData_1 = getSubsidiaryData(row);
                    entityData_1 = isPurchase_1 ? getVendorData(row) : getCustomerData(row);
                    carrierInformationData_1 = getCarrierInformationData(row);
                    shipmentInformationData_1 = getShipmentInformationData(row);
                    transactionTotal_1 = (0, roundingLib_1.sum)(transactionTotal_1, transactionData_1.handlingRate);
                }
                var transactionItemFields = getTransactionItemFields(row, additionalTaxDetails_1, discountsMap_1);
                var _b = getItemTotalAndEstimatedTaxes(row, transactionItemFields, transactionCustomDataSourceFields), itemTotalAmount = _b.itemTotalAmount, itemEstimatedTaxAmounts = _b.itemEstimatedTaxAmounts;
                transactionTotal_1 = (0, roundingLib_1.sum)(transactionTotal_1, itemTotalAmount);
                goodsTotalAmount_1 = (0, roundingLib_1.sum)(goodsTotalAmount_1, itemTotalAmount);
                transactionEstimatedTaxAmounts_1 = accumulateEstimatedTaxAmounts(transactionEstimatedTaxAmounts_1, itemEstimatedTaxAmounts);
                description_1 += getItemDescription(row, transactionItemFields, transactionCustomDataSourceFields);
                var itemPosition = transactionItemFields.line - 1;
                if (!transactionCustomDataSourceFields.items[itemPosition]) {
                    if (transactionItemFields.discountAmount) {
                        deductionsTotal_1 = (0, roundingLib_1.sum)(deductionsTotal_1, transactionItemFields.discountAmount);
                    }
                    servicesTotalAmount_1 = (0, roundingLib_1.sum)(servicesTotalAmount_1, itemTotalAmount);
                    insuranceTotal_1 = (0, roundingLib_1.sum)(insuranceTotal_1, transactionItemFields.insuranceAmount);
                    otherExpensesTotal_1 = (0, roundingLib_1.sum)(otherExpensesTotal_1, transactionItemFields.otherExpensesAmount);
                    shippingTotal_1 = (0, roundingLib_1.sum)(shippingTotal_1, transactionItemFields.shippingRate);
                    afrmmTotal_1 = (0, roundingLib_1.sum)(afrmmTotal_1, transactionItemFields.afrmmAmount);
                    clearanceTotal_1 = (0, roundingLib_1.sum)(clearanceTotal_1, transactionItemFields.clearanceAmount);
                    transactionTotal_1 = (0, roundingLib_1.minus)(transactionTotal_1, transactionItemFields.discountAmount);
                    transactionCustomDataSourceFields.items[itemPosition] = transactionItemFields;
                }
                var alias = row[taxMapping_1.TaxAliasFields.TaxAlias];
                var taxDetailsData = getTaxDetailsData(row, parameterTypeAliasMapping_1, transactionItemFields.line);
                transactionTotal_1 = addTaxAmountToTransactionTotal(transactionItemFields, transactionTotal_1, taxDetailsData);
                transactionTotal_1 = decreaseTaxAmountToTransactionTotal(transactionTotal_1, taxDetailsData, icmsDesoneradoId_1);
                servicesTotalAmount_1 = addTaxAmountToServicesTotal(transactionItemFields, servicesTotalAmount_1, taxDetailsData);
                if (alias) {
                    transactionCustomDataSourceFields.items[itemPosition].tax[alias] = taxDetailsData;
                    transactionCustomDataSourceFields.taxSummary = getTaxSummaryData(row, alias, transactionCustomDataSourceFields);
                }
                transactionCustomDataSourceFields.items[itemPosition].services = getItemServiceData(row, transactionItemFields.discountAmount, transactionType);
                var transactionDestination = (0, exports.getTransactionDestination)((_a = transactionItemFields.cfop) === null || _a === void 0 ? void 0 : _a.substring(0, 1));
                transactionCustomDataSourceFields.goods = getGoodsData(transactionDestination);
                transactionCustomDataSourceFields.services = getServiceData(row, description_1, (0, exports.isBillableExpense)(transactionItemFields));
            });
            transactionTotal_1 = (0, roundingLib_1.sum)(transactionTotal_1, insuranceTotal_1, otherExpensesTotal_1, shippingTotal_1, afrmmTotal_1, clearanceTotal_1);
            transactionCustomDataSourceFields.carrierInformation = carrierInformationData_1;
            transactionCustomDataSourceFields.shipmentInformation = shipmentInformationData_1;
            transactionData_1.shippingRate = shippingTotal_1;
            transactionCustomDataSourceFields.transaction = transactionData_1;
            transactionCustomDataSourceFields.subsidiary = subsidiaryData_1;
            transactionCustomDataSourceFields.transaction.deductionsTotal = deductionsTotal_1;
            transactionCustomDataSourceFields.transaction.transactionTotal = transactionTotal_1;
            transactionCustomDataSourceFields.transaction.goodsTotalAmount = goodsTotalAmount_1;
            transactionCustomDataSourceFields.transaction.servicesTotalAmount = servicesTotalAmount_1;
            transactionCustomDataSourceFields.transaction.insuranceTotal = insuranceTotal_1;
            transactionCustomDataSourceFields.transaction.otherIncidentalExpensesAmount = otherExpensesTotal_1;
            transactionCustomDataSourceFields.transaction.otherIncidentalExpensesTotal = (0, roundingLib_1.sum)(otherExpensesTotal_1, afrmmTotal_1, clearanceTotal_1);
            transactionCustomDataSourceFields.templateUtils = (0, exports.getTemplateUtils)();
            handleEstimatedTaxes(transactionCustomDataSourceFields.transaction, transactionEstimatedTaxAmounts_1, searchResult[0], subsidiaryData_1.simplesNacionalOption);
            setEntityData(transactionCustomDataSourceFields, entityData_1, isPurchase_1);
            transactionCustomDataSourceFields = (0, exports.createMissingTaxDetails)(transactionCustomDataSourceFields, parameterTypeAliasMapping_1);
            var csrfParametersAliases = (0, csrfCustomDataSourceLib_1.splitCsrfAdditionalTaxDetails)(transactionCustomDataSourceFields.items, additionalTaxDetails_1);
            (0, csrfCustomDataSourceLib_1.summarizeCsrfTaxes)(transactionCustomDataSourceFields.items, transactionCustomDataSourceFields.taxSummary, csrfParametersAliases);
            setItemsInventoryDetailData(transactionCustomDataSourceFields);
            return {
                success: true,
                data: transactionCustomDataSourceFields
            };
        }
        catch (error) {
            log.error("getCustomDataSourceInvoiceData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: transactionCustomDataSourceFields
            };
        }
    }
    exports.getCustomDataSourceInvoiceData = getCustomDataSourceInvoiceData;
    function getCustomDataSourceVendorCreditData(transactionId, transactionType) {
        var dataSourceInvoiceData = getCustomDataSourceInvoiceData(transactionId, transactionType);
        if (dataSourceInvoiceData.success) {
            calculateIpiReturnPercentage(dataSourceInvoiceData.data);
        }
        return dataSourceInvoiceData;
    }
    exports.getCustomDataSourceVendorCreditData = getCustomDataSourceVendorCreditData;
    function calculateIpiReturnPercentage(dataSourceInvoiceData) {
        if (dataSourceInvoiceData.subsidiary.lineOfBusiness !== lineOfBusiness_1.LineOfBusinessValues.FabricacaoIndustrial) {
            var vendorBillItemsQuantity_1 = (0, transactionEntity_1.getItemsQuantityFromVendorBillByVendorReturnAuth)(dataSourceInvoiceData.transaction.createdFrom);
            dataSourceInvoiceData.items.forEach(function (item) {
                if (item.tax["ipi"]) {
                    var itemQuantity = item.quantity;
                    var itemOriginQuantity = vendorBillItemsQuantity_1[item.id] || 0;
                    item.ipiPercentageReturn = (0, roundingLib_1.round)((0, roundingLib_1.divide)((0, roundingLib_1.multiply)(itemQuantity, 100), itemOriginQuantity));
                }
            });
        }
    }
    function addTaxAmountToTransactionTotal(transactionItemFields, transactionTotal, taxDetailsData) {
        if ((0, exports.isBillableExpense)(transactionItemFields) && taxDetailsData.isTaxInNetAmount) {
            return (0, roundingLib_1.sum)(transactionTotal, taxDetailsData.taxAmount);
        }
        if (!taxDetailsData.isTaxInNetAmount && !taxDetailsData.isWithHolding && taxDetailsData.taxAmount) {
            return (0, roundingLib_1.sum)(transactionTotal, taxDetailsData.taxAmount);
        }
        return transactionTotal;
    }
    function decreaseTaxAmountToTransactionTotal(transactionTotal, taxDetailsData, icmsDesoneradoId) {
        // TODO: Should we decrease all withholding taxes?
        if (taxDetailsData.taxCode === icmsDesoneradoId) {
            return (0, roundingLib_1.minus)(transactionTotal, taxDetailsData.taxAmount);
        }
        return transactionTotal;
    }
    function addTaxAmountToServicesTotal(transactionItemFields, serviceTotal, taxDetailsData) {
        if ((0, exports.isBillableExpense)(transactionItemFields) && taxDetailsData.isTaxInNetAmount) {
            return (0, roundingLib_1.sum)(serviceTotal, taxDetailsData.taxAmount);
        }
        return serviceTotal;
    }
    function getCustomDataSourceImportBill(transactionId, transactionType) {
        var _a;
        try {
            var transactionCustomDataSourceFields = getCustomDataSourceInvoiceData(transactionId, transactionType);
            if (transactionCustomDataSourceFields.success) {
                if (!((_a = transactionCustomDataSourceFields.data.vendor.internationalTaxRegistration) === null || _a === void 0 ? void 0 : _a.trim())) {
                    transactionCustomDataSourceFields.data.vendor.internationalTaxRegistration = "00000";
                }
                transactionCustomDataSourceFields.data.vendor.billingAddress.cityCode = "9999999";
                transactionCustomDataSourceFields.data.vendor.billingAddress.state = "EX";
            }
            return transactionCustomDataSourceFields;
        }
        catch (error) {
            log.error("getCustomDataSourceImportBill ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: getEmptyCustomDataSourceInvoiceResult()
            };
        }
    }
    exports.getCustomDataSourceImportBill = getCustomDataSourceImportBill;
    function handleEstimatedTaxes(transaction, estimatedTaxAmounts, firstRow, isSimplesNacional) {
        transaction.estimatedTotalTaxAmount = estimatedTaxAmounts.estimatedTotalTaxAmount;
        transaction.estimatedTotalTaxRate = getEstimatedTotalTaxRate(firstRow);
        if (isSimplesNacional) {
            transaction.estimatedSimplesNacionalTaxRate = getRowValueIfExists(firstRow, estimatedTax_1.EstimatedTaxFields.SimplesNacionalTaxRate);
        }
        else {
            transaction.estimatedFederalTaxAmount = estimatedTaxAmounts.estimatedFederalTaxAmount;
            transaction.estimatedStateTaxAmount = estimatedTaxAmounts.estimatedStateTaxAmount;
            transaction.estimatedMunicipalTaxAmount = estimatedTaxAmounts.estimatedMunicipalTaxAmount;
            transaction.estimatedFederalTaxRate = getRowValueIfExists(firstRow, estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem);
            transaction.estimatedStateTaxRate = getRowValueIfExists(firstRow, estimatedTax_1.EstimatedTaxFields.StateTaxRate);
            transaction.estimatedMunicipalTaxRate = getRowValueIfExists(firstRow, estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate);
        }
    }
    exports.handleEstimatedTaxes = handleEstimatedTaxes;
    function getCustomDataSourceNumberVoidingProcessData(transactionId) {
        try {
            var dataSourceFields = (0, numberVoidingProcessEntity_1.getNumberVoidingProcessCustomDataSourceFields)(transactionId);
            var numberVoidingProcessCustomDataSourceFields = {
                customer: {},
                subsidiary: {
                    address: { cityCode: dataSourceFields.cityCode },
                    federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(dataSourceFields.federalTaxRegistration)
                },
                goods: {
                    documentModel: "55",
                    voidNumberReason: dataSourceFields.justification
                },
                transaction: {
                    categoryId: (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods).id,
                    subsidiary: dataSourceFields.subsidiaryId,
                    recordType: numberVoidingProcess_1.NumberVoidingProcessRecordType,
                    createdDate: dataSourceFields.createdDate,
                    certifiedDocumentSeries: dataSourceFields.series,
                    certifiedDocumentNumber: dataSourceFields.number
                }
            };
            log.error("numberVoidingProcessCustomDataSourceFields", numberVoidingProcessCustomDataSourceFields);
            return { success: true, data: numberVoidingProcessCustomDataSourceFields };
        }
        catch (error) {
            log.error("getCustomDataSourceNumberVoidingProcessData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: getEmptyCustomDataSourceInvoiceResult()
            };
        }
    }
    exports.getCustomDataSourceNumberVoidingProcessData = getCustomDataSourceNumberVoidingProcessData;
    var getCustomDataSourceGnreData = function (transactionId) {
        var transactionCustomDataSourceFields = getEmptyCustomDataSourceInvoiceResult();
        try {
            var searchResult = (0, transactionEntity_1.getGnreCustomDataSourceFields)(transactionId);
            var searchResultStatus = getSearchResultStatus(searchResult);
            if (!searchResultStatus.success) {
                return {
                    success: false,
                    message: searchResultStatus.message,
                    data: transactionCustomDataSourceFields
                };
            }
            var discountsMap_2 = (0, discountsLib_1.getDiscountsMap)(searchResult);
            searchResult = (0, discountsLib_1.removeDiscountItems)(searchResult);
            var transactionTotal_2 = 0;
            var transactionData_2 = null;
            var subsidiaryData_2 = null;
            var entityData_2 = null;
            var isIncoming_1 = null;
            var additionalTaxDetails_2 = getAdditionalTaxDetails(transactionId);
            var parameterTypeAliasMapping_2 = (0, parameterTypeAliasMappingEntity_1.getParameterTypeAliasMappingByTransactionId)(transactionId, additionalTaxDetails_2);
            (0, exports.rewriteItemLineSequenceNumbers)(searchResult);
            searchResult.forEach(function (row) {
                var _a;
                if (!transactionData_2) {
                    isIncoming_1 = (0, transactionLib_1.isIncomingTransaction)(row[transaction_1.TransactionStandardFields.RecordType]);
                    transactionData_2 = getTransactionData(row, transaction_1.TransactionGnreRecordType);
                    subsidiaryData_2 = getSubsidiaryData(row);
                    entityData_2 = isIncoming_1 ? getVendorData(row) : getCustomerData(row);
                    transactionTotal_2 = (0, roundingLib_1.sum)(transactionTotal_2, transactionData_2.shippingRate, transactionData_2.handlingRate);
                }
                transactionTotal_2 = (0, roundingLib_1.sum)(transactionTotal_2, getItemGrossAmount(row));
                var transactionItemFields = getTransactionItemFields(row, additionalTaxDetails_2, discountsMap_2);
                var taxDetailsData = getTaxDetailsData(row, parameterTypeAliasMapping_2, transactionItemFields.line);
                if (!taxDetailsData.isTaxInNetAmount && taxDetailsData.taxAmount) {
                    transactionTotal_2 = (0, roundingLib_1.sum)(transactionTotal_2, taxDetailsData.taxAmount);
                }
                var itemPosition = transactionItemFields.line - 1;
                if (!transactionCustomDataSourceFields.items[itemPosition]) {
                    transactionCustomDataSourceFields.items[itemPosition] = transactionItemFields;
                    transactionTotal_2 = (0, roundingLib_1.minus)(transactionTotal_2, transactionItemFields.discountAmount);
                }
                var alias = row[taxMapping_1.TaxAliasFields.TaxAlias];
                transactionCustomDataSourceFields.taxSummary = getTaxSummaryData(row, alias, transactionCustomDataSourceFields);
                var transactionDestination = (0, exports.getTransactionDestination)((_a = transactionItemFields.cfop) === null || _a === void 0 ? void 0 : _a.substring(0, 1));
                transactionCustomDataSourceFields.goods = getGoodsData(transactionDestination);
            });
            transactionCustomDataSourceFields.transaction = transactionData_2;
            transactionCustomDataSourceFields.transaction.transactionTotal = transactionTotal_2;
            transactionCustomDataSourceFields.subsidiary = subsidiaryData_2;
            transactionCustomDataSourceFields.transaction.isGnre = true;
            if (isIncoming_1) {
                transactionCustomDataSourceFields.vendor = entityData_2;
            }
            else {
                transactionCustomDataSourceFields.customer = entityData_2;
            }
            return {
                success: true,
                data: transactionCustomDataSourceFields
            };
        }
        catch (error) {
            log.error("getCustomDataSourceGnreData ERROR: ", JSON.stringify(error));
            return {
                success: false,
                message: buildEDocumentGenerationExceptionMessage(error),
                data: transactionCustomDataSourceFields
            };
        }
    };
    exports.getCustomDataSourceGnreData = getCustomDataSourceGnreData;
    function isPurchaseTransaction(transactionType) {
        return (transactionType == inboundDelivery_1.InboundDeliveryCustomTransactionType ||
            transactionType == inboundDelivery_1.InboundDeliveryCreditCustomTransactionType ||
            transactionType === importBill_1.ImportBillTransactionType ||
            transactionType === vendorCredit_1.VendorCreditRecordType);
    }
    function getItemTotalAndEstimatedTaxes(row, transactionItemFields, transactionCustomDataSourceFields) {
        var itemPosition = transactionItemFields.line - 1;
        var itemTotalAmount = 0;
        var itemEstimatedTaxAmounts = {
            estimatedTotalTaxAmount: 0,
            estimatedFederalTaxAmount: 0,
            estimatedStateTaxAmount: 0,
            estimatedMunicipalTaxAmount: 0
        };
        if (!transactionCustomDataSourceFields.items[itemPosition]) {
            if (!(0, discountsLib_1.isDiscountItem)(row)) {
                itemTotalAmount = getItemGrossAmount(row);
                itemTotalAmount = (0, exports.getNetAmountIfBillableExpense)(transactionItemFields, itemTotalAmount);
                itemEstimatedTaxAmounts = {
                    estimatedTotalTaxAmount: transactionItemFields.estimatedTotalTaxAmount,
                    estimatedFederalTaxAmount: transactionItemFields.estimatedFederalTaxAmount,
                    estimatedStateTaxAmount: transactionItemFields.estimatedStateTaxAmount,
                    estimatedMunicipalTaxAmount: transactionItemFields.estimatedMunicipalTaxAmount
                };
            }
        }
        return { itemTotalAmount: itemTotalAmount, itemEstimatedTaxAmounts: itemEstimatedTaxAmounts };
    }
    exports.getItemTotalAndEstimatedTaxes = getItemTotalAndEstimatedTaxes;
    function accumulateEstimatedTaxAmounts(accumulatedTaxAmounts, itemTaxAmounts) {
        return {
            estimatedTotalTaxAmount: (0, roundingLib_1.sum)(accumulatedTaxAmounts.estimatedTotalTaxAmount, itemTaxAmounts.estimatedTotalTaxAmount),
            estimatedFederalTaxAmount: (0, roundingLib_1.sum)(accumulatedTaxAmounts.estimatedFederalTaxAmount, itemTaxAmounts.estimatedFederalTaxAmount),
            estimatedStateTaxAmount: (0, roundingLib_1.sum)(accumulatedTaxAmounts.estimatedStateTaxAmount, itemTaxAmounts.estimatedStateTaxAmount),
            estimatedMunicipalTaxAmount: (0, roundingLib_1.sum)(accumulatedTaxAmounts.estimatedMunicipalTaxAmount, itemTaxAmounts.estimatedMunicipalTaxAmount)
        };
    }
    exports.accumulateEstimatedTaxAmounts = accumulateEstimatedTaxAmounts;
    function getTransactionData(row, transactionType) {
        var isGoodsReturn = transactionType == goodsReturn_1.GoodsReturnCustomTransactionType;
        var isImportBill = transactionType == importBill_1.ImportBillTransactionType;
        var isVendorCredit = transactionType == vendorCredit_1.VendorCreditRecordType;
        var isInboundDelivery = transactionType == inboundDelivery_1.InboundDeliveryCustomTransactionType || transactionType == inboundDelivery_1.InboundDeliveryCreditCustomTransactionType;
        return {
            invoiceId: row["id"],
            invoiceNumber: row["transactionnumber"],
            subsidiary: String(row[transaction_1.TransactionItemFields.Subsidiary]),
            bulkNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.EDocumentBulkNumber], ""),
            rpsNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.RpsNumber], ""),
            rpsSeries: replaceStringWhenNull(row[transaction_1.TransactionFields.RpsSeries], ""),
            recordType: replaceStringWhenNull(row[transaction_1.TransactionStandardFields.RecordType], ""),
            certifiedDocumentNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.CertifiedDocumentNumber], ""),
            certifiedDocumentSeries: replaceStringWhenNull(row[transaction_1.TransactionFields.CertifiedDocumentSeries], ""),
            rpsDate: replaceStringWhenNull(row[transaction_1.TransactionFields.RpsDate], ""),
            transactionNatureId: replaceNumberWhenNull(row["transactionnatureid"], 0),
            transactionNatureCode: replaceStringWhenNull(row[transactionNature_1.TransactionNatureFields.ExternalId], ""),
            transactionNatureDescription: replaceStringWhenNull(row[transactionNature_1.TransactionNatureFields.Name], ""),
            transactionTotal: 0,
            goodsTotalAmount: 0,
            estimatedTotalTaxAmount: 0,
            deductionsTotal: 0,
            additionalInformation: replaceStringWhenNull(row[transaction_1.TransactionFields.AdditionalInformation], ""),
            purpose: isGoodsReturn || isVendorCredit ? "4" : "1",
            documentType: isGoodsReturn || isImportBill || isInboundDelivery ? "0" : "1",
            paymentType: isGoodsReturn || isVendorCredit ? "90" : "01",
            status: replaceStringWhenNull(row[certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias], ""),
            categoryId: replaceStringWhenNull(row[transaction_1.TransactionFields.EDocumentCategory], ""),
            accessKey: replaceStringWhenNull(row[transaction_1.TransactionFields.AccessKey], ""),
            certificationProtocol: replaceStringWhenNull(row[transaction_1.TransactionFields.CertificationProtocol], ""),
            referencedElectronicInvoice: replaceStringWhenNull(row[transaction_1.TransactionFields.ReferencedElectronicInvoice], ""),
            certificationDate: replaceStringWhenNull(row[transaction_1.TransactionFields.CertificationDate], ""),
            shippingRate: replaceNumberWhenNull(row[transaction_1.TransactionShipmentFields.ShippingRate], 0),
            handlingRate: replaceNumberWhenNull(row[transaction_1.TransactionShipmentFields.HandlingRate], 0),
            installments: (0, installmentEntity_1.getTransactionInstallments)(row[transaction_1.TransactionFields.Id]),
            createdDate: replaceStringWhenNull(row[transaction_1.TransactionFields.CreatedDate], ""),
            eDocumentCategoryExternalId: replaceStringWhenNull(row["categoryexternalid"], ""),
            importDeclarationNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.ImportDeclarationNumber], ""),
            importRegistrationDate: row[transaction_1.TransactionFields.ImportRegistrationDate],
            placeClearance: replaceStringWhenNull(row["placeclearance"], ""),
            clearanceDate: row[transaction_1.TransactionFields.ClearanceDate],
            internationalTransportationMethodExternalId: replaceStringWhenNull(row["internationaltransportationmethodexternalid"], ""),
            modeImportExternalId: replaceStringWhenNull(row["modeimportexternalid"], ""),
            exporterCode: replaceStringWhenNull(row[transaction_1.TransactionFields.ExporterCode], ""),
            numberDrawbackConcessionAct: replaceStringWhenNull(row[transaction_1.TransactionFields.NumberDrawbackConcessionAct], ""),
            fciControlNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.FCIControlNumber], ""),
            intermediaryInternalId: replaceNumberWhenNull(row[transaction_1.TransactionFields.MarketplacePlatformIntermediary], 0),
            intermediaryFederalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[transaction_1.IntermediaryFederalTaxRegistration]), ""),
            intermediaryMarketplaceId: replaceStringWhenNull(row[vendor_1.VendorFields.SubsidiaryIdInMarketplace], ""),
            createdFrom: replaceNumberWhenNull(row[transaction_1.TransactionLineStandardFields.CreatedFrom], 0),
            transactionDate: replaceStringWhenNull(row[transaction_1.TransactionStandardFields.TransactionDate], ""),
            acquirerFederalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[transaction_1.TransactionFields.AcquirerFederalTaxRegistration]), ""),
            stateOfTheAcquirer: replaceStringWhenNull(row[transaction_1.TransactionFields.StateOfTheAcquirer], "")
        };
    }
    exports.getTransactionData = getTransactionData;
    function getCarrierInformationData(row) {
        return {
            name: replaceStringWhenNull(row[transaction_1.TransactionCarrierInformationFields.Name], ""),
            shippingServiceType: replaceStringWhenNull(row["shippingservicetype"], "9"),
            anttCode: replaceStringWhenNull(row[transaction_1.TransactionCarrierInformationFields.ANTTCode], ""),
            licensePlate: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[transaction_1.TransactionCarrierInformationFields.LicensePlate]), ""),
            licensePlateState: replaceStringWhenNull(row[transaction_1.TransactionCarrierInformationFields.LicensePlateState], ""),
            federalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration]), ""),
            address: replaceStringWhenNull(row[transaction_1.TransactionCarrierInformationFields.Address], ""),
            city: replaceStringWhenNull(row["carriercityname"], ""),
            siafiCityCode: replaceStringWhenNull(row["carriersiaficitycode"], ""),
            state: replaceStringWhenNull(row[transaction_1.TransactionCarrierInformationFields.State], ""),
            stateTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[transaction_1.TransactionCarrierInformationFields.StateTaxRegistration]), "")
        };
    }
    exports.getCarrierInformationData = getCarrierInformationData;
    function getShipmentInformationData(row) {
        return {
            quantity: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.Quantity], ""),
            species: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.Species], ""),
            brand: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.Brand], ""),
            numbering: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.Numbering], ""),
            grossWeight: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.GrossWeight], ""),
            netWeight: replaceStringWhenNull(row[transaction_1.TransactionShipmentInformationFields.NetWeight], "")
        };
    }
    exports.getShipmentInformationData = getShipmentInformationData;
    function getItemGrossAmount(row) {
        return (0, roundingLib_1.roundOff)((0, roundingLib_1.multiply)(row[transaction_1.TransactionItemFields.RateAmount], row[transaction_1.TransactionItemFields.Quantity])) || 0;
    }
    exports.getItemGrossAmount = getItemGrossAmount;
    var getNetAmountIfBillableExpense = function (transactionItemFields, totalAmount) {
        if ((0, exports.isBillableExpense)(transactionItemFields)) {
            totalAmount = (0, roundingLib_1.roundOff)((0, roundingLib_1.sum)(totalAmount, transactionItemFields.netAmount));
        }
        return totalAmount;
    };
    exports.getNetAmountIfBillableExpense = getNetAmountIfBillableExpense;
    var isBillableExpense = function (transactionItemFields) {
        return !transactionItemFields.itemType && !!transactionItemFields.billableUniqueKey;
    };
    exports.isBillableExpense = isBillableExpense;
    function getTransactionItemFields(row, additionalTaxDetails, discountsMap) {
        var _a, _b, _c;
        var taxesLineInformation = [];
        var shippingHandlingAndExpensesData = null;
        if ((additionalTaxDetails === null || additionalTaxDetails === void 0 ? void 0 : additionalTaxDetails.lines) && additionalTaxDetails.lines.length > 0) {
            var line = additionalTaxDetails.lines.filter(function (taxDetailsLines) { return taxDetailsLines.lineNumber === Number(row[transaction_1.TransactionItemFields.Line]); })[0];
            taxesLineInformation = line ? line.taxesLineInformation : [];
            shippingHandlingAndExpensesData = (0, exports.getShippingHandlingAndExpensesData)(taxesLineInformation);
        }
        var estimatedItemTaxes = calculateItemEstimatedTotalTaxAmount(row);
        return {
            line: Number(row[transaction_1.TransactionItemFields.Line]),
            originalLine: Number(row["originallinesequence"]),
            itemType: row[transaction_1.TransactionItemFields.ItemType],
            billableUniqueKey: row[transaction_1.TransactionBillablesFields.UniqueKey],
            itemCode: row[item_1.ItemFields.DisplayName] || row[item_1.ItemFields.ItemName],
            rate: row[transaction_1.TransactionItemFields.Rate],
            rateAmount: row[transaction_1.TransactionItemFields.RateAmount],
            quantity: row[transaction_1.TransactionItemFields.Quantity],
            subsidiary: String(row[transaction_1.TransactionItemFields.Subsidiary]),
            netAmount: row[transaction_1.TransactionLineStandardFields.NetAmount],
            grossAmount: getItemGrossAmount(row),
            description: row["itemdescription"],
            cfop: replaceStringWhenNull((_a = row["cfop"]) === null || _a === void 0 ? void 0 : _a.toString().replace(/\./g, ""), ""),
            mcn: replaceStringWhenNull((_b = row[itemCode_1.ItemCodeFields.Code]) === null || _b === void 0 ? void 0 : _b.toString().replace(/\./g, ""), ""),
            //TODO - MPN - Manufacturers Part Number
            ean: replaceStringWhenNull(row[item_1.ItemFields.UpcCode], "SEM GTIN"),
            cest: replaceStringWhenNull((_c = row[cest_1.CestFields.Code]) === null || _c === void 0 ? void 0 : _c.toString().replace(/\./g, ""), "0000000"),
            ipiLegalFramingCode: replaceStringWhenNull(row["ipilegalframingcode"], ""),
            unitOfMeasure: replaceStringWhenNull(row[transaction_1.TransactionLineStandardFields.UnitOfMeasure], ""),
            id: Number(replaceStringWhenNull(row["iteminternalid"], "0")),
            //TODO - check if will exist taxable fields or just repeat
            taxableEan: replaceStringWhenNull(row[item_1.ItemFields.UpcCode], "SEM GTIN"),
            taxableQuantity: replaceNumberWhenNull(row[transaction_1.TransactionItemFields.Quantity], 0),
            taxableUnitOfMeasure: replaceStringWhenNull(row[transaction_1.TransactionLineStandardFields.UnitOfMeasure], ""),
            taxableRateAmount: replaceNumberWhenNull(row[transaction_1.TransactionItemFields.RateAmount], 0),
            estimatedTotalTaxAmount: estimatedItemTaxes.estimatedTotalTaxAmount,
            estimatedFederalTaxAmount: estimatedItemTaxes.estimatedFederalTaxAmount,
            estimatedStateTaxAmount: estimatedItemTaxes.estimatedStateTaxAmount,
            estimatedMunicipalTaxAmount: estimatedItemTaxes.estimatedMunicipalTaxAmount,
            goodsOrigin: row["itemorigin"] ? row["itemorigin"].substring(0, 1) : "0",
            // @ts-ignore Needed to initiate the object to add properties on the fly
            tax: {},
            shippingRate: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.shippingRate, 0),
            handlingRate: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.handlingRate, 0),
            insuranceAmount: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.insuranceAmount, 0),
            clearanceAmount: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.customsClearanceAmount, 0),
            otherExpensesAmount: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.otherIncidentalAmount, 0),
            afrmmAmount: replaceNumberWhenNull(shippingHandlingAndExpensesData === null || shippingHandlingAndExpensesData === void 0 ? void 0 : shippingHandlingAndExpensesData.afrmmAmount, 0),
            discountAmount: replaceNumberWhenNull(sumItemDiscounts(discountsMap, row), 0),
            additionNumber: replaceStringWhenNull(row["additionnumber"], ""),
            additionSequentialNumber: replaceNumberWhenNull(row["additionsequentialnumber"], null),
            foreignManufacturerCode: replaceStringWhenNull(row["foreignmanufacturercode"], "")
        };
    }
    exports.getTransactionItemFields = getTransactionItemFields;
    var getShippingHandlingAndExpensesData = function (taxesLineInformation) {
        var itemTaxesLineData = {
            shippingRate: 0,
            handlingRate: 0,
            insuranceAmount: 0,
            customsClearanceAmount: 0,
            otherIncidentalAmount: 0,
            afrmmAmount: 0
        };
        taxesLineInformation.forEach(function (taxInformation) {
            // Values may be present in more than one tax line info, that's why we are checking if they are empty before assigning
            if (taxInformation.shipping && itemTaxesLineData.shippingRate === 0) {
                itemTaxesLineData.shippingRate = taxInformation.shipping;
            }
            if (taxInformation.handling && itemTaxesLineData.handlingRate === 0) {
                itemTaxesLineData.handlingRate = taxInformation.handling;
            }
            getDataFromExpenses(taxInformation.expenses, itemTaxesLineData);
        });
        return {
            shippingRate: itemTaxesLineData.shippingRate,
            handlingRate: itemTaxesLineData.handlingRate,
            insuranceAmount: itemTaxesLineData.insuranceAmount,
            afrmmAmount: itemTaxesLineData.afrmmAmount,
            customsClearanceAmount: itemTaxesLineData.customsClearanceAmount,
            otherIncidentalAmount: itemTaxesLineData.otherIncidentalAmount
        };
    };
    exports.getShippingHandlingAndExpensesData = getShippingHandlingAndExpensesData;
    function getDataFromExpenses(expenses, itemTaxesLineData) {
        if (!expenses || expenses.length < 1)
            return;
        for (var _i = 0, expenses_1 = expenses; _i < expenses_1.length; _i++) {
            var expense = expenses_1[_i];
            if (!expense.amount)
                continue;
            handleExpenseAmountMapping(expense, itemTaxesLineData);
        }
    }
    function handleExpenseAmountMapping(expense, itemTaxesLineData) {
        var _a;
        var expenseToCategoryMap = (_a = {},
            _a[customDataSourceDataLibTypes_1.ItemExpensesPropertyNames.shippingRate] = expenseCategory_1.ExpenseCategoryValues.FREIGHT,
            _a[customDataSourceDataLibTypes_1.ItemExpensesPropertyNames.insuranceAmount] = expenseCategory_1.ExpenseCategoryValues.INSURANCE,
            _a[customDataSourceDataLibTypes_1.ItemExpensesPropertyNames.customsClearanceAmount] = expenseCategory_1.ExpenseCategoryValues.SISCOMEX_FEE,
            _a[customDataSourceDataLibTypes_1.ItemExpensesPropertyNames.otherIncidentalAmount] = expenseCategory_1.ExpenseCategoryValues.OTHER_COSTS,
            _a[customDataSourceDataLibTypes_1.ItemExpensesPropertyNames.afrmmAmount] = expenseCategory_1.ExpenseCategoryValues.AFRMM,
            _a);
        for (var _i = 0, _b = Object.keys(expenseToCategoryMap); _i < _b.length; _i++) {
            var propertyName = _b[_i];
            if (expense.expenseCategoryExternalId == expenseToCategoryMap[propertyName] && itemTaxesLineData[propertyName] === 0) {
                itemTaxesLineData[propertyName] = expense.amount;
            }
        }
    }
    function sumItemDiscounts(discountsMap, row) {
        var _a, _b;
        var discountTotal = 0;
        if ((_a = discountsMap[row[transaction_1.TransactionItemFields.Line]]) === null || _a === void 0 ? void 0 : _a.lineDiscount) {
            discountTotal = (0, roundingLib_1.sum)(discountTotal, discountsMap[row[transaction_1.TransactionItemFields.Line]].lineDiscount);
        }
        if ((_b = discountsMap[row[transaction_1.TransactionItemFields.Line]]) === null || _b === void 0 ? void 0 : _b.headerDiscount) {
            discountTotal = (0, roundingLib_1.sum)(discountTotal, discountsMap[row[transaction_1.TransactionItemFields.Line]].headerDiscount);
        }
        return discountTotal;
    }
    function getTaxDetailsData(row, parameterAliasMapping, itemLine) {
        var taxDetails = {
            taxRate: row[transaction_1.TaxDetailsFields.TaxRate],
            taxType: row[transaction_1.TaxDetailsFields.TaxType],
            taxAmount: row[transaction_1.TaxDetailsFields.TaxAmount],
            taxCode: row[transaction_1.TaxDetailsFields.TaxCode],
            taxBasis: row[transaction_1.TaxDetailsFields.TaxBasis],
            isWithHolding: toBoolean(row[taxType_1.TaxTypeFields.isWithHolding]),
            isTaxInNetAmount: toBoolean(row[taxType_1.TaxTypeFields.TaxInNetAmount]),
            cst: "",
            csosn: "",
            mva: "",
            taxBasisDeterminationMode: "",
            reductionRate: ""
        };
        return setParameterTypeAliasMappingValue(parameterAliasMapping, taxDetails, itemLine);
    }
    exports.getTaxDetailsData = getTaxDetailsData;
    function setParameterTypeAliasMappingValue(parameterAliasMapping, taxDetails, itemLine) {
        if (!parameterAliasMapping) {
            return taxDetails;
        }
        parameterAliasMapping.forEach(function (parameter) {
            if (parameter.taxCode == taxDetails.taxCode) {
                for (var _i = 0, _a = parameter.lines; _i < _a.length; _i++) {
                    var parameterLine = _a[_i];
                    if (parameterLine == itemLine) {
                        // Updates parameter value (CST). E.g. taxdetails.cst = 00
                        taxDetails[parameter.parameterAlias] = parameter.value;
                        break;
                    }
                }
            }
        });
        return taxDetails;
    }
    exports.setParameterTypeAliasMappingValue = setParameterTypeAliasMappingValue;
    function getSubsidiaryData(row) {
        return {
            federalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[subsidiary_1.SubsidiaryFields.FederalTaxRegistration]), ""),
            stateTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[subsidiary_1.SubsidiaryFields.StateTaxRegistration]), ""),
            municipalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[subsidiary_1.SubsidiaryFields.MunicipalTaxRegistration]), ""),
            culturalSponsor: toBoolean(row[subsidiary_1.SubsidiaryFields.CulturalSponsor]),
            simplesNacionalOption: row[subsidiary_1.SubsidiaryFields.SuiteTaxLatamTaxRegime] == subsidiary_1.TaxRegimeEnum.SimplesNacionalOption,
            name: replaceStringWhenNull(row["subsidiaryname"], ""),
            crtCode: replaceStringWhenNull(row[crtCode_1.CrtCodeFields.CrtCode], "3"),
            cnaeCode: replaceStringWhenNull(row["subsidiarycnaecode"], ""),
            address: {
                zipCode: replaceStringWhenNull(row["subsidiaryzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["subsidiarynumber"], ""),
                street: replaceStringWhenNull(row["subsidiarystreet"], ""),
                state: replaceStringWhenNull(row["subsidiarystate"], ""),
                city: replaceStringWhenNull(row["subsidiarycityname"], ""),
                cityCode: replaceStringWhenNull(row["subsidiarycitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["subsidiarysiaficitycode"], ""),
                district: replaceStringWhenNull(row["subsidiarydistrict"], ""),
                complement: replaceStringWhenNull(row["subsidiarycomplement"], ""),
                country: replaceStringWhenNull(row["subsidiarycountry"], ""),
                phone: replaceStringWhenNull(row["subsidiaryphone"], "").replace(/\D+/g, ""),
                countryCode: replaceStringWhenNull(row["subsidiarycountrycode"], "")
            },
            shippingAddress: {
                zipCode: replaceStringWhenNull(row["subsidiaryshippingzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["subsidiaryshippingnumber"], ""),
                street: replaceStringWhenNull(row["subsidiaryshippingstreet"], ""),
                state: replaceStringWhenNull(row["subsidiaryshippingstate"], ""),
                city: replaceStringWhenNull(row["subsidiaryshippingcityname"], ""),
                cityCode: replaceStringWhenNull(row["subsidiaryshippingcitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["subsidiaryshippingsiaficitycode"], ""),
                district: replaceStringWhenNull(row["subsidiaryshippingdistrict"], ""),
                complement: replaceStringWhenNull(row["subsidiaryshippingcomplement"], ""),
                country: replaceStringWhenNull(row["subsidiaryshippingcountry"], ""),
                phone: replaceStringWhenNull(row["subsidiaryshippingphone"], "").replace(/\D+/g, ""),
                countryCode: replaceStringWhenNull(row["subsidiaryshippingcountrycode"], "")
            },
            lineOfBusiness: replaceStringWhenNull(row["subsidiarylob"], ""),
            fax: replaceStringWhenNull(row[subsidiary_1.SubsidiaryFields.Fax], ""),
            specialTaxRegime: replaceStringWhenNull(row["subsidiaryspecialtaxregimecode"], ""),
            taxAssessmentOnSimplesNacional: replaceStringWhenNull(row["subsidiarytaxassessmentcode"], ""),
            email: replaceStringWhenNull(row["subsidiaryemail"], "")
        };
    }
    exports.getSubsidiaryData = getSubsidiaryData;
    function getCustomerData(row) {
        //TODO Complemento doesn't exist in BRL Custom address form
        var isPerson = toBoolean(row[customer_1.CustomerFields.Type]);
        var customerName = isPerson ? "".concat(row[customer_1.CustomerFields.FirstName], " ").concat(row[customer_1.CustomerFields.LastName]) : row[customer_1.CustomerFields.CompanyName];
        return {
            customerName: customerName,
            federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(row[customer_1.CustomerFields.FederalTaxRegistration]),
            internationalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[customer_1.CustomerFields.InternationalTaxRegistration]), ""),
            stateTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[customer_1.CustomerFields.StateTaxRegistration]), ""),
            municipalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[customer_1.CustomerFields.MunicipalTaxRegistration]), ""),
            suframaRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[customer_1.CustomerFields.SuframaRegistration]), ""),
            billingAddress: {
                zipCode: replaceStringWhenNull(row["billingzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["billingnumber"], ""),
                street: replaceStringWhenNull(row["billingstreet"], ""),
                state: replaceStringWhenNull(row["billingstate"], ""),
                city: replaceStringWhenNull(row["billingcityname"], ""),
                cityCode: replaceStringWhenNull(row["billingcitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["billingsiaficitycode"], ""),
                district: replaceStringWhenNull(row["billingdistrict"], ""),
                complement: replaceStringWhenNull(row["billingcomplement"], ""),
                country: replaceStringWhenNull(row["billingcountry"], ""),
                countryCode: replaceStringWhenNull(row["billingcountrycode"], "")
            },
            shippingAddress: {
                zipCode: replaceStringWhenNull(row["shippingzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["shippingnumber"], ""),
                street: replaceStringWhenNull(row["shippingstreet"], ""),
                state: replaceStringWhenNull(row["shippingstate"], ""),
                city: replaceStringWhenNull(row["shippingcityname"], ""),
                cityCode: replaceStringWhenNull(row["shippingcitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["shippingsiaficitycode"], ""),
                district: replaceStringWhenNull(row["shippingdistrict"], ""),
                complement: replaceStringWhenNull(row["shippingcomplement"], ""),
                country: replaceStringWhenNull(row["shippingcountry"], ""),
                countryCode: replaceStringWhenNull(row["shippingcountrycode"], "")
            },
            isPerson: isPerson,
            email: replaceStringWhenNull(row[customer_1.CustomerFields.Email], ""),
            phone: replaceStringWhenNull(row[customer_1.CustomerFields.Phone], "").replace(/\D+/g, "")
        };
    }
    exports.getCustomerData = getCustomerData;
    function getVendorData(row) {
        //TODO Complemento doesn't exist in BRL Custom address form
        var isPerson = toBoolean(row[vendor_1.VendorFields.Type]);
        var vendorName = isPerson ? "".concat(row[vendor_1.VendorFields.FirstName], " ").concat(row[vendor_1.VendorFields.LastName]) : row[vendor_1.VendorFields.CompanyName];
        return {
            vendorName: vendorName,
            federalTaxRegistration: (0, stringFormatterLib_1.removeFormatting)(row[vendor_1.VendorFields.FederalTaxRegistration]),
            internationalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[vendor_1.VendorFields.InternationalTaxRegistration]), ""),
            stateTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[vendor_1.VendorFields.StateTaxRegistration]), ""),
            municipalTaxRegistration: replaceStringWhenNull((0, stringFormatterLib_1.removeFormatting)(row[vendor_1.VendorFields.MunicipalTaxRegistration]), ""),
            billingAddress: {
                zipCode: replaceStringWhenNull(row["billingzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["billingnumber"], ""),
                street: replaceStringWhenNull(row["billingstreet"], ""),
                state: replaceStringWhenNull(row["billingstate"], ""),
                city: replaceStringWhenNull(row["billingcityname"], ""),
                cityCode: replaceStringWhenNull(row["billingcitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["billingsiaficitycode"], ""),
                district: replaceStringWhenNull(row["billingdistrict"], ""),
                complement: replaceStringWhenNull(row["billingcomplement"], ""),
                country: replaceStringWhenNull(row["billingcountry"], ""),
                countryCode: replaceStringWhenNull(row["billingcountrycode"], "")
            },
            shippingAddress: {
                zipCode: replaceStringWhenNull(row["shippingzip"], "").replace("-", ""),
                number: replaceStringWhenNull(row["shippingnumber"], ""),
                street: replaceStringWhenNull(row["shippingstreet"], ""),
                state: replaceStringWhenNull(row["shippingstate"], ""),
                city: replaceStringWhenNull(row["shippingcityname"], ""),
                cityCode: replaceStringWhenNull(row["shippingcitycode"], ""),
                siafiCityCode: replaceStringWhenNull(row["shippingsiaficitycode"], ""),
                district: replaceStringWhenNull(row["shippingdistrict"], ""),
                complement: replaceStringWhenNull(row["shippingcomplement"], ""),
                country: replaceStringWhenNull(row["shippingcountry"], ""),
                countryCode: replaceStringWhenNull(row["shippingcountrycode"], "")
            },
            isPerson: isPerson,
            email: replaceStringWhenNull(row[vendor_1.VendorFields.Email], ""),
            phone: replaceStringWhenNull(row[vendor_1.VendorFields.Phone], "").replace(/\D+/g, "")
        };
    }
    exports.getVendorData = getVendorData;
    function getGoodsData(transactionDestination) {
        return {
            documentModel: "55",
            transactionDestination: transactionDestination
        };
    }
    function getItemServiceData(row, discountAmount, transactionType) {
        return {
            itemCode: row[itemCode_1.ItemCodeFields.Code],
            // TODO: add CodigoTributacao once this is available on SLE
            itemCityTaxCode: undefined,
            cityCode: replaceStringWhenNull(getCityCode(row, transactionType), ""),
            cityName: replaceStringWhenNull(getCityName(row, transactionType), ""),
            state: replaceStringWhenNull(getState(row, transactionType), ""),
            siafiCityCode: replaceStringWhenNull(getSiafiCityCode(row, transactionType), ""),
            itemCodeDescription: row["itemcodedescription"],
            unconditionalDiscountAmount: discountAmount
        };
    }
    exports.getItemServiceData = getItemServiceData;
    function getServiceData(row, description, isBillableExpense) {
        if (!isBillableExpense) {
            return {
                description: description.trim(),
                itemCodeDescription: row["itemcodedescription"]
            };
        }
        return null;
    }
    function getTaxSummaryData(row, alias, transactionCustomDataSourceFields) {
        if (transactionCustomDataSourceFields.taxSummary.hasOwnProperty(alias)) {
            transactionCustomDataSourceFields.taxSummary[alias].totalAmount = (0, roundingLib_1.sum)(transactionCustomDataSourceFields.taxSummary[alias].totalAmount, row[transaction_1.TaxDetailsFields.TaxAmount]);
            transactionCustomDataSourceFields.taxSummary[alias].taxBasis = (0, roundingLib_1.sum)(transactionCustomDataSourceFields.taxSummary[alias].taxBasis, row[transaction_1.TaxDetailsFields.TaxBasis]);
        }
        else {
            transactionCustomDataSourceFields.taxSummary[alias] = {
                totalAmount: row[transaction_1.TaxDetailsFields.TaxAmount],
                taxRate: row[transaction_1.TaxDetailsFields.TaxRate],
                isWithHolding: toBoolean(row[taxType_1.TaxTypeFields.isWithHolding]),
                taxBasis: row[transaction_1.TaxDetailsFields.TaxBasis],
                gnreRevenueCode: row["gnrerevenuecode"],
                gnreRevenueDetail: row["gnrerevenuedetail"],
                gnreItemCode: row["productcode"]
            };
        }
        return transactionCustomDataSourceFields.taxSummary;
    }
    exports.getTaxSummaryData = getTaxSummaryData;
    function getTransactionCorrectionLetterData(row) {
        return {
            certifiedDocumentNumber: replaceStringWhenNull(row[transaction_1.TransactionFields.CertifiedDocumentNumber], ""),
            certifiedDocumentSeries: replaceStringWhenNull(row[transaction_1.TransactionFields.CertifiedDocumentSeries], ""),
            certificationProtocol: replaceStringWhenNull(row[transaction_1.TransactionFields.CertificationProtocol], ""),
            certificationDate: replaceStringWhenNull(row[transaction_1.TransactionFields.CertificationDate], ""),
            accessKey: replaceStringWhenNull(row[transaction_1.TransactionFields.AccessKey], ""),
            sequenceNumber: replaceStringWhenNull(row[correctionLetter_1.CorrectionLetterFields.SequenceNumber], ""),
            correctionText: replaceStringWhenNull(row[correctionLetter_1.CorrectionLetterFields.CorrectionText], ""),
            categoryId: replaceStringWhenNull(row[transaction_1.TransactionFields.EDocumentCategory], ""),
            subsidiary: row[transaction_1.TransactionItemFields.Subsidiary],
            status: replaceStringWhenNull(row[certifiedEDocumentStatusEnum_1.EDocumentStatusScriptIdAlias], ""),
            recordType: row[transaction_1.TransactionFields.RecordType]
        };
    }
    exports.getTransactionCorrectionLetterData = getTransactionCorrectionLetterData;
    function getTransactionCancelData(row) {
        return {
            transactionId: row[transaction_1.TransactionFields.Id],
            transactionType: row[transaction_1.TransactionFields.RecordType]
            //TODO: To be implemented = motiveCancellation
        };
    }
    exports.getTransactionCancelData = getTransactionCancelData;
    function toBoolean(input) {
        if (input == null)
            return null;
        return input === "T";
    }
    exports.toBoolean = toBoolean;
    var getTransactionDestination = function (cfopDigit) {
        var transactionDestinationMap = {
            "1": transaction_1.TransactionDestination.Intrastate,
            "2": transaction_1.TransactionDestination.Interstate,
            "3": transaction_1.TransactionDestination.International,
            "5": transaction_1.TransactionDestination.Intrastate,
            "6": transaction_1.TransactionDestination.Interstate,
            "7": transaction_1.TransactionDestination.International
        };
        return transactionDestinationMap[cfopDigit] || "";
    };
    exports.getTransactionDestination = getTransactionDestination;
    /**
     * Creates missing tax details that are present in the additional tax details custom record (Exempt and Non Taxable tax details)
     * @param {string} transactionCustomDataSourceFields The transaction custom data source fields
     * @param {ParameterTypeAliasMapping[]} parameterAliasMapping The Parameter Type Alias Mapping Array
     * @returns {CustomDataSourceInvoiceResult} The modified transaction custom data source fields
     */
    var createMissingTaxDetails = function (transactionCustomDataSourceFields, parameterAliasMapping) {
        if (!transactionCustomDataSourceFields.goods || !parameterAliasMapping || parameterAliasMapping.length == 0) {
            return transactionCustomDataSourceFields;
        }
        transactionCustomDataSourceFields.items.forEach(function (item, itemIndex) {
            parameterAliasMapping.forEach(function (parameter) {
                for (var _i = 0, _a = parameter.lines; _i < _a.length; _i++) {
                    var parameterLine = _a[_i];
                    if (parameterLine == itemIndex + 1) {
                        if (!item.tax[parameter.taxAlias]) {
                            item.tax[parameter.taxAlias] = {
                                cst: "",
                                csosn: "",
                                reductionRate: "",
                                mva: "",
                                taxBasisDeterminationMode: "",
                                isWithHolding: false,
                                isTaxInNetAmount: true,
                                taxAmount: replaceNumberWhenNull(parameter.taxAmount, 0),
                                taxBasis: replaceNumberWhenNull(parameter.taxBasis, 0),
                                taxRate: replaceNumberWhenNull(parameter.taxRate, 0),
                                taxCode: parameter.taxCode,
                                taxType: 0
                            };
                        }
                        // Updates parameter value (CST). E.g. item.tax.icms.cst = 00
                        item.tax[parameter.taxAlias][parameter.parameterAlias] = parameter.value;
                    }
                }
            });
        });
        return transactionCustomDataSourceFields;
    };
    exports.createMissingTaxDetails = createMissingTaxDetails;
    /**
     * Rewrites item line sequence numbers when there is a gap in sequence.
     * Example: If query returns rows with property "linesequencenumber" = 1 and 4, this is rewritten to 1 and 2
     * NetSuite create gaps when attributing line numbers to item lines on transactions when COGS transaction lines are written.
     * Since our query filters out COGS transaction lines from results, "linesequencenumber" property has now gaps on it.
     * @param searchResults
     */
    var rewriteItemLineSequenceNumbers = function (searchResults) {
        searchResults.sort(function (a, b) {
            if (Number(a[transaction_1.TransactionItemFields.Line]) < Number(b[transaction_1.TransactionItemFields.Line]))
                return -1;
            if (Number(a[transaction_1.TransactionItemFields.Line]) > Number(b[transaction_1.TransactionItemFields.Line]))
                return 1;
            return 0;
        });
        var previousLineSequenceNumber = 0;
        var newLineSequenceNumber = 0;
        searchResults.forEach(function (item) {
            if (Number(item[transaction_1.TransactionItemFields.Line]) !== previousLineSequenceNumber) {
                previousLineSequenceNumber = Number(item[transaction_1.TransactionItemFields.Line]);
                newLineSequenceNumber++;
                item[transaction_1.TransactionItemFields.Line] = newLineSequenceNumber;
            }
            else if (Number(item[transaction_1.TransactionItemFields.Line]) !== newLineSequenceNumber) {
                item[transaction_1.TransactionItemFields.Line] = newLineSequenceNumber;
            }
        });
    };
    exports.rewriteItemLineSequenceNumbers = rewriteItemLineSequenceNumbers;
    var getTemplateUtils = function () {
        var fonts = (0, exports.getFontsData)();
        return {
            fonts: fonts
        };
    };
    exports.getTemplateUtils = getTemplateUtils;
    var getFontsData = function () {
        var _a, _b;
        var regularFontPath = "";
        var boldFontPath = "";
        var regularFontId = (0, fileEntity_1.getFileIdByName)("OracleSans_Rg.ttf");
        if (regularFontId) {
            regularFontPath = (_a = (0, fileDAO_1.getFileUrlFromId)(regularFontId)) === null || _a === void 0 ? void 0 : _a.replace(/&/g, "&amp;");
        }
        var boldFontId = (0, fileEntity_1.getFileIdByName)("OracleSans_Bd.ttf");
        if (boldFontId) {
            boldFontPath = (_b = (0, fileDAO_1.getFileUrlFromId)(boldFontId)) === null || _b === void 0 ? void 0 : _b.replace(/&/g, "&amp;");
        }
        var domain = "https://" +
            url.resolveDomain({
                hostType: url.HostType.APPLICATION
            });
        return {
            oracle_sans: regularFontPath ? domain + regularFontPath : "",
            oracle_sans_bold: boldFontPath ? domain + boldFontPath : ""
        };
    };
    exports.getFontsData = getFontsData;
    function replaceStringWhenNull(input, replacement) {
        return input || replacement;
    }
    exports.replaceStringWhenNull = replaceStringWhenNull;
    function replaceNumberWhenNull(input, replacement) {
        return input || replacement;
    }
    exports.replaceNumberWhenNull = replaceNumberWhenNull;
    function isValidSearchResult(searchResult) {
        return searchResult && searchResult.length > 0;
    }
    function getSearchResultStatus(searchResult) {
        if (searchResult && searchResult.length > 0 && searchResult[0].id > 0 && searchResult[0].billingaddressid && searchResult[0].transactionnatureid) {
            return {
                success: true,
                message: ""
            };
        }
        if (searchResult[0] && !searchResult[0].billingaddressid) {
            return {
                success: false,
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOCUMENT_GENERATION_ERROR_BILLING_ADDRESS_MISSING)
            };
        }
        if (searchResult[0] && !searchResult[0].transactionnatureid) {
            return {
                success: false,
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOCUMENT_GENERATION_ERROR_TRANSACTION_NATURE_MISSING)
            };
        }
        return {
            success: false,
            message: buildEDocumentGenerationUnexpectedErrorMessage()
        };
    }
    function getAdditionalTaxDetails(transactionId) {
        var additionalTaxDetailsResult = (0, sleAPILib_1.getSLEApiAdditionalTaxDetails)(transactionId);
        if (additionalTaxDetailsResult === null || additionalTaxDetailsResult === void 0 ? void 0 : additionalTaxDetailsResult.success) {
            return additionalTaxDetailsResult.additionalTaxDetails;
        }
        return null;
    }
    function getEstimatedTotalTaxRate(row) {
        return (0, roundingLib_1.sum)(getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.StateTaxRate), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate));
    }
    function getRowValueIfExists(row, columnName) {
        return row[columnName] ? row[columnName] : 0;
    }
    function calculateItemEstimatedTotalTaxAmount(row) {
        var estimatedTaxAmounts = {
            estimatedTotalTaxAmount: 0,
            estimatedFederalTaxAmount: 0,
            estimatedStateTaxAmount: 0,
            estimatedMunicipalTaxAmount: 0
        };
        var itemGrossAmount = getItemGrossAmount(row);
        if (row[estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem]) {
            estimatedTaxAmounts.estimatedFederalTaxAmount = (0, roundingLib_1.round)((0, roundingLib_1.multiply)(itemGrossAmount, row[estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem]));
            estimatedTaxAmounts.estimatedTotalTaxAmount = (0, roundingLib_1.sum)(estimatedTaxAmounts.estimatedTotalTaxAmount, estimatedTaxAmounts.estimatedFederalTaxAmount);
        }
        if (row[estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem]) {
            estimatedTaxAmounts.estimatedTotalTaxAmount = (0, roundingLib_1.sum)(estimatedTaxAmounts.estimatedTotalTaxAmount, (0, roundingLib_1.round)((0, roundingLib_1.multiply)(itemGrossAmount, row[estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem])));
        }
        if (row[estimatedTax_1.EstimatedTaxFields.StateTaxRate]) {
            estimatedTaxAmounts.estimatedStateTaxAmount = (0, roundingLib_1.round)((0, roundingLib_1.multiply)(itemGrossAmount, row[estimatedTax_1.EstimatedTaxFields.StateTaxRate]));
            estimatedTaxAmounts.estimatedTotalTaxAmount = (0, roundingLib_1.sum)(estimatedTaxAmounts.estimatedTotalTaxAmount, estimatedTaxAmounts.estimatedStateTaxAmount);
        }
        if (row[estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate]) {
            estimatedTaxAmounts.estimatedMunicipalTaxAmount = (0, roundingLib_1.round)((0, roundingLib_1.multiply)(itemGrossAmount, row[estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate]));
            estimatedTaxAmounts.estimatedTotalTaxAmount = (0, roundingLib_1.sum)(estimatedTaxAmounts.estimatedTotalTaxAmount, estimatedTaxAmounts.estimatedMunicipalTaxAmount);
        }
        return estimatedTaxAmounts;
    }
    function setEntityData(transactionCustomDataSourceFields, entityData, isPurchase) {
        if (isPurchase) {
            transactionCustomDataSourceFields.vendor = entityData;
        }
        else {
            transactionCustomDataSourceFields.customer = entityData;
        }
    }
    function getItemDescription(row, transactionItemFields, transactionCustomDataSourceFields) {
        var _a;
        var itemPosition = transactionItemFields.line - 1;
        var description = "";
        if (!transactionCustomDataSourceFields.items[itemPosition]) {
            if (!(0, discountsLib_1.isDiscountItem)(row)) {
                description = ((_a = transactionItemFields.description) !== null && _a !== void 0 ? _a : "") + " ";
            }
        }
        return description;
    }
    exports.getItemDescription = getItemDescription;
    function getEmptyCustomDataSourceInvoiceResult() {
        return {
            transaction: null,
            items: [],
            customer: null,
            vendor: null,
            subsidiary: null,
            // @ts-ignore Needed to initiate the object to add properties on the fly
            taxSummary: {},
            goods: null,
            carrierInformation: null,
            shipmentInformation: null,
            templateUtils: null,
            services: null
        };
    }
    exports.getEmptyCustomDataSourceInvoiceResult = getEmptyCustomDataSourceInvoiceResult;
    function setItemsInventoryDetailData(dataSource) {
        var lines = dataSource.items.map(function (item) { return item.originalLine; }).toString();
        var inventoryDataMapping = (0, inventoryDetailEntity_1.getInventoryDetailLineMap)(dataSource.transaction.invoiceId, lines);
        dataSource.items.forEach(function (item) {
            if (inventoryDataMapping[item.originalLine]) {
                item.trails = inventoryDataMapping[item.originalLine].trails;
                item.fciControlNumber = inventoryDataMapping[item.originalLine].fciControlNumber;
            }
        });
    }
    var isInvoice = function (transactionType) {
        return transactionType === transaction_1.InvoiceRecordType;
    };
    var getCityCode = function (row, transactionType) {
        return isInvoice(transactionType) ? row["locationcitycode"] || row["subsidiarycitycode"] : row["subsidiarycitycode"];
    };
    var getCityName = function (row, transactionType) {
        return isInvoice(transactionType) ? row["locationcityname"] || row["subsidiarycityname"] : row["subsidiarycityname"];
    };
    var getState = function (row, transactionType) {
        return isInvoice(transactionType) ? row["locationstate"] || row["subsidiarystate"] : row["subsidiarystate"];
    };
    var getSiafiCityCode = function (row, transactionType) {
        return isInvoice(transactionType) ? row["locationsiaficitycode"] || row["subsidiarysiaficitycode"] : row["subsidiarysiaficitycode"];
    };
    var buildEDocumentGenerationExceptionMessage = function (error) {
        return (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOCUMENT_GENERATION_EXCEPTION_ERROR, [parseEDocumentGenerationError(error)]);
    };
    var buildEDocumentGenerationUnexpectedErrorMessage = function () {
        if (runtime.executionContext === runtime.ContextType.MAP_REDUCE) {
            return (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOCUMENT_GENERATION_UNEXPECTED_ERROR, ["Generate E-Document Content MR", "customscript_mr_einv_generate_content"]);
        }
        return (0, translator_1.translate)(translationKeys_1.TranslationKeys.EDOCUMENT_GENERATION_UNEXPECTED_ERROR, ["E-Document Generation Service SU", "customscript_ei_generation_service_su"]);
    };
    var parseEDocumentGenerationError = function (error) {
        return error.message || JSON.stringify(error);
    };
});
