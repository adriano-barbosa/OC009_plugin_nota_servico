/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "N/format", "N/https", "N/log", "N/ui/dialog", "N/ui/message", "N/url", "../runtime/runtime", "../const/constants", "../const/translationKeys", "../dao/dao", "../dao/transactionDAO", "../entity/paymentFileStatusEntity", "../entity/paymentMethodEntity", "../entity/transactionNatureEntity", "../enum/certifiedEDocumentStatusEnum", "../translator/translator", "./clientCacheLib", "./fieldUtilsLib", "./transactionLib", "../entity/additionalInformationPresetEntity", "./arrayLib", "./barcodeNumberLib", "../entity/typeOfPaymentInformationEntity", "../entrypoints/cs/BannerHandler", "../error/customError", "./accessKeyLib", "../entity/itemEntity", "../entity/itemOriginEntity", "../types/cnabDeliveryFile", "../types/correctionLetter", "../types/entity", "../types/goodsReturn", "../types/installment", "../types/item", "../types/itemOrigin", "../types/paymentMethod", "../types/transaction", "../entity/cfopDeterminationRuleEntity"], function (require, exports, tslib_1, format, https, log, dialog, message, url, runtime_1, constants_1, translationKeys_1, dao_1, transactionDAO_1, paymentFileStatusEntity_1, paymentMethodEntity_1, transactionNatureEntity_1, certifiedEDocumentStatusEnum_1, translator_1, clientCacheLib_1, fieldUtilsLib_1, transactionLib_1, additionalInformationPresetEntity_1, arrayLib_1, barcodeNumberLib_1, typeOfPaymentInformationEntity_1, BannerHandler_1, customError_1, accessKeyLib_1, itemEntity_1, itemOriginEntity_1, cnabDeliveryFile_1, correctionLetter_1, entity_1, goodsReturn_1, installment_1, item_1, itemOrigin_1, paymentMethod_1, transaction_1, cfopDeterminationRuleEntity_1) {
    var _this = this;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.decodeSuiteScriptErrorMessage = exports.hasBisPaymentMethod = exports.hasInvalidPaymentMethodForBIS = exports.hasInvalidPaymentMethodForCNAB = exports.getAllActiveTransactionNatures = exports.setOriginCode = exports.validateLineItemOriginField = exports.getCfopCodeByCfopIdWithSuitelet = exports.createGnreErrorMessage = exports.postGnreRequest = exports.locationFieldChanged = exports.itemRateOrAmountFieldChanged = exports.clearTermField = exports.showEditingWarning = exports.setNullCfopWhenEntityChanged = exports.filterOrResetTransactionNature = exports.setDefaultCfopForResaleInCurrentBillables = exports.clearPostIncomingEDocumentFields = exports.clearEIFields = exports.setFieldsDisabledAndMandatory = exports.handlePostIncomingEDocumentFields = exports.setPostIncomingEDocumentRecordValues = exports.formatDateFunction = exports.setupPostIncomingEDocumentFields = exports.postIncomingEDocumentFieldChanged = exports.validatePostIncomingEDocumentFields = exports.handleCnab240AccountFieldsStatus = exports.changeCnab240AccountFieldsDisableStatus = exports.evaluateBarCodeNumber = exports.shouldOverrideInstallments = exports.isImportBillEditable = exports.reloadTransactionAfterAssignNewNumber = exports.reloadPage = exports.executeAssignNewEDocumentNumber = exports.assignNewEDocumentNumber = exports.resetFieldsIfEmptySubsidiaryEntity = exports.isBisPaymentMethod = exports.isPaymentMethodGivenType = exports.isTransactionEditable = exports.validateCertifiedTransactionEdit = exports.getFederalTaxRegistrationWithSuitelet = exports.getAddtionalInformationTextByPresetId = exports.isTransactionPurchase = exports.isCorrectionLetterSourceTransactionPurchase = exports.getCorrectionLetterSourceTransactionType = exports.additionalInformationPresetFieldChanged = exports.referencedElectronicInvoiceFieldChanged = exports.validateReferencedElectronicInvoice = exports.validatePaymentMethod = exports.setPaymentFileStatus = exports.setCertEDocSeries = exports.setRpsSeries = exports.resetSeriesList = exports.populateSeriesList = exports.updateFieldsMandatoryProperty = exports.updateFieldsDisabledProperty = exports.setDefaultPaymentMethods = exports.showAllBarcodesMustBeFilledMessage = exports.showAllPaymentMethodsMustBeSelectedMessage = exports.hasEmptyBarcodeOnPaymentMethodWithBankSlip = exports.isAllInstallmentsPaymentMethodsSelected = exports.setEmptyInstallmentPaymentMethodsWithValue = exports.isValidCfop = exports.validateLineItemCfopCodeField = exports.suggestCurrentItemCfop = exports.setDefaultItemCfops = exports.setCurrentItemCfop = exports.getAdditionalInfoCache = exports.getCfopCache = exports.getDefaultAdditionalInformationPresetFromTransactionNature = exports.setDefaultAdditionalInformation = exports.filterTransactionNatureListByEDocumentCategory = exports.loadVendorFederalTaxRegistration = exports.createCorrectionLetter = exports.loadEntityFederalTaxRegistration = exports.loadSubsidiaryFederalTaxRegistration = exports.loadCustomerFederalTaxRegistration = void 0;
    var cfopCache = new clientCacheLib_1.ClientCache();
    var getCfopCodeByCfopIdWithSuiteletCache = new clientCacheLib_1.ClientCache();
    var additionalInfoCache = new clientCacheLib_1.ClientCache();
    var isProcessingCorrectionLetter = false;
    var SS_FEDERAL_TAX_REGISTRATION_SCRIPT_ID = "customscript_brl_ss_federal_tax_reg";
    var SS_FEDERAL_TAX_REGISTRATION_DEPLOY_ID = "customdeploy_brl_ss_federal_tax_reg";
    var SS_CFOP_SCRIPT_ID = "customscript_brl_ss_cfop";
    var SS_CFOP_DEPLOY_ID = "customdeploy_brl_ss_cfop";
    /** Loads the customer's federal tax registration in the customer federal tax registration field
     * @param {ClientCurrentRecord} currentRecord The record to be manipulated
     */
    var loadCustomerFederalTaxRegistration = function (currentRecord) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        var customerFieldId, fieldContent, federalTaxRegistration;
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    customerFieldId = (0, transactionDAO_1.getEntityFieldId)(currentRecord.type);
                    fieldContent = currentRecord.getValue({
                        fieldId: customerFieldId
                    });
                    federalTaxRegistration = null;
                    if (!(fieldContent && fieldContent.length > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, exports.getFederalTaxRegistrationWithSuitelet)(entity_1.EntityTypes.Customer, fieldContent)];
                case 1:
                    federalTaxRegistration = _a.sent();
                    _a.label = 2;
                case 2:
                    currentRecord.setValue({
                        fieldId: transaction_1.TransactionFields.CustomerFederalTaxRegistration,
                        value: federalTaxRegistration,
                        ignoreFieldChange: true
                    });
                    (0, exports.loadSubsidiaryFederalTaxRegistration)(currentRecord);
                    return [2 /*return*/];
            }
        });
    }); };
    exports.loadCustomerFederalTaxRegistration = loadCustomerFederalTaxRegistration;
    /** Loads the subsidiary's federal tax registration in the subsidiary federal tax registration field
     * @param {ClientCurrentRecord} currentRecord The record to be manipulated
     */
    var loadSubsidiaryFederalTaxRegistration = function (currentRecord) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        var fieldContent, federalTaxRegistration;
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    fieldContent = currentRecord.getValue({
                        fieldId: transaction_1.TransactionFields.Subsidiary
                    });
                    federalTaxRegistration = null;
                    if (!(fieldContent && fieldContent.length > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, exports.getFederalTaxRegistrationWithSuitelet)(entity_1.EntityTypes.Subsidiary, fieldContent)];
                case 1:
                    federalTaxRegistration = _a.sent();
                    _a.label = 2;
                case 2:
                    currentRecord.setValue({
                        fieldId: transaction_1.TransactionFields.SubsidiaryFederalTaxRegistration,
                        value: federalTaxRegistration,
                        ignoreFieldChange: true
                    });
                    return [2 /*return*/];
            }
        });
    }); };
    exports.loadSubsidiaryFederalTaxRegistration = loadSubsidiaryFederalTaxRegistration;
    /** Loads the customer or vendor federal tax registration
     * @param {ClientCurrentRecord} currentRecord The record to be manipulated
     */
    var loadEntityFederalTaxRegistration = function (currentRecord) {
        var transactionType = currentRecord.type;
        if (currentRecord.type === correctionLetter_1.CorrectionLetterCustomTransactionType) {
            transactionType = (0, exports.getCorrectionLetterSourceTransactionType)(currentRecord.id);
        }
        var isPurchaseTransaction = constants_1.Constants.PURCHASE_RECORD_TYPES.indexOf(transactionType) > -1;
        if (isPurchaseTransaction) {
            (0, exports.loadVendorFederalTaxRegistration)(currentRecord);
        }
        else {
            (0, exports.loadCustomerFederalTaxRegistration)(currentRecord);
        }
    };
    exports.loadEntityFederalTaxRegistration = loadEntityFederalTaxRegistration;
    var createCorrectionLetter = function (transactionId) {
        return new Promise(function (resolve, reject) {
            if (!isProcessingCorrectionLetter) {
                isProcessingCorrectionLetter = true;
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.INFORMATION,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_CREATE_INFO_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_CREATE_INFO_BANNER_MSG)
                });
                var suiteletUrl = url.resolveScript({
                    scriptId: "customscript_brl_ss_invoice_transform",
                    deploymentId: "customdeploy_brl_ss_invoice_transform",
                    returnExternalUrl: false
                });
                https.post
                    .promise({
                    body: JSON.stringify({
                        sourceTransactionId: transactionId,
                        targetRecordType: correctionLetter_1.CorrectionLetterCustomTransactionType
                    }),
                    url: suiteletUrl
                })
                    .then(function (response) {
                    BannerHandler_1.BannerHandler.getInstance().hideBanner();
                    isProcessingCorrectionLetter = false;
                    // Resolves createCorrectionLetter promise
                    resolve(response.body);
                })
                    .catch(function onRejected(reason) {
                    isProcessingCorrectionLetter = false;
                    BannerHandler_1.BannerHandler.getInstance().showBanner({
                        type: message.Type.ERROR,
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_CREATE_ERROR_BANNER_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.CORRECTION_LETTER_CREATE_ERROR_BANNER_MSG),
                        duration: 10000
                    });
                    log.error("Error occurred on Correction Letter transform", reason);
                    // Rejects createCorrectionLetter promise
                    reject(new customError_1.CustomError(reason.name, reason.message));
                });
            }
        });
    };
    exports.createCorrectionLetter = createCorrectionLetter;
    /** Loads the vendor's federal tax registration in the vendor federal tax registration field
     * @param {ClientCurrentRecord} currentRecord The record to be manipulated
     */
    var loadVendorFederalTaxRegistration = function (currentRecord) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        var fieldContent, federalTaxRegistration;
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    fieldContent = currentRecord.getValue({
                        fieldId: (0, transactionDAO_1.getEntityFieldId)(currentRecord.type)
                    });
                    federalTaxRegistration = null;
                    if (!(fieldContent && fieldContent.length > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, exports.getFederalTaxRegistrationWithSuitelet)(entity_1.EntityTypes.Vendor, fieldContent)];
                case 1:
                    federalTaxRegistration = _a.sent();
                    _a.label = 2;
                case 2:
                    currentRecord.setValue({
                        fieldId: transaction_1.TransactionFields.VendorFederalTaxRegistration,
                        value: federalTaxRegistration,
                        ignoreFieldChange: true
                    });
                    (0, exports.loadSubsidiaryFederalTaxRegistration)(currentRecord);
                    return [2 /*return*/];
            }
        });
    }); };
    exports.loadVendorFederalTaxRegistration = loadVendorFederalTaxRegistration;
    /** Filters the transaction nature array based on the E-Document Category
     * @param {string} eDocumentCategoryId The category ID
     * @param {ClientCurrentRecord} currentRecord The record to be manipulated
     * @param {TransactionNature[]} transactionNatures The transaction nature array
     */
    var filterTransactionNatureListByEDocumentCategory = function (eDocumentCategoryId, currentRecord, transactionNatures, isPageInit) {
        if (isPageInit === void 0) { isPageInit = false; }
        var selectedItem = currentRecord.getValue(transaction_1.TransactionCustpageFields.TransactionNature);
        var transactionNatureField = currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.TransactionNature });
        (0, fieldUtilsLib_1.clearList)(transactionNatureField);
        var selectedTransactionNature = currentRecord.getValue({
            fieldId: transaction_1.TransactionCustpageFields.TransactionNature
        });
        var filteredTransactionNatures = (0, transactionNatureEntity_1.filterTransactionNaturesByEDocumentCategoryId)(eDocumentCategoryId, transactionNatures, selectedTransactionNature);
        if (filteredTransactionNatures && filteredTransactionNatures.length > 0) {
            (0, fieldUtilsLib_1.populateFieldListOptionsFromArray)({
                field: transactionNatureField,
                array: filteredTransactionNatures,
                selectedItem: selectedItem,
                textProperty: "name",
                valueProperty: "id"
            });
            if (!currentRecord.getValue(transaction_1.TransactionCustpageFields.TransactionNature)) {
                currentRecord.setValue({
                    fieldId: transaction_1.TransactionCustpageFields.TransactionNature,
                    value: filteredTransactionNatures[0].id.toString(),
                    ignoreFieldChange: isPageInit
                });
            }
        }
    };
    exports.filterTransactionNatureListByEDocumentCategory = filterTransactionNatureListByEDocumentCategory;
    var setDefaultAdditionalInformation = function (currentRecord, transactionNatures) {
        var _a;
        var transactionNatureId = currentRecord.getValue(transaction_1.TransactionFields.TransactionNature);
        var additionalInformationPreset = (_a = (0, exports.getDefaultAdditionalInformationPresetFromTransactionNature)(transactionNatures, transactionNatureId)) !== null && _a !== void 0 ? _a : "";
        currentRecord.setValue(transaction_1.TransactionFields.AdditionalInformationPreset, additionalInformationPreset);
    };
    exports.setDefaultAdditionalInformation = setDefaultAdditionalInformation;
    var getDefaultAdditionalInformationPresetFromTransactionNature = function (transactionNatures, transactionNatureId) {
        var _a;
        return (_a = (0, arrayLib_1.findObjectByKey)(transactionNatures, "id", Number(transactionNatureId))) === null || _a === void 0 ? void 0 : _a.additionalInformationPreset;
    };
    exports.getDefaultAdditionalInformationPresetFromTransactionNature = getDefaultAdditionalInformationPresetFromTransactionNature;
    var getCfopCache = function () {
        return cfopCache;
    };
    exports.getCfopCache = getCfopCache;
    var getAdditionalInfoCache = function () {
        return additionalInfoCache;
    };
    exports.getAdditionalInfoCache = getAdditionalInfoCache;
    var setCurrentItemCfop = function (record, fieldId) {
        var _a;
        var transactionType = record.type;
        var entityId = record.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var subsidiaryId = record.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        var transactionNatureId = record.getValue({ fieldId: transaction_1.TransactionFields.TransactionNature });
        var cfop = null;
        if (entityId && subsidiaryId && transactionNatureId) {
            if (!record.getCurrentSublistValue({
                sublistId: transaction_1.TransactionItemFields.Item,
                fieldId: transaction_1.TransactionItemFields.CFOP
            })) {
                var cfopSuggestionTransactionData_1 = (0, cfopDeterminationRuleEntity_1.getCfopSuggestionTransactionData)(subsidiaryId, entityId, transactionNatureId, transactionType);
                var itemId = Number(record.getCurrentSublistValue({ fieldId: transaction_1.TransactionLineStandardFields.Item, sublistId: transaction_1.TransactionSublists.Item }));
                var itemDataMapping = (_a = {}, _a[itemId] = tslib_1.__assign({}, (0, itemEntity_1.getGoodsItemByInternalId)(itemId)), _a);
                var filteredCfopRules = (0, cfopDeterminationRuleEntity_1.filterCfopDeterminationRules)(record, cfopSuggestionTransactionData_1, itemDataMapping, itemId);
                if (filteredCfopRules.length > 0) {
                    var filteredCfopRulesWithTheGivenPriority = getFilteredCfopRulesWithTheGivenPriority(filteredCfopRules, filteredCfopRules[0].priority);
                    if (filteredCfopRulesWithTheGivenPriority.length > 1) {
                        var itemName = record.getCurrentSublistText({ fieldId: transaction_1.TransactionLineStandardFields.Item, sublistId: transaction_1.TransactionSublists.Item });
                        showDuplicatedItemCfopRulesMessage(fieldId, itemName, filteredCfopRulesWithTheGivenPriority);
                    }
                    else {
                        cfop = filteredCfopRules[0].cfopId;
                    }
                }
                else {
                    cfop = (0, exports.getCfopCache)().get({
                        key: "".concat(transactionType, "_").concat(entityId, "_").concat(subsidiaryId, "_").concat(transactionNatureId),
                        loader: function () { return (0, transactionLib_1.getDefaultItemCfop)(cfopSuggestionTransactionData_1.transactionAddress); }
                    });
                }
                setCurrentSublistCfopValue(cfop, record);
            }
        }
    };
    exports.setCurrentItemCfop = setCurrentItemCfop;
    function setCurrentSublistCfopValue(cfop, record) {
        if (cfop) {
            record.setCurrentSublistValue({
                sublistId: transaction_1.TransactionItemFields.Item,
                fieldId: transaction_1.TransactionItemFields.CFOP,
                value: cfop,
                ignoreFieldChange: true
            });
        }
    }
    var setDefaultItemCfops = function (record) {
        var transactionType = record.type;
        var entityId = record.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var subsidiaryId = record.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        var transactionNatureId = record.getValue({ fieldId: transaction_1.TransactionFields.TransactionNature });
        var itemsWithConflictedRules = [];
        if (entityId && subsidiaryId && record.getCurrentSublistIndex({ sublistId: transaction_1.TransactionItemFields.Item }) >= 0 && transactionNatureId) {
            var itemIds = getItemIds(record);
            var itemDataMapping = (0, itemEntity_1.getGoodsItemByInternalIds)(itemIds);
            var cfopSuggestionTransactionData_2 = (0, cfopDeterminationRuleEntity_1.getCfopSuggestionTransactionData)(subsidiaryId, entityId, transactionNatureId, transactionType);
            var cfopCache_1 = (0, exports.getCfopCache)().get({
                key: "".concat(transactionType, "_").concat(entityId, "_").concat(subsidiaryId, "_").concat(transactionNatureId),
                loader: function () { return (0, transactionLib_1.getDefaultItemCfop)(cfopSuggestionTransactionData_2.transactionAddress); }
            });
            for (var i = 0; i < record.getLineCount(transaction_1.TransactionItemFields.Item); i++) {
                if (shouldSetDefaultItemCFOP(record, i)) {
                    var itemId = Number(record.getSublistValue({ fieldId: transaction_1.TransactionLineStandardFields.Item, sublistId: transaction_1.TransactionSublists.Item, line: i }));
                    var filteredCfopRules = (0, cfopDeterminationRuleEntity_1.filterCfopDeterminationRules)(record, cfopSuggestionTransactionData_2, itemDataMapping, itemId);
                    var _a = selectItemCfop(filteredCfopRules, cfopCache_1), cfop = _a.cfop, hasConflictedRule = _a.hasConflictedRule;
                    if (hasConflictedRule) {
                        itemsWithConflictedRules.push(itemId);
                    }
                    selectLineAndSetCurrentSublisCfopValue(cfop, record, i);
                }
            }
            showDuplicatedItemsCfopRulesMessage(itemsWithConflictedRules);
        }
    };
    exports.setDefaultItemCfops = setDefaultItemCfops;
    function selectItemCfop(filteredCfopRules, cfopCache) {
        if (filteredCfopRules.length > 0) {
            var filteredCfopRulesWithTheGivenPriority = getFilteredCfopRulesWithTheGivenPriority(filteredCfopRules, filteredCfopRules[0].priority);
            if (filteredCfopRulesWithTheGivenPriority.length > 1) {
                return { cfop: null, hasConflictedRule: true };
            }
            else {
                return { cfop: filteredCfopRules[0].cfopId, hasConflictedRule: false };
            }
        }
        else {
            return { cfop: cfopCache, hasConflictedRule: false };
        }
    }
    function selectLineAndSetCurrentSublisCfopValue(cfop, record, currentIndex) {
        if (cfop) {
            record.selectLine(transaction_1.TransactionItemFields.Item, currentIndex);
            record.setCurrentSublistValue({
                sublistId: transaction_1.TransactionItemFields.Item,
                fieldId: transaction_1.TransactionItemFields.CFOP,
                value: cfop,
                ignoreFieldChange: true
            });
            record.commitLine({ sublistId: transaction_1.TransactionItemFields.Item });
        }
    }
    function showDuplicatedItemsCfopRulesMessage(itemsWithConflictedRules) {
        if (itemsWithConflictedRules.length > 0) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MULTIPLE_CFOP_RULES_FOR_ITEMS_ERROR_MSG));
        }
    }
    function showDuplicatedItemCfopRulesMessage(fieldId, itemName, duplicatedRules) {
        if (fieldId === transaction_1.TransactionLineStandardFields.Item || !fieldId) {
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MULTIPLE_CFOP_RULES_FOR_ITEM_ERROR_MSG, [itemName, duplicatedRules.map(function (r) { return "- ".concat(r.name); }).join("\n")]));
        }
    }
    function getFilteredCfopRulesWithTheGivenPriority(filteredCfopRules, priority) {
        return filteredCfopRules.filter(function (filteredCfopRule) { return filteredCfopRule.priority === priority; });
    }
    function getItemIds(record) {
        var itemIds = [];
        for (var i = 0; i < record.getLineCount(transaction_1.TransactionItemFields.Item); i++) {
            var itemId = Number(record.getSublistValue({ fieldId: transaction_1.TransactionLineStandardFields.Item, sublistId: transaction_1.TransactionSublists.Item, line: i }));
            itemIds.push(itemId);
        }
        return itemIds;
    }
    function shouldClearItemCFOP(record, line) {
        var transactionType = record.type;
        var isPurchase = (0, transactionLib_1.getTransactionDirection)(transactionType) === transaction_1.TransactionDirection.Incoming;
        var cfopValue = record.getSublistValue({
            sublistId: transaction_1.TransactionItemFields.Item,
            fieldId: transaction_1.TransactionItemFields.CFOP,
            line: line
        });
        var amountValue = record.getSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Amount,
            line: line
        });
        var locationValue = record.getSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Location,
            line: line
        });
        return !!cfopValue && !!amountValue && (!isPurchase || !!locationValue);
    }
    function shouldSetDefaultItemCFOP(record, line) {
        var transactionType = record.type;
        var isPurchase = (0, transactionLib_1.getTransactionDirection)(transactionType) === transaction_1.TransactionDirection.Incoming;
        var cfopValue = record.getSublistValue({
            sublistId: transaction_1.TransactionItemFields.Item,
            fieldId: transaction_1.TransactionItemFields.CFOP,
            line: line
        });
        var amountValue = record.getSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Amount,
            line: line
        });
        var locationValue = record.getSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Location,
            line: line
        });
        var itemType = record.getSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.ItemType,
            line: line
        });
        return itemType != item_1.ItemTypes.EndGroup && !cfopValue && !!amountValue && (!isPurchase || !!locationValue);
    }
    /**
     * Sets the current transaction item sublist suggested CFOP code
     * @param {EntryPoints.Client.postSourcingContext} context The postSourcing event context
     */
    var suggestCurrentItemCfop = function (context) {
        if (context.fieldId == transaction_1.TransactionItemFields.Item && context.sublistId == transaction_1.TransactionItemFields.Item) {
            if (context.currentRecord.getCurrentSublistValue({
                sublistId: transaction_1.TransactionItemFields.Item,
                fieldId: transaction_1.TransactionItemFields.Item
            })) {
                // TODO: could be async
                (0, exports.setCurrentItemCfop)(context.currentRecord, context.fieldId);
            }
        }
    };
    exports.suggestCurrentItemCfop = suggestCurrentItemCfop;
    /**
     * Validates the CFOP code field according to the transaction direction and shows an alert if validation fails
     * @param {EntryPoints.Client.validateFieldContext} context The validateField event context
     * @returns {boolean}
     */
    function validateLineItemCfopCodeField(context) {
        if (context.sublistId === transaction_1.TransactionSublists.Item && context.fieldId === transaction_1.TransactionItemFields.CFOP) {
            var transactionType = context.currentRecord.type.toString();
            var isIncomingCfop = (0, exports.isTransactionPurchase)(transactionType) || transactionType === goodsReturn_1.GoodsReturnCustomTransactionType;
            var newCfop = (0, exports.getCfopCodeByCfopIdWithSuitelet)(context.currentRecord.getCurrentSublistValue({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.CFOP
            }));
            if (newCfop && !isValidCfop(newCfop, isIncomingCfop ? transaction_1.TransactionDirection.Incoming : transaction_1.TransactionDirection.Outgoing)) {
                var itemName = context.currentRecord.getCurrentSublistText({
                    sublistId: transaction_1.TransactionSublists.Item,
                    fieldId: transaction_1.TransactionItemFields.Item
                });
                //@ts-ignore
                alert((0, translator_1.translate)(isIncomingCfop ? translationKeys_1.TranslationKeys.INVALID_INCOMING_CFOP : translationKeys_1.TranslationKeys.INVALID_OUTGOING_CFOP, [itemName, itemName]));
                return false;
            }
        }
        return true;
    }
    exports.validateLineItemCfopCodeField = validateLineItemCfopCodeField;
    /**
     * Validates if a given CFOP code matches with the transaction direction
     * @param {string} cfopCode The CFOP code to be validated
     * @param {TransactionDirection} transactionDirection The transaction direction which the given CFOP code must be validated against
     * @returns {boolean}
     */
    function isValidCfop(cfopCode, transactionDirection) {
        var _a;
        var validPrefixesMap = (_a = {},
            _a[transaction_1.TransactionDirection.Incoming] = [
                transaction_1.TransactionDirectionDestination.IncomingIntrastate,
                transaction_1.TransactionDirectionDestination.IncomingInterstate,
                transaction_1.TransactionDirectionDestination.IncomingInternational
            ],
            _a[transaction_1.TransactionDirection.Outgoing] = [
                transaction_1.TransactionDirectionDestination.OutgoingIntrastate,
                transaction_1.TransactionDirectionDestination.OutgoingInterstate,
                transaction_1.TransactionDirectionDestination.OutgoingInternational
            ],
            _a);
        return validPrefixesMap[transactionDirection].indexOf(cfopCode.substring(0, 1)) >= 0;
    }
    exports.isValidCfop = isValidCfop;
    function setEmptyInstallmentPaymentMethodsWithValue(currentRecord) {
        var paymentMethod = currentRecord.getCurrentSublistValue({
            sublistId: installment_1.InstallmentRecordType,
            fieldId: installment_1.InstallmentFields.PaymentMethod
        });
        currentRecord.commitLine({ sublistId: installment_1.InstallmentRecordType });
        if (paymentMethod) {
            for (var i = 1; i < currentRecord.getLineCount({ sublistId: installment_1.InstallmentRecordType }); i++) {
                var currentValue = currentRecord.getSublistValue({
                    sublistId: installment_1.InstallmentRecordType,
                    fieldId: installment_1.InstallmentFields.PaymentMethod,
                    line: i
                });
                if (!currentValue) {
                    currentRecord.selectLine(installment_1.InstallmentRecordType, i);
                    currentRecord.setCurrentSublistValue({
                        sublistId: installment_1.InstallmentRecordType,
                        fieldId: installment_1.InstallmentFields.PaymentMethod,
                        value: paymentMethod
                    });
                    currentRecord.commitLine({ sublistId: installment_1.InstallmentRecordType });
                }
            }
            currentRecord.selectLine(installment_1.InstallmentRecordType, 0);
        }
    }
    exports.setEmptyInstallmentPaymentMethodsWithValue = setEmptyInstallmentPaymentMethodsWithValue;
    function isAllInstallmentsPaymentMethodsSelected(currentRecord) {
        for (var i = 0; i < currentRecord.getLineCount({ sublistId: installment_1.InstallmentRecordType }); i++) {
            var currentValue = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                line: i
            });
            if (!currentValue) {
                return false;
            }
        }
        return true;
    }
    exports.isAllInstallmentsPaymentMethodsSelected = isAllInstallmentsPaymentMethodsSelected;
    function hasEmptyBarcodeOnPaymentMethodWithBankSlip(currentRecord) {
        for (var i = 0; i < currentRecord.getLineCount(transaction_1.TransactionSublists.Installments); i++) {
            var currentPaymentMethodValue = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                line: i
            });
            var currentBarcodeNumberValue = currentRecord.getSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.BarcodeNumber,
                line: i
            });
            var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(currentPaymentMethodValue);
            if (((0, exports.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.BankSlip, currentPaymentMethod) ||
                (0, exports.isPaymentMethodGivenType)(paymentMethod_1.BisPaymentMethods.BankSlip, currentPaymentMethod)) &&
                currentBarcodeNumberValue === "") {
                return true;
            }
        }
        return false;
    }
    exports.hasEmptyBarcodeOnPaymentMethodWithBankSlip = hasEmptyBarcodeOnPaymentMethodWithBankSlip;
    function showAllPaymentMethodsMustBeSelectedMessage() {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_MISSING_PAYMENT_METHOD_ERROR_MSG),
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.INSTALLMENT_MISSING_PAYMENT_METHOD_ERROR_TITLE),
            type: message.Type.ERROR
        });
    }
    exports.showAllPaymentMethodsMustBeSelectedMessage = showAllPaymentMethodsMustBeSelectedMessage;
    function showAllBarcodesMustBeFilledMessage() {
        BannerHandler_1.BannerHandler.getInstance().showBanner({
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_MISSING_MSG),
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.VENDOR_BILL_BARCODE_MISSING_TITLE),
            type: message.Type.ERROR
        });
    }
    exports.showAllBarcodesMustBeFilledMessage = showAllBarcodesMustBeFilledMessage;
    var setDefaultPaymentMethods = function (currentRecord) {
        var entityId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var defaultPaymentMethod = (0, paymentMethodEntity_1.getDefaultPaymentMethod)(entityId, currentRecord.type);
        if (defaultPaymentMethod) {
            if (!currentRecord.getCurrentSublistValue({
                sublistId: installment_1.InstallmentRecordType,
                fieldId: installment_1.InstallmentFields.PaymentMethod
            }) &&
                defaultPaymentMethod.id) {
                currentRecord.setCurrentSublistValue({
                    sublistId: installment_1.InstallmentRecordType,
                    fieldId: installment_1.InstallmentFields.PaymentMethod,
                    value: defaultPaymentMethod.id,
                    ignoreFieldChange: true
                });
            }
        }
    };
    exports.setDefaultPaymentMethods = setDefaultPaymentMethods;
    function updateFieldsDisabledProperty(currentRecord, fields, isDisabled) {
        fields.forEach(function (fieldId) {
            currentRecord.getField({ fieldId: fieldId }).isDisabled = isDisabled;
        });
    }
    exports.updateFieldsDisabledProperty = updateFieldsDisabledProperty;
    function updateFieldsMandatoryProperty(currentRecord, fields, isMandatory) {
        fields.forEach(function (fieldId) {
            currentRecord.getField({ fieldId: fieldId }).isMandatory = isMandatory;
        });
    }
    exports.updateFieldsMandatoryProperty = updateFieldsMandatoryProperty;
    var populateSeriesList = function (series, context, isServicesCategory, isCopy) {
        if (isCopy === void 0) { isCopy = false; }
        var custPageId = null;
        var custBodyId = null;
        if (isServicesCategory) {
            custPageId = transaction_1.TransactionCustpageFields.RpsSeries;
            custBodyId = transaction_1.TransactionFields.RpsSeries;
        }
        else {
            custPageId = transaction_1.TransactionCustpageFields.CertifiedDocumentSeries;
            custBodyId = transaction_1.TransactionFields.CertifiedDocumentSeries;
        }
        var id = context.currentRecord.getValue(transaction_1.TransactionFields.Id);
        var selectedItem = id > 0 || isCopy ? context.currentRecord.getValue(custBodyId) : "";
        var seriesField = context.currentRecord.getField({ fieldId: custPageId });
        (0, fieldUtilsLib_1.clearList)(seriesField);
        // TODO: refactor this to a generic function
        if (series && series.length > 0) {
            series.forEach(function (serie) {
                var isSelected = serie.series == selectedItem;
                if (!selectedItem && serie.isDefault) {
                    isSelected = true;
                }
                if (seriesField) {
                    seriesField.insertSelectOption({
                        value: serie.id.toString(),
                        text: serie.series,
                        isSelected: isSelected
                    });
                }
            });
        }
        if (isServicesCategory) {
            (0, exports.setRpsSeries)(context);
        }
        else {
            (0, exports.setCertEDocSeries)(context);
        }
    };
    exports.populateSeriesList = populateSeriesList;
    var resetSeriesList = function (context, isServicesCategory) {
        var listFieldId = null;
        var textFieldId = null;
        var docNumberFieldId = null;
        if (isServicesCategory) {
            listFieldId = transaction_1.TransactionCustpageFields.CertifiedDocumentSeries;
            textFieldId = transaction_1.TransactionFields.CertifiedDocumentSeries;
            docNumberFieldId = transaction_1.TransactionFields.CertifiedDocumentNumber;
        }
        else {
            listFieldId = transaction_1.TransactionCustpageFields.RpsSeries;
            textFieldId = transaction_1.TransactionFields.RpsSeries;
            docNumberFieldId = transaction_1.TransactionFields.RpsNumber;
        }
        context.currentRecord.setValue({ fieldId: textFieldId, value: null, ignoreFieldChange: true });
        context.currentRecord.setValue({ fieldId: docNumberFieldId, value: null, ignoreFieldChange: true });
        context.currentRecord.setValue({ fieldId: listFieldId, value: null, ignoreFieldChange: true });
        var seriesField = context.currentRecord.getField({ fieldId: listFieldId });
        if (seriesField) {
            (0, fieldUtilsLib_1.clearList)(seriesField);
        }
    };
    exports.resetSeriesList = resetSeriesList;
    var setRpsSeries = function (context) {
        // TODO: refactor this to a generic function - will be reused on setCertEDocSeries
        var rpsSeriesCustPageText = context.currentRecord.getText(transaction_1.TransactionCustpageFields.RpsSeries);
        context.currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.RpsSeries,
            value: rpsSeriesCustPageText,
            ignoreFieldChange: true
        });
        var certDocSeriesCustPage = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.CertifiedDocumentSeries);
        if (certDocSeriesCustPage) {
            context.currentRecord.setValue({
                fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
                value: null,
                ignoreFieldChange: true
            });
            context.currentRecord.setValue({
                fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
                value: null,
                ignoreFieldChange: true
            });
        }
    };
    exports.setRpsSeries = setRpsSeries;
    var setCertEDocSeries = function (context) {
        // TODO: refactor this to a generic function
        var certEDocSeriesCustPageText = context.currentRecord.getText(transaction_1.TransactionCustpageFields.CertifiedDocumentSeries);
        context.currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.CertifiedDocumentSeries,
            value: certEDocSeriesCustPageText,
            ignoreFieldChange: true
        });
        var rpsSeriesCustPage = context.currentRecord.getValue(transaction_1.TransactionCustpageFields.RpsSeries);
        if (rpsSeriesCustPage) {
            context.currentRecord.setValue({
                fieldId: transaction_1.TransactionCustpageFields.RpsSeries,
                value: null,
                ignoreFieldChange: true
            });
            context.currentRecord.setValue({ fieldId: transaction_1.TransactionFields.RpsSeries, value: null, ignoreFieldChange: true });
        }
    };
    exports.setCertEDocSeries = setCertEDocSeries;
    var setPaymentFileStatus = function (currentRecord, transactionType) {
        var _a;
        var paymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(currentRecord.getCurrentSublistValue({
            fieldId: installment_1.InstallmentFields.PaymentMethod,
            sublistId: installment_1.InstallmentRecordType
        }));
        currentRecord.setCurrentSublistValue({
            fieldId: installment_1.InstallmentFields.PaymentFileStatus,
            sublistId: installment_1.InstallmentRecordType,
            value: (0, transactionLib_1.hasPaymentFileStatus)(transactionType, paymentMethod === null || paymentMethod === void 0 ? void 0 : paymentMethod.externalId)
                ? (_a = (0, paymentFileStatusEntity_1.getPaymentFileStatusByScriptId)(cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration)) === null || _a === void 0 ? void 0 : _a.id
                : ""
        });
    };
    exports.setPaymentFileStatus = setPaymentFileStatus;
    function validatePaymentMethod(context, paymentFileStatusExternalIdMapping) {
        var paymentFileStatusId = context.currentRecord.getCurrentSublistValue({
            fieldId: installment_1.InstallmentFields.PaymentFileStatus,
            sublistId: installment_1.InstallmentRecordType
        });
        var paymentFileStatusExternalId = paymentFileStatusExternalIdMapping[paymentFileStatusId];
        if (isBankSlipEditBlocked(paymentFileStatusExternalId)) {
            return false;
        }
        return true;
    }
    exports.validatePaymentMethod = validatePaymentMethod;
    function isBankSlipEditBlocked(scriptId) {
        return scriptId && scriptId !== cnabDeliveryFile_1.PaymentFileStatusEnum.ReadyForGeneration && scriptId !== cnabDeliveryFile_1.PaymentFileStatusEnum.Rejected;
    }
    /**
     * Checks if the transaction reference electronic invoice is valid.
     * If not valid, the function throws an error
     *
     *  @param {ClientCurrentRecord} currentRecord the record to be checked
     *  @param {boolean} isSave flag to check if record is being saved
     */
    var validateReferencedElectronicInvoice = function (currentRecord, isSave) {
        if (isSave === void 0) { isSave = false; }
        var refAccessKeys = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.ReferencedElectronicInvoice }) || "";
        var accessKeysWithError = refAccessKeys.split("\n").filter(function (accessKey) { return !!accessKey && accessKey.length !== 44; });
        if (accessKeysWithError.length == 0) {
            return true;
        }
        var breakLineForClient = isSave ? "<br/>" : "\n";
        var leadingAndTrailingBreakLine = isSave ? breakLineForClient : "";
        var hasMoreKeysThanDisplays = accessKeysWithError.length > accessKeyLib_1.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI;
        var errorMessage = (0, translator_1.translate)(translationKeys_1.TranslationKeys.REFERENCED_ELECTRONIC_INVOICE_LENGTH_ERROR_MSG, [
            leadingAndTrailingBreakLine +
                "".concat(accessKeysWithError.slice(0, accessKeyLib_1.REFERENCED_ACCESS_KEYS_TO_DISPLAY_ON_UI).join(breakLineForClient)) +
                breakLineForClient +
                "".concat(hasMoreKeysThanDisplays ? "..." + leadingAndTrailingBreakLine : "")
        ]);
        if (isSave) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: errorMessage,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.REFERENCED_ELECTRONIC_INVOICE_LENGTH_ERROR_TITLE),
                type: message.Type.ERROR
            });
        }
        else {
            //@ts-ignore
            alert(errorMessage);
        }
        return false;
    };
    exports.validateReferencedElectronicInvoice = validateReferencedElectronicInvoice;
    var referencedElectronicInvoiceFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.ReferencedElectronicInvoice) {
            (0, exports.validateReferencedElectronicInvoice)(context.currentRecord);
        }
    };
    exports.referencedElectronicInvoiceFieldChanged = referencedElectronicInvoiceFieldChanged;
    var additionalInformationPresetFieldChanged = function (context) {
        var _a;
        if (context.fieldId === transaction_1.TransactionFields.AdditionalInformationPreset) {
            var additionaInfoPreset = context.currentRecord.getValue(transaction_1.TransactionFields.AdditionalInformationPreset);
            var additionalInfoText = (_a = (0, exports.getAddtionalInformationTextByPresetId)(additionaInfoPreset)) !== null && _a !== void 0 ? _a : "";
            context.currentRecord.setValue(transaction_1.TransactionFields.AdditionalInformation, additionalInfoText);
        }
    };
    exports.additionalInformationPresetFieldChanged = additionalInformationPresetFieldChanged;
    /**
     * Gets the source transaction type for a given transaction using the created from transaction cust body field
     * @param {string} transactionId The ID of the correction letter transaction whose source transaction type must be fetched
     * @returns {string|null} The source transaction type
     */
    var getCorrectionLetterSourceTransactionType = function (transactionId) {
        if (transactionId == null)
            return null;
        return (0, transactionDAO_1.queryCorrectionLetterSourceTransactionType)(transactionId);
    };
    exports.getCorrectionLetterSourceTransactionType = getCorrectionLetterSourceTransactionType;
    /**
     * Checks if the Correction Letter source transaction is a purchase.
     * @param {string|number} transactionId The ID of the correction letter transaction whose source transaction type must be fetched
     */
    var isCorrectionLetterSourceTransactionPurchase = function (transactionId) {
        var sourceTransactionType = (0, exports.getCorrectionLetterSourceTransactionType)(transactionId);
        return (0, exports.isTransactionPurchase)(sourceTransactionType);
    };
    exports.isCorrectionLetterSourceTransactionPurchase = isCorrectionLetterSourceTransactionPurchase;
    /**
     * Checks if the transaction type is a purchase.
     * @param {string} transactionType The transaction type
     * @returns {boolean}
     */
    var isTransactionPurchase = function (transactionType) {
        return constants_1.Constants.PURCHASE_RECORD_TYPES.indexOf(transactionType) > -1;
    };
    exports.isTransactionPurchase = isTransactionPurchase;
    /**
     * Gets additional information value based on selected preset option using cache
     * @param {string|number} additionalInfoPresetId The ID of the Additional Information Preset
     * @return string Additional information text
     */
    var getAddtionalInformationTextByPresetId = function (additionalInfoPresetId) {
        var additionalInfoKey = "additionalInfos";
        var additionalInfoStringifiedMap = (0, exports.getAdditionalInfoCache)().get({
            key: additionalInfoKey,
            loader: function () {
                return JSON.stringify((0, additionalInformationPresetEntity_1.getAdditionalInformationPresetList)());
            }
        });
        return JSON.parse(additionalInfoStringifiedMap)[additionalInfoPresetId];
    };
    exports.getAddtionalInformationTextByPresetId = getAddtionalInformationTextByPresetId;
    var getFederalTaxRegistrationWithSuitelet = function (entityType, entityId) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        var suiteletUrl, federalTaxRegistration;
        var _a;
        return tslib_1.__generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    suiteletUrl = url.resolveScript({
                        scriptId: SS_FEDERAL_TAX_REGISTRATION_SCRIPT_ID,
                        deploymentId: SS_FEDERAL_TAX_REGISTRATION_DEPLOY_ID
                    });
                    return [4 /*yield*/, https.post.promise({
                            body: JSON.stringify({
                                entityType: entityType,
                                entityId: entityId
                            }),
                            url: suiteletUrl
                        })];
                case 1:
                    federalTaxRegistration = _b.sent();
                    return [2 /*return*/, (_a = JSON.parse(federalTaxRegistration.body)) === null || _a === void 0 ? void 0 : _a.federalTaxRegistration];
            }
        });
    }); };
    exports.getFederalTaxRegistrationWithSuitelet = getFederalTaxRegistrationWithSuitelet;
    var validateCertifiedTransactionEdit = function (eDocStatus, transactionType, isPostIncomingEDocument) {
        if (isPostIncomingEDocument === void 0) { isPostIncomingEDocument = false; }
        if (!eDocStatus || (0, exports.isTransactionEditable)(eDocStatus) || isPostIncomingEDocument)
            return true;
        var transactionName = (0, transactionLib_1.getTransactionTypeDescription)(transactionType);
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(eDocStatus);
        var transactionStatusName = (0, certifiedEDocumentStatusEnum_1.getCertifiedEDocumentStatusDescriptionMap)()[eDocStatusScriptId];
        if ((0, transactionLib_1.canHaveCorrectionLetter)(eDocStatusScriptId, transactionType)) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_ERROR_MSG),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_ERROR_TITLE, [transactionName]),
                type: message.Type.ERROR
            });
        }
        else {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_ERROR_MSG, [transactionStatusName.toLowerCase()]),
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_ERROR_TITLE, [transactionName]),
                type: message.Type.ERROR
            });
        }
        return false;
    };
    exports.validateCertifiedTransactionEdit = validateCertifiedTransactionEdit;
    var isTransactionEditable = function (statusId) {
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isTransactionEditable = isTransactionEditable;
    var isPaymentMethodGivenType = function (externalId, payment) {
        return !!payment && payment.externalId == externalId;
    };
    exports.isPaymentMethodGivenType = isPaymentMethodGivenType;
    var isBisPaymentMethod = function (payment) {
        return !!payment && payment.externalId.indexOf(paymentMethod_1.BIS_PAYMENT_METHOD_PREFIX) === 0;
    };
    exports.isBisPaymentMethod = isBisPaymentMethod;
    function resetFieldsIfEmptySubsidiaryEntity(currentRecord) {
        var subsidiaryId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        if (!subsidiaryId) {
            var rpsSeriesField = currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.RpsSeries });
            var certifiedDocumentSeriesField = currentRecord.getField({ fieldId: transaction_1.TransactionCustpageFields.CertifiedDocumentSeries });
            (0, fieldUtilsLib_1.clearList)(rpsSeriesField);
            (0, fieldUtilsLib_1.clearList)(certifiedDocumentSeriesField);
            (0, fieldUtilsLib_1.setFieldsBlank)(currentRecord, [transaction_1.TransactionCustpageFields.TransactionNature, transaction_1.TransactionCustpageFields.EDocumentCategory]);
        }
    }
    exports.resetFieldsIfEmptySubsidiaryEntity = resetFieldsIfEmptySubsidiaryEntity;
    var assignNewEDocumentNumber = function (transactionId, seriesId, currentNumber, transactionType) { return tslib_1.__awaiter(_this, void 0, void 0, function () {
        var yesButton, noButton, dialogOptions, result;
        return tslib_1.__generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    yesButton = { label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_YES_BUTTON), value: "T" };
                    noButton = { label: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_NO_BUTTON), value: "F" };
                    dialogOptions = {
                        title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_CONFIRMATION_BANNER_TITLE),
                        message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_CONFIRMATION_BANNER_MSG),
                        buttons: [yesButton, noButton]
                    };
                    return [4 /*yield*/, dialog.create(dialogOptions)];
                case 1:
                    result = _a.sent();
                    if (result === "T") {
                        return [2 /*return*/, (0, exports.executeAssignNewEDocumentNumber)(transactionId, seriesId, currentNumber, transactionType)];
                    }
                    else {
                        Promise.resolve(null);
                    }
                    return [2 /*return*/];
            }
        });
    }); };
    exports.assignNewEDocumentNumber = assignNewEDocumentNumber;
    var executeAssignNewEDocumentNumber = function (transactionId, seriesId, currentNumber, transactionType) {
        return new Promise(function (resolve) {
            BannerHandler_1.BannerHandler.getInstance().showBanner({
                type: message.Type.INFORMATION,
                title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_PROCESSING_BANNER_TITLE),
                message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_PROCESSING_BANNER_MSG)
            });
            var suiteletUrl = url.resolveScript({
                scriptId: "customscript_brl_ss_assign_new_number",
                deploymentId: "customdeploy_brl_ss_assign_new_number",
                returnExternalUrl: false
            });
            https.post
                .promise({
                body: JSON.stringify({
                    transactionId: transactionId,
                    seriesId: seriesId,
                    currentNumber: currentNumber,
                    transactionType: transactionType
                }),
                url: suiteletUrl
            })
                .then(function (_response) {
                BannerHandler_1.BannerHandler.getInstance().hideBanner();
                (0, exports.reloadTransactionAfterAssignNewNumber)(transactionType, transactionId);
                resolve();
            })
                .catch(function (reason) {
                BannerHandler_1.BannerHandler.getInstance().hideBanner();
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.ERROR,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_ERROR_BANNER_TITLE),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ASSIGN_NEW_NUMBER_ERROR_BANNER_MSG),
                    duration: 10000
                });
                log.error("Error occurred on Assign New Number", reason);
                // It's not necessary to reject the promise, the error handling is above (create a message and a log)
                resolve();
            });
        });
    };
    exports.executeAssignNewEDocumentNumber = executeAssignNewEDocumentNumber;
    var reloadPage = function () {
        //@ts-ignore
        window.location.reload();
    };
    exports.reloadPage = reloadPage;
    var reloadTransactionAfterAssignNewNumber = function (transactionType, transactionId) {
        var _a;
        var transactionUrl = url.resolveRecord({
            recordId: transactionId,
            recordType: transactionType,
            params: (_a = {},
                _a[constants_1.Constants.ASSIGN_NEW_NUMBER_PARAM_NAME] = constants_1.Constants.ASSIGN_NEW_NUMBER_PARAM_VALUE,
                _a)
        });
        //@ts-ignore
        window.location.href = transactionUrl;
    };
    exports.reloadTransactionAfterAssignNewNumber = reloadTransactionAfterAssignNewNumber;
    var isImportBillEditable = function (statusId) {
        var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(statusId);
        return eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted || eDocStatusScriptId == certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.Rejected;
    };
    exports.isImportBillEditable = isImportBillEditable;
    var shouldOverrideInstallments = function (currentRecord) {
        var currentLine = currentRecord.getCurrentSublistIndex({ sublistId: installment_1.InstallmentsSublistId });
        var lineCount = currentRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Item });
        var expenseLineCount = currentRecord.getLineCount({ sublistId: transaction_1.TransactionSublists.Expense });
        return currentLine === 0 && (lineCount > 0 || expenseLineCount > 0);
    };
    exports.shouldOverrideInstallments = shouldOverrideInstallments;
    var evaluateBarCodeNumber = function (currentRecord) {
        var barCode = currentRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.BarCode });
        var paymentMethod = currentRecord.getValue({ fieldId: transaction_1.TransactionCnabPaymentFields.PaymentMethod });
        var currentPaymentMethod = (0, paymentMethodEntity_1.getPaymentMethodById)(paymentMethod);
        if ((0, exports.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.BankSlip, currentPaymentMethod) ||
            (0, exports.isPaymentMethodGivenType)(paymentMethod_1.BisPaymentMethods.BankSlip, currentPaymentMethod)) {
            return (0, barcodeNumberLib_1.isBarcodeNumberValid)(barCode);
        }
        if ((0, exports.isPaymentMethodGivenType)(paymentMethod_1.PaymentMethodEnum.TaxOrUtiliyBillWithBarcode, currentPaymentMethod)) {
            return (0, barcodeNumberLib_1.isBarcodeValidForTaxOrUtilityBill)(barCode);
        }
        return {
            valid: true
        };
    };
    exports.evaluateBarCodeNumber = evaluateBarCodeNumber;
    var changeCnab240AccountFieldsDisableStatus = function (currentRecord, options) {
        for (var _i = 0, _a = options.fields; _i < _a.length; _i++) {
            var field = _a[_i];
            var fieldData = currentRecord.getField({ fieldId: field });
            if (!fieldData)
                continue;
            fieldData.isDisabled = options.isDisabled;
            if (options.mandatories) {
                fieldData.isMandatory = !options.isDisabled && options.mandatories.indexOf(field) > -1;
            }
            if (options.isDisabled || options.clearFields) {
                currentRecord.setValue({ fieldId: field, value: "" });
            }
        }
    };
    exports.changeCnab240AccountFieldsDisableStatus = changeCnab240AccountFieldsDisableStatus;
    var handleCnab240AccountFieldsStatus = function (currentRecord, cnab240FieldsData) {
        var typeOfPaymentInformationId = currentRecord.getValue({ fieldId: cnab240FieldsData.typeOfPaymentInformation });
        if (typeOfPaymentInformationId) {
            var isBankAccount = (0, typeOfPaymentInformationEntity_1.isBankAccountTypeOfPaymentInformation)(typeOfPaymentInformationId);
            (0, exports.changeCnab240AccountFieldsDisableStatus)(currentRecord, {
                fields: cnab240FieldsData.pixFields,
                mandatories: cnab240FieldsData.mandatoryFields,
                isDisabled: isBankAccount
            });
            (0, exports.changeCnab240AccountFieldsDisableStatus)(currentRecord, {
                fields: cnab240FieldsData.accountFields,
                mandatories: cnab240FieldsData.mandatoryFields,
                isDisabled: !isBankAccount
            });
        }
        else {
            (0, exports.changeCnab240AccountFieldsDisableStatus)(currentRecord, {
                fields: cnab240FieldsData.pixFields.concat(cnab240FieldsData.accountFields),
                isDisabled: false,
                clearFields: true
            });
        }
    };
    exports.handleCnab240AccountFieldsStatus = handleCnab240AccountFieldsStatus;
    var validatePostIncomingEDocumentFields = function (context) {
        var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        if (!isPostIncomingEDocument) {
            return true;
        }
        var mandatoryFields = [
            transaction_1.TransactionCustpageFields.AccessKey,
            transaction_1.TransactionCustpageFields.CertifiedDocumentNumber,
            transaction_1.TransactionCustpageFields.EDocumentModel,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming,
            transaction_1.TransactionCustpageFields.CertificationDate
        ];
        var fieldsWithoutValue = (0, transactionLib_1.getFieldLabelsFromFieldsWithoutValue)(context.currentRecord, mandatoryFields);
        if (fieldsWithoutValue.length > 0) {
            //@ts-ignore
            alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.MANDATORY_FIELDS_ARE_REQUIRED, [fieldsWithoutValue.join(", ")]));
            return false;
        }
        return true;
    };
    exports.validatePostIncomingEDocumentFields = validatePostIncomingEDocumentFields;
    var postIncomingEDocumentFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionFields.PostIncomingEDocument) {
            (0, exports.handlePostIncomingEDocumentFields)(context);
            var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
            if (isPostIncomingEDocument) {
                (0, exports.clearEIFields)(context);
            }
            else {
                var certifiedStatusId = new dao_1.CustomListWrapper(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusListId).getCustomListOptionId(certifiedEDocumentStatusEnum_1.CertifiedEDocumentStatusEnum.NotStarted);
                context.currentRecord.setValue({
                    fieldId: transaction_1.TransactionFields.EDocumentReturnMessage,
                    value: (0, translator_1.translate)(translationKeys_1.TranslationKeys.ECS_CERT_MONITOR_NOT_STARTED_RET_MSG)
                });
                context.currentRecord.setValue({ fieldId: transaction_1.TransactionFields.EDocumentStatus, value: certifiedStatusId });
            }
            (0, exports.clearPostIncomingEDocumentFields)(context);
        }
    };
    exports.postIncomingEDocumentFieldChanged = postIncomingEDocumentFieldChanged;
    var setupPostIncomingEDocumentFields = function (context) {
        (0, exports.handlePostIncomingEDocumentFields)(context);
    };
    exports.setupPostIncomingEDocumentFields = setupPostIncomingEDocumentFields;
    var formatDateFunction = function (date) {
        return format.parse({
            value: date,
            type: format.Type.DATE
        });
    };
    exports.formatDateFunction = formatDateFunction;
    var setPostIncomingEDocumentRecordValues = function (currentRecord) {
        var isPostIncomingEDocument = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        var seriesCustPage = isPostIncomingEDocument
            ? transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming
            : transaction_1.TransactionCustpageFields.CertifiedDocumentSeries;
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, seriesCustPage, transaction_1.TransactionFields.CertifiedDocumentSeries);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.AccessKey, transaction_1.TransactionFields.AccessKey);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.EDocumentModel, transaction_1.TransactionFields.EDocumentModel);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnotherText)(currentRecord, transaction_1.TransactionCustpageFields.CertifiedDocumentNumber, transaction_1.TransactionFields.CertifiedDocumentNumber);
        (0, fieldUtilsLib_1.copyValueFromOneFieldToAnother)(currentRecord, transaction_1.TransactionCustpageFields.CertificationDate, transaction_1.TransactionFields.CertificationDate, false, exports.formatDateFunction);
    };
    exports.setPostIncomingEDocumentRecordValues = setPostIncomingEDocumentRecordValues;
    var handlePostIncomingEDocumentFields = function (context) {
        var isPostIncomingEDocument = context.currentRecord.getValue({ fieldId: transaction_1.TransactionFields.PostIncomingEDocument });
        var postIncomingEDocumentMandatoryFields = [
            transaction_1.TransactionCustpageFields.AccessKey,
            transaction_1.TransactionCustpageFields.CertifiedDocumentNumber,
            transaction_1.TransactionCustpageFields.EDocumentModel,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming,
            transaction_1.TransactionCustpageFields.CertificationDate
        ];
        (0, exports.setFieldsDisabledAndMandatory)(context, postIncomingEDocumentMandatoryFields, !isPostIncomingEDocument, isPostIncomingEDocument);
        (0, exports.setFieldsDisabledAndMandatory)(context, [transaction_1.TransactionCustpageFields.CertifiedDocumentSeries], isPostIncomingEDocument, !isPostIncomingEDocument);
        (0, exports.setFieldsDisabledAndMandatory)(context, [transaction_1.TransactionFields.ReferencedElectronicInvoice], isPostIncomingEDocument, false);
    };
    exports.handlePostIncomingEDocumentFields = handlePostIncomingEDocumentFields;
    var setFieldsDisabledAndMandatory = function (context, fields, isDisabled, isMandatory) {
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            var fieldObject = context.currentRecord.getField({ fieldId: field });
            if (fieldObject) {
                fieldObject.isDisabled = isDisabled;
                fieldObject.isMandatory = isMandatory;
            }
        }
    };
    exports.setFieldsDisabledAndMandatory = setFieldsDisabledAndMandatory;
    var clearEIFields = function (context) {
        (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [transaction_1.TransactionEIFields.Template, transaction_1.TransactionEIFields.SendingMethod]);
    };
    exports.clearEIFields = clearEIFields;
    var clearPostIncomingEDocumentFields = function (context) {
        (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, [
            transaction_1.TransactionCustpageFields.AccessKey,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeriesPostIncoming,
            transaction_1.TransactionCustpageFields.CertifiedDocumentSeries,
            transaction_1.TransactionCustpageFields.CertifiedDocumentNumber,
            transaction_1.TransactionCustpageFields.EDocumentModel,
            transaction_1.TransactionCustpageFields.CertificationDate,
            transaction_1.TransactionFields.ReferencedElectronicInvoice
        ]);
    };
    exports.clearPostIncomingEDocumentFields = clearPostIncomingEDocumentFields;
    var setDefaultCfopForResaleInCurrentBillables = function (sublistId, currentRecord, line) {
        var transactionType = currentRecord.type;
        var entityId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Entity });
        var subsidiaryId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.Subsidiary });
        var transactionNatureId = currentRecord.getValue({ fieldId: transaction_1.TransactionFields.TransactionNature });
        if (entityId && subsidiaryId && transactionNatureId) {
            var cfopSuggestionTransactionData_3 = (0, cfopDeterminationRuleEntity_1.getCfopSuggestionTransactionData)(subsidiaryId, entityId, transactionNatureId, transactionType);
            var defaultItemCFOP = (0, exports.getCfopCache)().get({
                key: "".concat(transactionType, "_").concat(entityId, "_").concat(subsidiaryId, "_").concat(transactionNatureId),
                loader: function () { return (0, transactionLib_1.getDefaultItemCfop)(cfopSuggestionTransactionData_3.transactionAddress); }
            });
            if (defaultItemCFOP) {
                currentRecord.selectLine({ sublistId: sublistId, line: line });
                currentRecord.setCurrentSublistValue({
                    sublistId: sublistId,
                    fieldId: (0, transactionLib_1.getBillableCustpageFieldIdMapping)(sublistId),
                    value: defaultItemCFOP,
                    ignoreFieldChange: false
                });
                currentRecord.commitLine({ sublistId: sublistId });
            }
        }
    };
    exports.setDefaultCfopForResaleInCurrentBillables = setDefaultCfopForResaleInCurrentBillables;
    var filterOrResetTransactionNature = function (currentRecord, transactionNatures, isPageInit) {
        if (isPageInit === void 0) { isPageInit = false; }
        var eDocumentCategoryId = currentRecord.getValue(transaction_1.TransactionCustpageFields.EDocumentCategory);
        (0, exports.filterTransactionNatureListByEDocumentCategory)(eDocumentCategoryId, currentRecord, transactionNatures, isPageInit);
        if (!eDocumentCategoryId) {
            (0, fieldUtilsLib_1.setFieldsBlank)(currentRecord, [transaction_1.TransactionCustpageFields.TransactionNature]);
        }
    };
    exports.filterOrResetTransactionNature = filterOrResetTransactionNature;
    var setNullCfopWhenEntityChanged = function (currentRecord) {
        var lineCount = currentRecord.getLineCount({ sublistId: transaction_1.TransactionItemFields.Item });
        for (var line = 0; line < lineCount; line++) {
            if (shouldClearItemCFOP(currentRecord, line)) {
                currentRecord.selectLine({ sublistId: transaction_1.TransactionItemFields.Item, line: line });
                currentRecord.setCurrentSublistValue({
                    sublistId: transaction_1.TransactionItemFields.Item,
                    fieldId: transaction_1.TransactionItemFields.CFOP,
                    value: null
                });
                currentRecord.commitLine({ sublistId: transaction_1.TransactionItemFields.Item });
            }
        }
    };
    exports.setNullCfopWhenEntityChanged = setNullCfopWhenEntityChanged;
    var showEditingWarning = function (eDocStatus, transactionType) {
        if (eDocStatus && !(0, exports.isTransactionEditable)(eDocStatus)) {
            var transactionName = (0, transactionLib_1.getTransactionTypeDescription)(transactionType);
            var eDocStatusScriptId = (0, certifiedEDocumentStatusEnum_1.getEDocumentStatusOptionScriptId)(eDocStatus);
            var transactionStatusName = (0, certifiedEDocumentStatusEnum_1.getCertifiedEDocumentStatusDescriptionMap)()[eDocStatusScriptId];
            if ((0, transactionLib_1.canHaveCorrectionLetter)(eDocStatusScriptId, transactionType)) {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.WARNING,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_WARN_TITLE, [transactionName]),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_CORRECTION_LETTER_WARN_MSG)
                });
            }
            else {
                BannerHandler_1.BannerHandler.getInstance().showBanner({
                    type: message.Type.WARNING,
                    title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_WARN_TITLE, [transactionName]),
                    message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRANSACTION_NOT_EDITABLE_WARN_MSG, [transactionStatusName.toLowerCase()])
                });
            }
        }
    };
    exports.showEditingWarning = showEditingWarning;
    var clearTermField = function (currentRecord) {
        currentRecord.setValue({
            fieldId: transaction_1.TransactionFields.Terms,
            value: ""
        });
    };
    exports.clearTermField = clearTermField;
    var itemRateOrAmountFieldChanged = function (context) {
        if (context.sublistId === transaction_1.TransactionSublists.Item &&
            (context.fieldId === transaction_1.TransactionItemFields.Amount || context.fieldId === transaction_1.TransactionItemFields.Rate || context.fieldId === transaction_1.TransactionItemFields.Item)) {
            if (context.currentRecord.getCurrentSublistValue({
                sublistId: transaction_1.TransactionItemFields.Item,
                fieldId: transaction_1.TransactionItemFields.Item
            })) {
                (0, exports.setCurrentItemCfop)(context.currentRecord, context.fieldId);
            }
        }
    };
    exports.itemRateOrAmountFieldChanged = itemRateOrAmountFieldChanged;
    var locationFieldChanged = function (context) {
        var amountValue = context.currentRecord.getCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Amount
        });
        if (context.sublistId === transaction_1.TransactionSublists.Item && context.fieldId === transaction_1.TransactionItemFields.Location && amountValue) {
            (0, exports.setCurrentItemCfop)(context.currentRecord, context.fieldId);
        }
    };
    exports.locationFieldChanged = locationFieldChanged;
    var postGnreRequest = function (transactionId, subsidiaryId, transactionType, resolve, reject) {
        var processingMessage = {
            type: message.Type.INFORMATION,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_GENERATING_BANNER_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_GENERATING_BANNER_MSG),
            duration: 10000
        };
        var successMessage = {
            type: message.Type.CONFIRMATION,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_SUCCESS_BANNER_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_SUCCESS_BANNER_MSG),
            duration: 10000
        };
        BannerHandler_1.BannerHandler.getInstance().showBanner(processingMessage);
        var suiteletUrl = url.resolveScript({
            scriptId: "customscript_brl_ss_transaction_gnre",
            deploymentId: "customdeploy_brl_ss_transaction_gnre",
            returnExternalUrl: false
        });
        return https.post
            .promise({
            body: JSON.stringify({
                sourceTransactionId: transactionId,
                targetRecordType: transaction_1.TransactionGnreRecordType,
                subsidiaryId: subsidiaryId,
                transactionType: transactionType
            }),
            url: suiteletUrl
        })
            .then(function (response) {
            var responseBody = JSON.parse(response.body);
            if (responseBody.success) {
                BannerHandler_1.BannerHandler.getInstance().showBanner(successMessage);
                setTimeout(function () {
                    (0, exports.reloadPage)();
                }, 10000);
                resolve();
            }
            else {
                BannerHandler_1.BannerHandler.getInstance().showBanner((0, exports.createGnreErrorMessage)(responseBody.message));
                reject();
            }
        })
            .catch(function (reason) {
            BannerHandler_1.BannerHandler.getInstance().showBanner((0, exports.createGnreErrorMessage)(reason));
            log.error("Error occurred on Transaction GNRE generation", reason);
            reject();
        });
    };
    exports.postGnreRequest = postGnreRequest;
    var createGnreErrorMessage = function (errorReason) {
        return {
            type: message.Type.ERROR,
            title: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_ERROR_BANNER_TITLE),
            message: (0, translator_1.translate)(translationKeys_1.TranslationKeys.GENERATE_GNRE_ERROR_BANNER_MSG, [errorReason])
        };
    };
    exports.createGnreErrorMessage = createGnreErrorMessage;
    var getCfopCodeByCfopIdWithSuitelet = function (cfopId) {
        if (!cfopId)
            return null;
        return getCfopCodeByCfopIdWithSuiteletCache.get({
            key: cfopId.toString(),
            loader: function () {
                var _a;
                var cfop = https.post({
                    body: JSON.stringify({ id: cfopId }),
                    url: url.resolveScript({
                        scriptId: SS_CFOP_SCRIPT_ID,
                        deploymentId: SS_CFOP_DEPLOY_ID
                    })
                });
                return (_a = JSON.parse(cfop.body)) === null || _a === void 0 ? void 0 : _a.code;
            }
        });
    };
    exports.getCfopCodeByCfopIdWithSuitelet = getCfopCodeByCfopIdWithSuitelet;
    function validateLineItemOriginField(context) {
        if (context.sublistId === transaction_1.TransactionSublists.Item) {
            var itemOriginCode = context.currentRecord.getCurrentSublistText({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.OriginCode
            });
            if (itemOriginCode && itemOrigin_1.ItemOriginCodes.indexOf(itemOriginCode.trim()) === -1) {
                //@ts-ignore
                alert((0, translator_1.translate)(translationKeys_1.TranslationKeys.INVALID_ORIGIN_CODE, [itemOriginCode]));
                return false;
            }
        }
        return true;
    }
    exports.validateLineItemOriginField = validateLineItemOriginField;
    var setOriginCode = function (record) {
        var itemId = record.getCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.Item
        });
        var itemElement = (0, itemEntity_1.getGoodsItemByInternalId)(itemId);
        if (!itemElement) {
            return;
        }
        var originCode;
        if (runtime_1.Runtime.isNumberedInventoryManagementEnabled() &&
            (0, itemEntity_1.hasInventoryDetail)(itemElement) &&
            record.hasCurrentSublistSubrecord({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.InventoryDetail
            })) {
            var inventoryDetailSubrecord = record.getCurrentSublistSubrecord({
                sublistId: transaction_1.TransactionSublists.Item,
                fieldId: transaction_1.TransactionItemFields.InventoryDetail
            });
            originCode = (0, transactionLib_1.getOriginCodeIdFromInventoryDetail)(inventoryDetailSubrecord);
        }
        record.setCurrentSublistValue({
            sublistId: transaction_1.TransactionSublists.Item,
            fieldId: transaction_1.TransactionItemFields.OriginCode,
            value: (0, itemOriginEntity_1.getCodeFromItemOriginById)(originCode || itemElement.origin),
            ignoreFieldChange: true
        });
    };
    exports.setOriginCode = setOriginCode;
    var getAllActiveTransactionNatures = function (transactionNatures, currentRecord) {
        var selectedTransactionNature = currentRecord.getValue({
            fieldId: transaction_1.TransactionCustpageFields.TransactionNature
        });
        return (0, transactionNatureEntity_1.getTransactionNatures)(transactionNatures, selectedTransactionNature);
    };
    exports.getAllActiveTransactionNatures = getAllActiveTransactionNatures;
    function hasInvalidPaymentMethodForCNAB(currentRecord, hasBis, line) {
        return isCNABIntegration(currentRecord) && hasBisPaymentMethod(currentRecord, hasBis, line);
    }
    exports.hasInvalidPaymentMethodForCNAB = hasInvalidPaymentMethodForCNAB;
    function hasInvalidPaymentMethodForBIS(currentRecord, hasBis, line) {
        return isBisIntegration(currentRecord, hasBis) && !hasBisPaymentMethod(currentRecord, hasBis, line);
    }
    exports.hasInvalidPaymentMethodForBIS = hasInvalidPaymentMethodForBIS;
    function isBisIntegration(currentRecord, hasBis) {
        return hasBis && !!currentRecord.getValue({ fieldId: transaction_1.TransactionFields.BisBankAccount });
    }
    function isCNABIntegration(currentRecord) {
        return !!currentRecord.getValue({ fieldId: transaction_1.TransactionFields.BankingInformation });
    }
    function hasBisPaymentMethod(currentRecord, hasBis, line) {
        if (!hasBis) {
            return false;
        }
        var bisPaymentMethods = [paymentMethod_1.BisPaymentMethods.BankSlip, paymentMethod_1.BisPaymentMethods.Pix];
        var paymentMethodsExternalIdMap = (0, paymentMethodEntity_1.getPaymentMethodsExternalIdMap)();
        var paymentMethodId = line >= 0
            ? currentRecord.getSublistValue({
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                sublistId: installment_1.InstallmentRecordType,
                line: line
            })
            : currentRecord.getCurrentSublistValue({
                fieldId: installment_1.InstallmentFields.PaymentMethod,
                sublistId: installment_1.InstallmentRecordType
            });
        return bisPaymentMethods.indexOf(paymentMethodsExternalIdMap[paymentMethodId]) > -1;
    }
    exports.hasBisPaymentMethod = hasBisPaymentMethod;
    function decodeSuiteScriptErrorMessage(suiteScriptError) {
        suiteScriptError.message = suiteScriptError.message
            .replace(/&#34;|&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&nbsp;/g, " ");
        return suiteScriptError;
    }
    exports.decodeSuiteScriptErrorMessage = decodeSuiteScriptErrorMessage;
});
