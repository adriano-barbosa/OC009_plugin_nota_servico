/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 */
define([
    "require", 
    "exports", 
    "N/suiteAppInfo", 
    "N/log", 
    "N/url", 
    "../src/types/taxMapping", 
    "../src/entity/parameterTypeAliasMappingEntity", 
    "../entity/ituran_transactionEntity", 
    "../src/lib/discountsLib", 
    "../src/lib/roundingLib", 
    "../src/lib/sleAPILib", 
    "../src/types/inboundDelivery", 
    "../src/lib/csrfCustomDataSourceLib", 
    "../src/types/importBill", 
    "../src/types/vendorCredit", 
    "../src/lib/customDataSourceDataLib", 
    "../src/types/estimatedTax", 
    "../src/entity/inventoryDetailEntity", 
    "./bignumber", // Incluído em 16/10/25
    "N/file"
], function (
    require,
    exports,
    suiteAppInfo,
    log,
    url,
    taxMapping_1,
    parameterTypeAliasMappingEntity_1,
    transactionEntity_1,
    discountsLib_1,
    roundingLib_1,
    sleAPILib_1,
    inboundDelivery_1,
    csrfCustomDataSourceLib_1,
    importBill_1,
    vendorCredit_1,
    customDataSourceDataLib,
    estimatedTax_1,
    inventoryDetailEntity_1,
    bigNumberJs,
    file
) {
    Object.defineProperty(exports, "__esModule", { value: true });
    function getCustomDataSourceInvoiceData(transactionId, transactionType) {
        try {
            var transactionCustomDataSourceFields = customDataSourceDataLib.getEmptyCustomDataSourceInvoiceResult();

            var isPurchase_1 = isPurchaseTransaction(transactionType);

            var searchResult = transactionEntity_1.getTransactionCustomDataSourceFields(transactionId, transactionType);
            log.audit('getCustomDataSourceInvoiceData 1', searchResult);

            if (!isValidSearchResult(searchResult)) {
                log.error('getCustomDataSourceInvoiceData Error', 'No rows returned by the Custom Data Source Query');
                return transactionCustomDataSourceFields;
            }

            var discountsMap_1 = (0, discountsLib_1.getDiscountsMap)(searchResult);
            searchResult = (0, discountsLib_1.removeDiscountItems)(searchResult);

            var description_1 = "";
            var deductionsTotal_1 = 0;
            var transactionTotal_1 = 0;
            var goodsTotalAmount_1 = 0;
            var servicesTotalAmount_1 = 0;
            var transactionEstimatedTotalTaxAmount_1 = 0;
            var transactionData_1 = null;
            var subsidiaryData_1 = null;
            var entityData_1 = null;
            var carrierInformationData_1 = null;
            var shipmentInformationData_1 = null;
            var additionalTaxDetails_1 = getAdditionalTaxDetails(transactionId);
            var parameterTypeAliasMapping_1 = (0, parameterTypeAliasMappingEntity_1.getParameterTypeAliasMappingByTransactionId)(transactionId, additionalTaxDetails_1);
            (0, customDataSourceDataLib.rewriteItemLineSequenceNumbers)(searchResult);

            searchResult.forEach(function (row) {
                var _a;
                if (!transactionData_1) {
                    transactionData_1 = customDataSourceDataLib.getTransactionData(row, transactionType);
                    subsidiaryData_1 = customDataSourceDataLib.getSubsidiaryData(row);
                    entityData_1 = isPurchase_1 ? customDataSourceDataLib.getVendorData(row) : customDataSourceDataLib.getCustomerData(row);
                    carrierInformationData_1 = customDataSourceDataLib.getCarrierInformationData(row);
                    shipmentInformationData_1 = customDataSourceDataLib.getShipmentInformationData(row);
                    transactionTotal_1 = (0, roundingLib_1.sum)(transactionTotal_1, transactionData_1.shippingRate, transactionData_1.handlingRate);
                }
                var transactionItemFields = customDataSourceDataLib.getTransactionItemFields(row, additionalTaxDetails_1, discountsMap_1);
                var _b = customDataSourceDataLib.getItemTotalAndEstimatedTaxes(row, transactionItemFields, transactionCustomDataSourceFields), itemTotalAmount = _b.itemTotalAmount, itemEstimatedTotalTaxAmount = _b.itemEstimatedTotalTaxAmount;
                transactionTotal_1 = (0, roundingLib_1.sum)(transactionTotal_1, itemTotalAmount);
                goodsTotalAmount_1 = (0, roundingLib_1.sum)(goodsTotalAmount_1, itemTotalAmount);
                servicesTotalAmount_1 = (0, roundingLib_1.sum)(servicesTotalAmount_1, itemTotalAmount);
                transactionEstimatedTotalTaxAmount_1 = (0, roundingLib_1.sum)(transactionEstimatedTotalTaxAmount_1, itemEstimatedTotalTaxAmount);
                description_1 += customDataSourceDataLib.getItemDescription(row, transactionItemFields, transactionCustomDataSourceFields);
                var itemPosition = transactionItemFields.line - 1;
                if (!transactionCustomDataSourceFields.items[itemPosition]) {
                    if (transactionItemFields.discountAmount) {
                        deductionsTotal_1 = (0, roundingLib_1.sum)(deductionsTotal_1, transactionItemFields.discountAmount);
                    }
                    transactionTotal_1 = (0, roundingLib_1.minus)(transactionTotal_1, transactionItemFields.discountAmount);
                    transactionCustomDataSourceFields.items[itemPosition] = transactionItemFields;
                }
                var alias = row[taxMapping_1.TaxAliasFields.TaxAlias];
                var taxDetailsData = customDataSourceDataLib.getTaxDetailsData(row, parameterTypeAliasMapping_1, transactionItemFields.line);
                transactionTotal_1 = addTaxAmountToTransactionTotal(transactionItemFields, transactionTotal_1, taxDetailsData);
                servicesTotalAmount_1 = addTaxAmountToServicesTotal(transactionItemFields, servicesTotalAmount_1, taxDetailsData);
                if (alias) {
                    transactionCustomDataSourceFields.items[itemPosition].tax[alias] = taxDetailsData;
                    transactionCustomDataSourceFields.taxSummary = customDataSourceDataLib.getTaxSummaryData(row, alias, transactionCustomDataSourceFields);
                }
                transactionCustomDataSourceFields.items[itemPosition].services = customDataSourceDataLib.getItemServiceData(row, transactionItemFields.discountAmount);
                var transactionDestination = (0, customDataSourceDataLib.getTransactionDestination)((_a = transactionItemFields.cfop) === null || _a === void 0 ? void 0 : _a.substring(0, 1));
                transactionCustomDataSourceFields.goods = getGoodsData(transactionDestination);
                transactionCustomDataSourceFields.services = getServiceData(row, description_1, (0, customDataSourceDataLib.isBillableExpense)(transactionItemFields));
            });
            transactionCustomDataSourceFields.carrierInformation = carrierInformationData_1;
            transactionCustomDataSourceFields.shipmentInformation = shipmentInformationData_1;
            transactionCustomDataSourceFields.transaction = transactionData_1;
            transactionCustomDataSourceFields.subsidiary = subsidiaryData_1;
            transactionCustomDataSourceFields.transaction.deductionsTotal = deductionsTotal_1;
            transactionCustomDataSourceFields.transaction.transactionTotal = transactionTotal_1;
            transactionCustomDataSourceFields.transaction.goodsTotalAmount = goodsTotalAmount_1;
            transactionCustomDataSourceFields.transaction.servicesTotalAmount = servicesTotalAmount_1;
            transactionCustomDataSourceFields.transaction.estimatedTotalTaxAmount = transactionEstimatedTotalTaxAmount_1;
            transactionCustomDataSourceFields.transaction.estimatedTotalTaxRate = getEstimatedTotalTaxRate(searchResult[0]);
            transactionCustomDataSourceFields.templateUtils = (0, customDataSourceDataLib.getTemplateUtils)();
            setEntityData(transactionCustomDataSourceFields, entityData_1, isPurchase_1);
            transactionCustomDataSourceFields = (0, customDataSourceDataLib.createMissingTaxDetails)(transactionCustomDataSourceFields, parameterTypeAliasMapping_1);
            var csrfParametersAliases = (0, csrfCustomDataSourceLib_1.splitCsrfAdditionalTaxDetails)(transactionCustomDataSourceFields.items, additionalTaxDetails_1);
            
            // _createFile('items', transactionCustomDataSourceFields.items);
            // _createFile('taxSummary', transactionCustomDataSourceFields.taxSummary);
            // _createFile('csrfParametersAliases', csrfParametersAliases);

            // (0, csrfCustomDataSourceLib_1.summarizeCsrfTaxes)(transactionCustomDataSourceFields.items, transactionCustomDataSourceFields.taxSummary, csrfParametersAliases);
            
            /**A FUNÇÃO ACIMA ERA O QUE ESTAVA CAUSANDO O ERRO Cannot read property 'length' of undefined 
             * POR ISSO O MÓDULO TEVE QUE SER IMPORTADO LOCALMENTE PARA OS AJUSTES.
             * O ALIAS 'TYPEOFDATE' NÃO CONTINHA O OBJETO PARA VALIDAÇÃO NA FUNÇÃO ABAIXO.
            */
            summarizeCsrfTaxes(transactionCustomDataSourceFields.items, transactionCustomDataSourceFields.taxSummary, csrfParametersAliases);
            
            setItemsInventoryDetailData(transactionCustomDataSourceFields);
            return transactionCustomDataSourceFields;
        } catch (e) {
            log.error('getCustomDataSourceInvoiceData', e);
        }
    }

    function _createFile(name, data) {
        var fileObj =  file.create({
            name: name,
            fileType: file.Type.PLAINTEXT,
            contents: JSON.stringify(data),
            description: name,
            encoding: file.Encoding.UTF8,
            folder: 258810, // [DEV] OC009.3]
            isOnline: true
        });

        var file_obj_id = fileObj.save();
        log.audit('_createFile', {file_obj_id});
    }

    function summarizeCsrfTaxes(items, taxSummary, parametersAliases) {
        var taxAlias = [];
        if (items && parametersAliases && parametersAliases.length > 0) {
            items.forEach(function (item) {
                parametersAliases.forEach(function (alias) {
                    if (item.tax[alias]) {
                        if (taxSummary.hasOwnProperty(alias)) {
                            /**NÃO INCLUIR NO SOMÁTORIO (item.tax[alias].taxBasis) BASE DE IMPOSTOS MAIOR QUE ZERO PARA OS IMPOSTOS RETIDOS
                             * cofinsRetido, csllRetido, pisRetido
                             * TODO: incluir inss e ir (precisa verificar no log abaixo como vem o nome corretamente desses impostos)
                             */
                            var findAlias = taxAlias.find(element => element.alias == alias);
                            if (findAlias == undefined) {
                                log.audit(alias, {totalAmount: taxSummary[alias].totalAmount, taxAmount: item.tax[alias].taxAmount}, findAlias);
                                if (
                                    (alias == 'cofinsRetido' && item.tax[alias].taxAmount == 0) ||
                                    (alias == 'csllRetido' && item.tax[alias].taxAmount == 0) || 
                                    alias == 'pisRetido'
                                ) {
                                    taxSummary[alias].totalAmount = sum(taxSummary[alias].totalAmount, 0);
                                    taxSummary[alias].taxBasis = sum(taxSummary[alias].taxBasis, item.tax[alias].taxBasis);
                                } else {
                                    taxSummary[alias].totalAmount = sum(taxSummary[alias].totalAmount, item.tax[alias].taxAmount);
                                    taxSummary[alias].taxBasis = sum(taxSummary[alias].taxBasis, item.tax[alias].taxBasis);
                                }
                                
                                taxAlias.push({
                                    alias: alias,
                                    totalAmount: taxSummary[alias].totalAmount,
                                    taxAmount: item.tax[alias].taxAmount
                                });                                
                            }
                        } else {
                            taxSummary[alias] = {
                                totalAmount: item.tax[alias].taxAmount,
                                taxRate: item.tax[alias].taxRate,
                                isWithHolding: item.tax[alias].isWithHolding,
                                taxBasis: item.tax[alias].taxBasis
                            };
                        }
                    }
                });
            });
        }
        log.audit('summarizeCsrfTaxes', taxAlias);
    }

    function sum() {
        var numbers = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            numbers[_i] = arguments[_i];
        }
        return numbers.reduce(function (previous, current) { return new bigNumberJs.sum(previous, current).toNumber(); }, 0);
    }

    function isPurchaseTransaction(transactionType) {
        return (transactionType == inboundDelivery_1.InboundDeliveryCustomTransactionType ||
            transactionType == inboundDelivery_1.InboundDeliveryCreditCustomTransactionType ||
            transactionType === importBill_1.ImportBillTransactionType ||
            transactionType === vendorCredit_1.VendorCreditRecordType);
    }

    function isValidSearchResult(searchResult) {
        return searchResult && searchResult.length > 0;
    }

    function getAdditionalTaxDetails(transactionId) {
        var additionalTaxDetailsResult = (0, sleAPILib_1.getSLEApiAdditionalTaxDetails)(transactionId);
        if (additionalTaxDetailsResult === null || additionalTaxDetailsResult === void 0 ? void 0 : additionalTaxDetailsResult.success) {
            return additionalTaxDetailsResult.additionalTaxDetails;
        }
        return null;
    }

    function addTaxAmountToTransactionTotal(transactionItemFields, transactionTotal, taxDetailsData) {
        if ((0, customDataSourceDataLib.isBillableExpense)(transactionItemFields) && taxDetailsData.isTaxInNetAmount) {
            return (0, roundingLib_1.sum)(transactionTotal, taxDetailsData.taxAmount);
        }
        if (!taxDetailsData.isTaxInNetAmount && !taxDetailsData.isWithHolding && taxDetailsData.taxAmount) {
            return (0, roundingLib_1.sum)(transactionTotal, taxDetailsData.taxAmount);
        }
        return transactionTotal;
    }

    function addTaxAmountToServicesTotal(transactionItemFields, serviceTotal, taxDetailsData) {
        if ((0, customDataSourceDataLib.isBillableExpense)(transactionItemFields) && taxDetailsData.isTaxInNetAmount) {
            return (0, roundingLib_1.sum)(serviceTotal, taxDetailsData.taxAmount);
        }
        return serviceTotal;
    }
    function getGoodsData(transactionDestination) {
        return {
            documentModel: "55",
            transactionDestination: transactionDestination
        };
    }

    function getServiceData(row, description, isBillableExpense) {
        if (!isBillableExpense) {
            return {
                description: description.trim(),
                itemCodeDescription: row["itemcodedescription"]
            };
        }
        return null;
    }
    
    function getEstimatedTotalTaxRate(row) {
        return (0, roundingLib_1.sum)(getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.FederalTaxRateDomesticItem), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.FederalTaxRateImportedItem), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.StateTaxRate), getRowValueIfExists(row, estimatedTax_1.EstimatedTaxFields.MunicipalTaxRate));
    }

    function getRowValueIfExists(row, columnName) {
        return row[columnName] ? row[columnName] : 0;
    }

    function setEntityData(transactionCustomDataSourceFields, entityData, isPurchase) {
        if (isPurchase) {
            transactionCustomDataSourceFields.vendor = entityData;
        }
        else {
            transactionCustomDataSourceFields.customer = entityData;
        }
    }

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

    exports.getCustomDataSourceInvoiceData = getCustomDataSourceInvoiceData;
});
