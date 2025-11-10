/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "./accessKeyLib", "./transactionLib", "../enum/ecsEnum", "./roundingLib", "../types/inboundDelivery", "./stringFormatterLib", "../types/country", "../types/eDocumentCategory", "../types/goodsReturn", "../types/invoice", "../types/transactionNature", "../types/transaction", "../types/importBill", "../types/internationalTransportationMethod", "../types/lineOfBusiness", "../types/modeOfImport", "../types/vendorCredit", "../types/transactionNaturePurpose", "../entity/transactionNatureEntity"], function (require, exports, tslib_1, accessKeyLib_1, transactionLib_1, ecsEnum_1, roundingLib_1, inboundDelivery_1, stringFormatterLib_1, country_1, eDocumentCategory_1, goodsReturn_1, invoice_1, transactionNature_1, transaction_1, importBill_1, internationalTransportationMethod_1, lineOfBusiness_1, modeOfImport_1, vendorCredit_1, transactionNaturePurpose_1, transactionNatureEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getModeImportByExternalId = exports.getTransportationMethodByExternalId = exports.STTaxAlias = exports.getECSTransactionTypeFromRecordType = exports.getInvoiceTypeFromEDocumentCategory = exports.getTaxSummary = exports.getItemTax = exports.getItems = exports.getTaxAmountType = exports.getReferencedDocuments = exports.getEDocumentModelFromCustomDataSource = void 0;
    function getEDocumentModelFromCustomDataSource(customDataSourceInvoiceResult) {
        var transaction = customDataSourceInvoiceResult.transaction, customer = customDataSourceInvoiceResult.customer, vendor = customDataSourceInvoiceResult.vendor, items = customDataSourceInvoiceResult.items, subsidiary = customDataSourceInvoiceResult.subsidiary, goods = customDataSourceInvoiceResult.goods, carrierInformation = customDataSourceInvoiceResult.carrierInformation, shipmentInformation = customDataSourceInvoiceResult.shipmentInformation, taxSummary = customDataSourceInvoiceResult.taxSummary;
        var referencedElectronicInvoiceData = (0, accessKeyLib_1.parseAccessKeys)(transaction.referencedElectronicInvoice);
        var isIncoming = (0, transactionLib_1.isIncomingTransaction)(transaction.recordType);
        var recipientData = isIncoming ? vendor : customer;
        var recipientName = isIncoming ? vendor.vendorName : customer.customerName;
        var deliveryData = getDelivery(recipientData, subsidiary, transaction.recordType);
        return {
            transaction: getTransaction(transaction),
            items: getItems(transaction, subsidiary, items),
            recipient: getRecipient(recipientName, recipientData, transaction),
            delivery: deliveryData,
            subsidiary: getSubsidiary(subsidiary),
            taxSummary: getTaxSummary(taxSummary, subsidiary.lineOfBusiness, transaction.recordType),
            services: getServices(transaction, subsidiary.address),
            goods: getGoods(transaction, goods, referencedElectronicInvoiceData),
            carrierInformation: getCarrierInformation(carrierInformation),
            shipmentInformation: getShipmentInformation(shipmentInformation),
            invoice: getInvoice(transaction),
            installments: transaction.installments,
            gnreForms: getGnreForms({
                transaction: transaction,
                entityName: recipientName,
                entity: recipientData,
                taxSummary: taxSummary,
                favoredState: deliveryData.address.state,
                subsidiary: subsidiary
            }),
            config: {
                originApplication: "brl"
            },
            payments: getPayments(transaction.recordType)
        };
    }
    exports.getEDocumentModelFromCustomDataSource = getEDocumentModelFromCustomDataSource;
    function getPayments(recordType) {
        var payments = null;
        if (recordType === vendorCredit_1.VendorCreditRecordType) {
            payments = [
                {
                    typeIndicator: 0,
                    type: ecsEnum_1.PaymentTypeEnum.NoPayment,
                    typeDescription: "",
                    amount: 0
                }
            ];
        }
        return payments;
    }
    function getTransaction(transaction) {
        return {
            bulkNumber: transaction.bulkNumber,
            rpsNumber: transaction.rpsNumber,
            rpsSeries: transaction.rpsSeries,
            certifiedDocumentNumber: transaction.certifiedDocumentNumber,
            certifiedDocumentSeries: transaction.certifiedDocumentSeries,
            certifiedDocumentDate: transaction.certificationDate,
            creationDate: transaction.createdDate,
            rpsDate: transaction.rpsDate,
            transactionNatureDescription: transaction.transactionNatureDescription,
            transactionTotal: transaction.transactionTotal,
            discountTotal: transaction.deductionsTotal,
            //TODO: To be implemented
            // otherWithholdingsTotal: 0,
            unconditionalDiscountTotal: transaction.deductionsTotal,
            //TODO: To be implemented
            // conditionalDiscountTotal: 0,
            //TODO netTotal: transaction.goodsTotalAmount,
            additionalInformation: transaction.additionalInformation,
            documentType: transaction.documentType,
            purpose: transaction.purpose,
            cancellationReason: transaction.motiveCancellation || "",
            //TODO: To be implemented
            // cancellationReasonCode: 0,
            shippingTotal: transaction.shippingRate,
            insuranceTotal: transaction.insuranceTotal,
            otherIncidentalExpensesTotal: transaction.recordType === importBill_1.ImportBillTransactionType ? transaction.otherIncidentalExpensesAmount : transaction.handlingRate,
            invoiceType: getInvoiceTypeFromEDocumentCategory(transaction.eDocumentCategoryExternalId),
            //TODO: To be implemented
            // approximateTaxesDescription: '',
            approximateTaxesTotal: transaction.estimatedTotalTaxAmount,
            approximateFederalTaxesTotal: transaction.estimatedFederalTaxAmount,
            approximateStateTaxesTotal: transaction.estimatedStateTaxAmount,
            approximateMunicipalTaxesTotal: transaction.estimatedMunicipalTaxAmount,
            approximateTaxesRate: transaction.estimatedTotalTaxRate,
            approximateFederalTaxesRate: transaction.estimatedFederalTaxRate,
            approximateStateTaxesRate: transaction.estimatedStateTaxRate,
            approximateMunicipalTaxesRate: transaction.estimatedMunicipalTaxRate,
            approximateSimplesNacionalTaxesRate: transaction.estimatedSimplesNacionalTaxRate,
            certificationProtocol: transaction.certificationProtocol
            //TODO: To be implemented
            // isIcmsComplementaryInvoice: false,
            // isIcmsStIpiComplementaryInvoice: false,
        };
    }
    function getAddress(billingAddress, isForeignRecipient) {
        if (isForeignRecipient === void 0) { isForeignRecipient = false; }
        return {
            zipCode: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.zipCode,
            number: isForeignRecipient && !(billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.number) ? "s/n" : billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.number,
            //TODO: To be implemented
            // streetType: '',
            street: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.street,
            state: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.state,
            stateCode: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.cityCode.toString().substring(0, 2),
            city: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.city,
            cityCode: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.cityCode,
            district: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.district,
            complement: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.complement,
            country: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.country,
            countryCode: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.countryCode,
            siafiCityCode: billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.siafiCityCode
        };
    }
    function getRecipient(name, recipientData, transaction) {
        var isForeignRecipient = isForeignRecipientAddress(recipientData.billingAddress);
        return {
            name: name,
            federalTaxRegistration: recipientData.federalTaxRegistration,
            stateTaxRegistration: recipientData.stateTaxRegistration,
            municipalTaxRegistration: recipientData.municipalTaxRegistration,
            //TODO: To be implemented
            // foreignRegistry: '',
            suframaSubscription: recipientData.suframaRegistration,
            billingAddress: getAddress(recipientData.billingAddress, isForeignRecipient),
            isFinalConsumer: isTransactionNaturePurposeSalesToEndConsumer(transaction.transactionNatureId),
            isForeignRecipient: isForeignRecipient,
            email: recipientData.email,
            phone: recipientData.phone,
            foreignRegistry: recipientData.internationalTaxRegistration || ""
            //TODO: Should we provide this?
            // Already filled by BTA
            // federalTaxRegistrationType: '',
        };
    }
    function isTransactionNaturePurposeSalesToEndConsumer(transactionNatureId) {
        if (!transactionNatureId)
            return false;
        var transactionNaturePurpose = (0, transactionNatureEntity_1.getTransactionNaturePurpose)(transactionNatureId);
        return transactionNaturePurpose.indexOf(transactionNaturePurpose_1.TransactionNaturePurposeValues.SaleToEndConsumer) > -1;
    }
    function getRecipientFromSubsidiary(subsidiaryData) {
        var _a;
        var isForeignRecipient = isForeignRecipientAddress(subsidiaryData.shippingAddress);
        return {
            name: subsidiaryData.name,
            federalTaxRegistration: subsidiaryData.federalTaxRegistration,
            stateTaxRegistration: subsidiaryData.stateTaxRegistration,
            municipalTaxRegistration: subsidiaryData.municipalTaxRegistration,
            suframaSubscription: "",
            billingAddress: getAddress(subsidiaryData.shippingAddress),
            isForeignRecipient: isForeignRecipient,
            email: subsidiaryData === null || subsidiaryData === void 0 ? void 0 : subsidiaryData.email,
            phone: (_a = subsidiaryData.shippingAddress) === null || _a === void 0 ? void 0 : _a.phone,
            foreignRegistry: ""
        };
    }
    function isForeignRecipientAddress(billingAddress) {
        return (billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.state) === "EX" || (billingAddress === null || billingAddress === void 0 ? void 0 : billingAddress.countryCode) !== country_1.BRAZIL_COUNTRY_CODE;
    }
    function getDelivery(recipientData, subsidiary, transactionType) {
        var isIncoming = isOnListOfSpecificIncomingTransactions(transactionType);
        return {
            federalTaxRegistration: isIncoming ? subsidiary.federalTaxRegistration : recipientData.federalTaxRegistration,
            address: isIncoming ? getAddress(subsidiary.shippingAddress) : getAddress(recipientData.shippingAddress)
        };
    }
    function getSubsidiary(subsidiary) {
        var _a;
        return {
            federalTaxRegistration: subsidiary.federalTaxRegistration,
            stateTaxRegistration: subsidiary.stateTaxRegistration,
            municipalTaxRegistration: subsidiary.municipalTaxRegistration,
            isCulturalSponsor: subsidiary.culturalSponsor,
            hasSimpleNationalOption: subsidiary.simplesNacionalOption,
            taxRegimeCode: Number(subsidiary.crtCode),
            specialTaxRegimeCode: castToNumberOrNull(subsidiary.specialTaxRegime),
            simplesNacionalTaxRegimeCode: castToNumberOrNull(subsidiary.taxAssessmentOnSimplesNacional),
            cnaeCode: subsidiary.cnaeCode,
            name: subsidiary.name,
            phoneFax: (_a = subsidiary.address) === null || _a === void 0 ? void 0 : _a.phone,
            //TODO: To be implemented
            // stateTaxRegistrationForTributarySubstitution: '',
            address: getAddress(subsidiary.address)
        };
    }
    function getServices(transaction, address) {
        return {
            servicesTotal: transaction.servicesTotalAmount,
            verificationCode: transaction.accessKey,
            address: getAddress(address),
            occurrenceDate: transaction.transactionDate
        };
    }
    function getGoods(transaction, goods, referencedEInvoices) {
        var hasIntermediary = transaction.intermediaryInternalId > 0;
        return {
            accessKey: transaction.accessKey,
            documentModel: goods.documentModel,
            transactionDestination: goods.transactionDestination,
            departureArrivalDate: "",
            // recipientStateRegistrationIndicator: '',
            // EMISSION TYPE IS HARDCODED IN OUR TEMPLATE
            emissionType: "1",
            //TODO: To be implemented
            // contingencyDate: "",
            contingencyMotive: transaction.motiveCancellation || "",
            correctionLetterSequenceNumber: transaction.sequenceNumber ? Number(transaction.sequenceNumber) : 0,
            correctionLetterDescription: transaction.correctionText || "",
            voidNumberReason: goods.voidNumberReason,
            goodsTotal: transaction.goodsTotalAmount,
            nfeTotal: transaction.transactionTotal,
            intermediaryIndicator: hasIntermediary ? ecsEnum_1.IntermediaryIndicatorEnum.WebsiteOrThirdPartyOperation : ecsEnum_1.IntermediaryIndicatorEnum.NoIntermediaryOperation,
            intermediaryFederalTaxRegistration: hasIntermediary ? transaction.intermediaryFederalTaxRegistration : "",
            intermediaryId: hasIntermediary ? transaction.intermediaryMarketplaceId : "",
            referencedDocuments: getReferencedDocuments(referencedEInvoices)
        };
    }
    function getReferencedDocuments(referencedEInvoices) {
        return referencedEInvoices.map(function (refEInvoice) {
            return {
                documentNumber: refEInvoice.documentNumber,
                documentModel: refEInvoice.model,
                stateCode: refEInvoice.issuerState,
                documentDate: refEInvoice.yearMonth,
                federalTaxRegistration: refEInvoice.federalTaxRegistration,
                documentSeries: refEInvoice.series,
                accessKey: refEInvoice.originalAccessKey,
                type: ecsEnum_1.ReferencedDocumentTypeEnum.NFeOrNFCe
            };
        });
    }
    exports.getReferencedDocuments = getReferencedDocuments;
    function getCarrierInformation(carrierInformation) {
        return {
            name: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.name,
            shippingServiceType: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.shippingServiceType,
            anttCode: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.anttCode,
            licensePlate: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.licensePlate,
            licensePlateState: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.licensePlateState,
            federalTaxRegistration: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.federalTaxRegistration,
            // We don't have a separate NetSuite address for carrier information
            //TODO: Should we provide this?
            address: {
                street: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.address,
                state: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.state,
                city: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.city,
                siafiCityCode: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.siafiCityCode
            },
            stateTaxRegistration: carrierInformation === null || carrierInformation === void 0 ? void 0 : carrierInformation.stateTaxRegistration
        };
    }
    function getShipmentInformation(shipmentInformation) {
        return {
            quantity: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.quantity) || "",
            species: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.species) || "",
            brand: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.brand) || "",
            numbering: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.numbering) || "",
            grossWeight: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.grossWeight) || "",
            netWeight: (shipmentInformation === null || shipmentInformation === void 0 ? void 0 : shipmentInformation.netWeight) || ""
        };
    }
    function getInvoice(transaction) {
        return {
            number: Number(transaction.certifiedDocumentNumber),
            originalAmount: transaction.transactionTotal + transaction.deductionsTotal,
            discountAmount: transaction.deductionsTotal,
            netAmount: transaction.transactionTotal
        };
    }
    function getGnreForms(gnreContext) {
        var _a, _b, _c;
        var transaction = gnreContext.transaction, favoredState = gnreContext.favoredState, taxSummary = gnreContext.taxSummary, entityName = gnreContext.entityName, entity = gnreContext.entity, subsidiary = gnreContext.subsidiary;
        var gnreForms = [];
        if (transaction.isGnre) {
            var icmsTaxSummary = getTaxSummary(taxSummary).icms;
            gnreForms = [
                {
                    favoredState: favoredState,
                    items: getGnreItems({
                        entity: entity,
                        entityName: entityName,
                        taxSummary: taxSummary,
                        subsidiary: subsidiary,
                        transactionType: transaction.recordType,
                        transaction: transaction
                    }),
                    totalAmount: (0, roundingLib_1.sum)(((_a = icmsTaxSummary === null || icmsTaxSummary === void 0 ? void 0 : icmsTaxSummary.st) === null || _a === void 0 ? void 0 : _a.totalAmount) || 0, ((_b = icmsTaxSummary === null || icmsTaxSummary === void 0 ? void 0 : icmsTaxSummary.fcpst) === null || _b === void 0 ? void 0 : _b.totalAmount) || 0, ((_c = icmsTaxSummary === null || icmsTaxSummary === void 0 ? void 0 : icmsTaxSummary.difal) === null || _c === void 0 ? void 0 : _c.totalAmount) || 0)
                }
            ];
        }
        return gnreForms;
    }
    function getGnreItems(gnreItemsContext) {
        var transactionType = gnreItemsContext.transactionType, taxSummary = gnreItemsContext.taxSummary, entityName = gnreItemsContext.entityName, entity = gnreItemsContext.entity, subsidiary = gnreItemsContext.subsidiary, transaction = gnreItemsContext.transaction;
        var gnreItems = [];
        var isIncoming = isOnListOfSpecificIncomingTransactions(transactionType);
        for (var _i = 0, _a = Object.keys(taxSummary); _i < _a.length; _i++) {
            var taxKey = _a[_i];
            gnreItems.push({
                revenueCode: taxSummary[taxKey].gnreRevenueCode,
                revenueDetail: taxSummary[taxKey].gnreRevenueDetail,
                itemCode: taxSummary[taxKey].gnreItemCode,
                taxAmount: taxSummary[taxKey].totalAmount,
                recipient: isIncoming ? getRecipientFromSubsidiary(subsidiary) : getRecipient(entityName, entity, transaction),
                taxAmountType: getTaxAmountType(taxKey)
            });
        }
        return gnreItems;
    }
    function isOnListOfSpecificIncomingTransactions(transactionType) {
        var incomingTransactionList = [
            importBill_1.ImportBillTransactionType,
            inboundDelivery_1.InboundDeliveryCustomTransactionType,
            inboundDelivery_1.InboundDeliveryCreditCustomTransactionType,
            goodsReturn_1.GoodsReturnCustomTransactionType
        ];
        return incomingTransactionList.indexOf(transactionType) > -1;
    }
    function getTaxAmountType(taxKey) {
        switch (taxKey) {
            case exports.STTaxAlias.ICMSDIFAL:
            case exports.STTaxAlias.ICMSST:
                return ecsEnum_1.GnreItemTaxAmountTypeEnum.ICMSMain;
            case exports.STTaxAlias.ICMSFCPST:
                return ecsEnum_1.GnreItemTaxAmountTypeEnum.FCPMain;
            default:
                return ecsEnum_1.GnreItemTaxAmountTypeEnum.ICMSMain;
        }
    }
    exports.getTaxAmountType = getTaxAmountType;
    function getIssEnforceabilityIndicator(transactionNatureCode) {
        var result = null;
        switch (Number(transactionNatureCode)) {
            case transactionNature_1.TransactionNatureExternalId.TributacaoMunicipio:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.Chargeable;
                break;
            case transactionNature_1.TransactionNatureExternalId.TributacaoForaMunicipio:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.TaxableOutsideTheCity;
                break;
            case transactionNature_1.TransactionNatureExternalId.Isencao:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.Exemption;
                break;
            case transactionNature_1.TransactionNatureExternalId.Imune:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.Immune;
                break;
            case transactionNature_1.TransactionNatureExternalId.ExigibilidadeSuspensaDecisaoJudicial:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.EnforceabilitySuspendedByCourtDecision;
                break;
            case transactionNature_1.TransactionNatureExternalId.ExigibilidadeSuspensaProcessoAdministrativoDecisaoJudicial:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.EnforceabilitySuspendedByAdminProcess;
                break;
            case transactionNature_1.TransactionNatureExternalId.NaoIncidencia:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.NoIncidence;
                break;
            case transactionNature_1.TransactionNatureExternalId.Exportacao:
                result = ecsEnum_1.IssEnforceabilityIndicatorEnum.Export;
                break;
        }
        return result;
    }
    function getItemServices(services, transactionNatureCode) {
        return {
            unconditionalDiscountAmount: services === null || services === void 0 ? void 0 : services.unconditionalDiscountAmount,
            itemCode: services === null || services === void 0 ? void 0 : services.itemCode,
            triggeringEventCityCode: services === null || services === void 0 ? void 0 : services.cityCode,
            itemCityTaxCode: undefined,
            cityCode: services === null || services === void 0 ? void 0 : services.cityCode,
            city: services === null || services === void 0 ? void 0 : services.cityName,
            state: services === null || services === void 0 ? void 0 : services.state,
            siafiCityCode: services === null || services === void 0 ? void 0 : services.siafiCityCode,
            taxBenefitCode: services === null || services === void 0 ? void 0 : services.itemCityTaxCode,
            issEnforceabilityIndicator: getIssEnforceabilityIndicator(transactionNatureCode),
            nationalItemCode: (0, stringFormatterLib_1.removeAllDots)(services === null || services === void 0 ? void 0 : services.itemCode)
        };
    }
    function getItems(transaction, subsidiary, items) {
        if (!items)
            return [];
        var returnedItems = [];
        for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
            var item = items_1[_i];
            var itemData = {
                line: item.line,
                itemType: item.itemType,
                rate: item.rate,
                rateAmount: item.rateAmount,
                grossAmount: item.grossAmount,
                quantity: item.quantity,
                subsidiary: Number(item.subsidiary),
                netAmount: item.netAmount,
                description: item.description,
                cfop: item.cfop,
                mcn: item.mcn,
                ean: item.ean,
                cest: item.cest,
                unitOfMeasure: item.unitOfMeasure,
                id: String(item.id),
                taxableEan: item.taxableEan,
                taxableQuantity: item.taxableQuantity,
                taxableUnitOfMeasure: item.taxableUnitOfMeasure,
                taxableRateAmount: item.taxableRateAmount,
                goodsOrigin: Number(item.goodsOrigin),
                shippingAmount: item.shippingRate,
                insuranceAmount: item.insuranceAmount,
                otherIncidentalExpensesAmount: transaction.recordType === importBill_1.ImportBillTransactionType ? item.otherExpensesAmount : item.handlingRate,
                discountAmount: item.discountAmount,
                ipiLegalFramingCode: item.ipiLegalFramingCode,
                itemName: item.itemCode,
                // isProducedOnRelevantScale: ,
                // manufacturerFederalTaxRegistration: ,
                approximateTaxesAmount: item.estimatedTotalTaxAmount,
                //@ts-ignore TO DO: Check error: The expected type comes from property 'tax' which is declared here on type 'Item'
                tax: getItemTax(item, transaction, subsidiary.lineOfBusiness),
                services: getItemServices(item.services, transaction.transactionNatureCode),
                trails: item.trails || []
            };
            if (transaction.recordType === importBill_1.ImportBillTransactionType) {
                itemData.goods = {
                    import: {
                        documentNumber: transaction.importDeclarationNumber,
                        registrationDate: transaction.importRegistrationDate,
                        transportationMethod: (0, exports.getTransportationMethodByExternalId)(transaction.internationalTransportationMethodExternalId),
                        mode: (0, exports.getModeImportByExternalId)(transaction.modeImportExternalId),
                        exporterCode: transaction.exporterCode,
                        afrmmAmount: item.afrmmAmount,
                        customsClearance: {
                            date: transaction.clearanceDate,
                            place: transaction === null || transaction === void 0 ? void 0 : transaction.placeClearance.split(" - ")[0],
                            address: {
                                state: transaction === null || transaction === void 0 ? void 0 : transaction.placeClearance.split(" - ")[1]
                            },
                            amount: item.clearanceAmount || 0
                        },
                        addition: {
                            number: item.additionNumber,
                            itemSequentialNumber: item.additionSequentialNumber,
                            foreignManufactureCode: item.foreignManufacturerCode,
                            drawbackConcessionActNumber: transaction.numberDrawbackConcessionAct
                        },
                        iofAmount: 0,
                        buyer: {
                            federalTaxRegistration: transaction.acquirerFederalTaxRegistration,
                            address: {
                                state: transaction.stateOfTheAcquirer
                            }
                        }
                    },
                    fciControlNumber: item.fciControlNumber || transaction.fciControlNumber
                };
            }
            returnedItems.push(itemData);
        }
        return returnedItems;
    }
    exports.getItems = getItems;
    function getItemTax(item, transaction, subsidiaryLob) {
        var itemTax = {};
        var taxDetails = item.tax;
        if (taxDetails) {
            itemTax = getItemTaxFromTaxDetails(taxDetails);
            handleIcmsSt(itemTax, taxDetails);
            handleIcmsDeson(itemTax, taxDetails);
        }
        handleIpiDevol(subsidiaryLob, itemTax, item, transaction.recordType);
        return itemTax;
    }
    exports.getItemTax = getItemTax;
    function getItemTaxFromTaxDetails(taxDetails) {
        var _a;
        var _b;
        var itemTax = {};
        for (var _i = 0, _c = Object.keys(taxDetails); _i < _c.length; _i++) {
            var key = _c[_i];
            if (key == "icms" && taxDetails[key].csosn.length > 0) {
                itemTax["icms"] = tslib_1.__assign(tslib_1.__assign({}, taxDetails[key]), { 
                    // When the ICMS was calculated with Tax Regime 'Simples Nacional' we have to assign the CST with the CSOSN code, required by BTA data model
                    cst: taxDetails[key].csosn, sn: {
                        creditTaxRate: taxDetails[key].taxRate,
                        creditTaxAmount: taxDetails[key].taxAmount
                    } });
                continue;
            }
            var _d = key.split("."), parentKey = _d[0], childKey = _d[1];
            var isSt = isStTax(key);
            if (childKey) {
                itemTax[parentKey] = tslib_1.__assign(tslib_1.__assign({}, itemTax[parentKey]), (_a = {}, _a[childKey] = getChildFields(key, taxDetails[key]), _a));
            }
            var reductionRatePercentual = getPercentual((_b = taxDetails[parentKey]) === null || _b === void 0 ? void 0 : _b.reductionRate);
            reductionRatePercentual = reductionRatePercentual ? (0, roundingLib_1.minus)(1, reductionRatePercentual) : null;
            itemTax[parentKey] = tslib_1.__assign(tslib_1.__assign(tslib_1.__assign({}, itemTax[parentKey]), taxDetails[parentKey]), { isSt: isSt.toString(), reductionRate: reductionRatePercentual });
            handleIcmsDifal(key, itemTax, taxDetails);
        }
        return itemTax;
    }
    function handleIpiDevol(subsidiaryLob, itemTax, item, transactionType) {
        handleIpiKey(subsidiaryLob, itemTax, transactionType);
        if (itemTax["ipidevol"]) {
            itemTax["ipidevol"] = tslib_1.__assign(tslib_1.__assign({}, itemTax["ipidevol"]), { taxRate: getPercentual(item.ipiPercentageReturn) });
        }
    }
    function handleIpiKey(subsidiaryLob, itemTax, transactionType) {
        // When the subsidiary is not 'Fabricação Industrial' we have to fill in the IPI Devol tags.
        if (transactionType === vendorCredit_1.VendorCreditRecordType && subsidiaryLob !== lineOfBusiness_1.LineOfBusinessValues.FabricacaoIndustrial && itemTax["ipi"]) {
            itemTax["ipidevol"] = itemTax["ipi"];
            delete itemTax["ipi"];
        }
    }
    function handleIcmsSt(itemTax, taxDetails) {
        var _a;
        // When it's ICMS_ST we have to assign the ICMS CST with the ICMS_ST CST (required by BTA data model) and set isSt as true
        if ((_a = itemTax === null || itemTax === void 0 ? void 0 : itemTax["icms"]) === null || _a === void 0 ? void 0 : _a["st"]) {
            itemTax["icms"]["cst"] = taxDetails["icms.st"]["cst"];
            itemTax["icms"]["isSt"] = "true";
        }
    }
    function handleIcmsDeson(itemTax, taxDetails) {
        var _a;
        // When it's ICMS_DESONERADO_BR we have to assign the ICMS CST with the ICMS_DESONERADO_BR CST (required by BTA data model)
        if ((_a = itemTax === null || itemTax === void 0 ? void 0 : itemTax["icms"]) === null || _a === void 0 ? void 0 : _a["deson"]) {
            itemTax["icms"]["cst"] = taxDetails["icms.deson"]["cst"];
            itemTax["icms"]["isSt"] = "false";
            itemTax["icms"]["deson"]["deductionIndicator"] = 1; // Fixed value - 1
        }
    }
    function handleIcmsDifal(key, itemTax, taxDetails) {
        if (key == exports.STTaxAlias.ICMSDIFAL) {
            itemTax["icms"] = tslib_1.__assign(tslib_1.__assign({}, itemTax["icms"]), { difalorig: {
                    sharedTaxRate: 1,
                    taxAmount: 0,
                    taxRate: taxDetails["icms"].taxRate // Interstate ICMS rate of the operation
                }, difal: tslib_1.__assign(tslib_1.__assign({}, itemTax["icms"]["difal"]), { 
                    // Internal ICMS Rate of the State of destination - (ICMS_BR Tax Rate + ICMS_DIFAL_BR Tax Rate)
                    taxRate: (0, roundingLib_1.sum)(taxDetails["icms"].taxRate, taxDetails["icms.difal"].taxRate) }) });
        }
    }
    function isStTax(taxAlias) {
        return taxAlias == exports.STTaxAlias.ICMSST || taxAlias == exports.STTaxAlias.ICMSFCPST;
    }
    function getChildFields(key, taxDetails) {
        var fields = {
            "icms.difal": [
                { id: "taxBasis", applyPercentual: false },
                { id: "taxRate", applyPercentual: false },
                { id: "taxAmount", applyPercentual: false }
            ],
            "icms.fcp": [
                { id: "taxBasis", applyPercentual: false },
                { id: "taxRate", applyPercentual: false },
                { id: "taxAmount", applyPercentual: false }
            ],
            "icms.fcpst": [
                { id: "taxBasis", applyPercentual: false },
                { id: "taxRate", applyPercentual: false },
                { id: "taxAmount", applyPercentual: false }
            ],
            "icms.st": [
                { id: "taxBasis", applyPercentual: false },
                { id: "taxRate", applyPercentual: false },
                { id: "taxAmount", applyPercentual: false },
                { id: "reductionRate", applyPercentual: true, remainingPercentual: true },
                { id: "taxBasisDeterminationMode", applyPercentual: false },
                { id: "mva", applyPercentual: true, remainingPercentual: false }
            ],
            "icms.deson": [
                { id: "taxBasis", applyPercentual: false },
                { id: "taxRate", applyPercentual: false },
                { id: "taxAmount", applyPercentual: false },
                { id: "exemptionMotiveCode", applyPercentual: false }
            ]
        };
        var values = {};
        fields[key].forEach(function (field) {
            if (field.applyPercentual) {
                var reductionRate = getPercentual(taxDetails[field.id]);
                if (field.remainingPercentual && reductionRate) {
                    reductionRate = (0, roundingLib_1.minus)(1, reductionRate);
                }
                values[field.id] = reductionRate;
            }
            else {
                values[field.id] = taxDetails[field.id];
            }
        });
        return values;
    }
    function getPercentual(value) {
        var percentualValue = null;
        if (value && value != "") {
            percentualValue = (0, roundingLib_1.divide)(Number(value), 100);
        }
        return percentualValue;
    }
    function getTaxSummary(taxSummaryData, subsidiaryLob, transactionType) {
        var _a;
        var taxSummary = {};
        if (taxSummaryData) {
            for (var _i = 0, _b = Object.keys(taxSummaryData); _i < _b.length; _i++) {
                var key = _b[_i];
                var _c = key.split("."), parentKey = _c[0], childKey = _c[1];
                if (childKey) {
                    taxSummary[parentKey] = tslib_1.__assign(tslib_1.__assign({}, taxSummary[parentKey]), (_a = {}, _a[childKey] = tslib_1.__assign({}, taxSummaryData[key]), _a));
                }
                taxSummary[parentKey] = tslib_1.__assign(tslib_1.__assign({}, taxSummary[parentKey]), taxSummaryData[parentKey]);
            }
        }
        handleIpiKey(subsidiaryLob, taxSummary, transactionType);
        return taxSummary;
    }
    exports.getTaxSummary = getTaxSummary;
    function getInvoiceTypeFromEDocumentCategory(eDocumentCategoryExternalId) {
        switch (eDocumentCategoryExternalId) {
            case eDocumentCategory_1.EDocumentCategoryExternalId.Goods:
                return invoice_1.ECSInvoiceType.NFe;
            case eDocumentCategory_1.EDocumentCategoryExternalId.Services:
                return invoice_1.ECSInvoiceType.NFSe;
            default:
                return null;
        }
    }
    exports.getInvoiceTypeFromEDocumentCategory = getInvoiceTypeFromEDocumentCategory;
    var getECSTransactionTypeFromRecordType = function (recordType) {
        var _a;
        var _b;
        var transactionTypeMap = (_a = {},
            _a[transaction_1.TransactionTypes.Invoice] = "custinvc",
            _a[transaction_1.TransactionTypes.BrlGoodsReturn] = "vendauth",
            _a[transaction_1.TransactionTypes.VendorBill] = "vendbill",
            _a);
        return (_b = transactionTypeMap[recordType]) !== null && _b !== void 0 ? _b : "";
    };
    exports.getECSTransactionTypeFromRecordType = getECSTransactionTypeFromRecordType;
    exports.STTaxAlias = {
        ICMSST: "icms.st",
        ICMSFCPST: "icms.fcpst",
        ICMSDIFAL: "icms.difal"
    };
    var getTransportationMethodByExternalId = function (transportationMethodExternalId) {
        var _a;
        var transportationMethodMap = (_a = {},
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Maritime] = ecsEnum_1.TransportationMethodEnum.Maritime,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.River] = ecsEnum_1.TransportationMethodEnum.Fluvial,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Lake] = ecsEnum_1.TransportationMethodEnum.Lake,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Air] = ecsEnum_1.TransportationMethodEnum.Air,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Postal] = ecsEnum_1.TransportationMethodEnum.Postal,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Rail] = ecsEnum_1.TransportationMethodEnum.Railroad,
            _a[internationalTransportationMethod_1.InternationalTransportationMethodValues.Road] = ecsEnum_1.TransportationMethodEnum.Road,
            _a);
        return transportationMethodMap[transportationMethodExternalId] || "";
    };
    exports.getTransportationMethodByExternalId = getTransportationMethodByExternalId;
    var getModeImportByExternalId = function (modeImportMapExternalId) {
        var _a;
        var modeImportMap = (_a = {},
            _a[modeOfImport_1.ModeOfImportValues.OWN] = ecsEnum_1.ImportModeEnum.YourOwn,
            _a[modeOfImport_1.ModeOfImportValues.ACCOUNT] = ecsEnum_1.ImportModeEnum.Command,
            _a[modeOfImport_1.ModeOfImportValues.ORDER] = ecsEnum_1.ImportModeEnum.Order,
            _a);
        return modeImportMap[modeImportMapExternalId] || "";
    };
    exports.getModeImportByExternalId = getModeImportByExternalId;
    var castToNumberOrNull = function (value) {
        return value ? Number(value) : null;
    };
});
