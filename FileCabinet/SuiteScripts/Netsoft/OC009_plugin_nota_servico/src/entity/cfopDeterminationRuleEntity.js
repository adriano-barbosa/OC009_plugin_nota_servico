/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../dao/cfopDeterminationRuleDAO", "../dao/transactionDAO", "../error/customError", "../lib/clientCacheLib", "../lib/transactionLib", "../translator/translator", "../types/cfopDeterminationRule", "../types/icmsTaxPayerStatusForCfop", "../types/transaction", "./itemEntity", "./customerEntity", "N/log", "./vendorEntity"], function (require, exports, translationKeys_1, cfopDeterminationRuleDAO_1, transactionDAO_1, customError_1, clientCacheLib_1, transactionLib_1, translator_1, cfopDeterminationRule_1, icmsTaxPayerStatusForCfop_1, transaction_1, itemEntity_1, customerEntity_1, log, vendorEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sortFilteredCfopRulesDescByPriority = exports.getAdditionalCriteriaFieldsMapping = exports.hasAddittionalCriteriaToFilter = exports.filterCfopRulesAdditionalCriteria = exports.filterCfopDeterminationRules = exports.getCfopDeterminationRuleByTransactionNature = exports.getCfopSuggestionTransactionData = exports.getValidationErrorTitle = exports.validateCfopRuleVariables = exports.validateCfopRuleItems = exports.validateCfopRuleEntities = void 0;
    var cfopDeterminationRuleByTransactionNatureCache = new clientCacheLib_1.ClientCache();
    var getEntityAddressCache = new clientCacheLib_1.ClientCache();
    var validateCfopRuleEntities = function (cfopDeterminationRule) {
        if (cfopDeterminationRule.customers.length > 0 && cfopDeterminationRule.vendors.length > 0) {
            throw new customError_1.CustomError(cfopDeterminationRule_1.CfopDeterminationRuleErrors.EitherCustomerOrVendorCanBeEntered, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_EITHER_CUSTOMER_OR_VENDOR_ENTERED_ERROR_MSG));
        }
    };
    exports.validateCfopRuleEntities = validateCfopRuleEntities;
    var validateCfopRuleItems = function (cfopDeterminationRule) {
        if (cfopDeterminationRule.items.length > 0 && cfopDeterminationRule.itemCodes.length > 0) {
            throw new customError_1.CustomError(cfopDeterminationRule_1.CfopDeterminationRuleErrors.EitherItemOrItemCodeCanBeEntered, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_EITHER_ITEM_OR_ITEM_CODE_ENTERED_ERROR_MSG));
        }
    };
    exports.validateCfopRuleItems = validateCfopRuleItems;
    var validateCfopRuleVariables = function (cfopDeterminationRule) {
        var fieldsValues = [
            cfopDeterminationRule.customers,
            cfopDeterminationRule.vendors,
            cfopDeterminationRule.stateOfTheIssuer,
            cfopDeterminationRule.stateOfTheReceiver,
            cfopDeterminationRule.items,
            cfopDeterminationRule.itemCodes
        ];
        var fieldHasValue = false;
        for (var _i = 0, fieldsValues_1 = fieldsValues; _i < fieldsValues_1.length; _i++) {
            var fieldValue = fieldsValues_1[_i];
            if ((fieldValue && !Array.isArray(fieldValue)) || (Array.isArray(fieldValue) && fieldValue.length > 0)) {
                fieldHasValue = true;
                break;
            }
        }
        if (!fieldHasValue) {
            throw new customError_1.CustomError(cfopDeterminationRule_1.CfopDeterminationRuleErrors.CfopDeterminationRuleMissingInformation, (0, translator_1.translate)(translationKeys_1.TranslationKeys.CFOP_DET_RULE_MISSING_INFO_ERROR_MSG));
        }
    };
    exports.validateCfopRuleVariables = validateCfopRuleVariables;
    var getValidationErrorTitle = function (errorName) {
        var _a;
        var map = (_a = {},
            _a[cfopDeterminationRule_1.CfopDeterminationRuleErrors.EitherCustomerOrVendorCanBeEntered] = translationKeys_1.TranslationKeys.CFOP_DET_RULE_EITHER_CUSTOMER_OR_VENDOR_ENTERED_ERROR_TITLE,
            _a[cfopDeterminationRule_1.CfopDeterminationRuleErrors.EitherItemOrItemCodeCanBeEntered] = translationKeys_1.TranslationKeys.CFOP_DET_RULE_EITHER_ITEM_OR_ITEM_CODE_ENTERED_ERROR_TITLE,
            _a[cfopDeterminationRule_1.CfopDeterminationRuleErrors.CfopDeterminationRuleMissingInformation] = translationKeys_1.TranslationKeys.CFOP_DET_RULE_MISSING_INFO_ERROR_TITLE,
            _a);
        return map[errorName];
    };
    exports.getValidationErrorTitle = getValidationErrorTitle;
    function getCfopSuggestionTransactionData(subsidiaryId, entityId, transactionNatureId, transactionType) {
        return getEntityAddressCache.get({
            key: "".concat(subsidiaryId, "_").concat(entityId, "_").concat(transactionNatureId),
            loader: function () { return (0, transactionDAO_1.queryCfopSuggestionTransactionData)(subsidiaryId, entityId, transactionNatureId, transactionType); }
        });
    }
    exports.getCfopSuggestionTransactionData = getCfopSuggestionTransactionData;
    var getCfopDeterminationRuleByTransactionNature = function (transactioNatureId) {
        return cfopDeterminationRuleByTransactionNatureCache.get({
            key: transactioNatureId.toString(),
            loader: function () { return (0, cfopDeterminationRuleDAO_1.queryCfopDeterminationRuleByTransactionNature)(transactioNatureId); }
        });
    };
    exports.getCfopDeterminationRuleByTransactionNature = getCfopDeterminationRuleByTransactionNature;
    function filterCfopDeterminationRules(record, cfopSuggestionTransactionData, itemDataMapping, currentItemId) {
        try {
            var filteredCfopRules = [];
            var transactionNatureId = record.getValue({ fieldId: transaction_1.TransactionFields.TransactionNature });
            var cfopRules = (0, exports.getCfopDeterminationRuleByTransactionNature)(transactionNatureId);
            if (cfopRules.length === 0) {
                return filteredCfopRules;
            }
            var entityId_1 = Number(record.getValue({ fieldId: transaction_1.TransactionFields.Entity }));
            var transactionDirection = (0, transactionLib_1.getTransactionDirection)(record.type);
            var stateTaxRegistration = cfopSuggestionTransactionData.stateTaxRegistration, transactionAddress = cfopSuggestionTransactionData.transactionAddress;
            var _a = getIssuerReceiverState(transactionDirection, transactionAddress), issuerState_1 = _a.issuerState, receiverState_1 = _a.receiverState;
            var entityIcmsTaxPayerStatus_1 = getEntityIcmsTaxPayerStatus(stateTaxRegistration);
            filteredCfopRules = cfopRules.filter(function (rule) {
                return (hasValidEntity(rule.entities, entityId_1) &&
                    hasValidState(rule.stateOfTheIssuer, issuerState_1) &&
                    hasValidState(rule.stateOfTheReceiver, receiverState_1) &&
                    hasValidIcmsTaxPayerStatus(rule.icmsTaxPayerStatusScriptId, entityIcmsTaxPayerStatus_1) &&
                    hasValidItem(currentItemId, rule.items) &&
                    hasValidItemCode(itemDataMapping[currentItemId].itemCode, rule.itemCodes));
            });
            filteredCfopRules = filterCfopRulesAdditionalCriteria(record, filteredCfopRules, itemDataMapping, currentItemId, transactionDirection);
            return sortFilteredCfopRulesDescByPriority(filteredCfopRules);
        }
        catch (error) {
            log.error("Error occurred on CFOP Determination Rules filter", error);
            return [];
        }
    }
    exports.filterCfopDeterminationRules = filterCfopDeterminationRules;
    function hasValidEntity(entities, entityId) {
        return entities.length === 0 || entities.includes(entityId);
    }
    function hasValidState(ruleSate, transactionState) {
        return !ruleSate || ruleSate === transactionState;
    }
    function hasValidIcmsTaxPayerStatus(icmsTaxPayerStatusScriptId, entityIcmsTaxPayerStatus) {
        return (!icmsTaxPayerStatusScriptId ||
            icmsTaxPayerStatusScriptId === icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopValues.TaxpayersAndNonTaxpayers ||
            icmsTaxPayerStatusScriptId === entityIcmsTaxPayerStatus);
    }
    function hasValidItem(itemId, items) {
        return items.length === 0 || items.includes(itemId);
    }
    function hasValidItemCode(itemCodeId, itemCodes) {
        return itemCodes.length === 0 || itemCodes.includes(itemCodeId);
    }
    function filterCfopRulesAdditionalCriteria(record, cfopRules, itemDataMapping, currentItemId, transactionDirection) {
        if (cfopRules.length === 0) {
            return [];
        }
        var entityId = Number(record.getValue({ fieldId: transaction_1.TransactionFields.Entity }));
        var additionalCriteriaFieldsMapping = getAdditionalCriteriaFieldsMapping(cfopRules);
        if (hasAddittionalCriteriaToFilter(additionalCriteriaFieldsMapping)) {
            var itemIds = Object.keys(itemDataMapping);
            var additionalCriteriaFieldsValues_1 = getAdditionalCriteriaValues(additionalCriteriaFieldsMapping, itemIds, transactionDirection, entityId, record);
            return cfopRules.filter(function (cfopRule) {
                var additionalCriteria = cfopRule.additionalCriteria;
                if (additionalCriteria.length === 0) {
                    return true;
                }
                return additionalCriteria.every(function (criteria) {
                    var customFieldSource = criteria.customFieldSource, customFieldId = criteria.customFieldId, customFieldValue = criteria.customFieldValue;
                    if (customFieldSource === cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item) {
                        return customFieldValue == additionalCriteriaFieldsValues_1[customFieldSource][currentItemId][customFieldId];
                    }
                    return customFieldValue == additionalCriteriaFieldsValues_1[customFieldSource][customFieldId];
                });
            });
        }
        return cfopRules;
    }
    exports.filterCfopRulesAdditionalCriteria = filterCfopRulesAdditionalCriteria;
    function getIssuerReceiverState(transactionDirection, transactionAddress) {
        if (transactionDirection === transaction_1.TransactionDirection.Outgoing) {
            return {
                issuerState: transactionAddress.subsidiaryState,
                receiverState: transactionAddress.entityState
            };
        }
        return {
            issuerState: transactionAddress.entityState,
            receiverState: transactionAddress.subsidiaryState
        };
    }
    function getEntityIcmsTaxPayerStatus(stateTaxRegistration) {
        return stateTaxRegistration ? icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopValues.Taxpayers : icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopValues.NonTaxpayers;
    }
    function hasAddittionalCriteriaToFilter(additionalCriteriaFieldsMapping) {
        return (additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity].length > 0 ||
            additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item].length > 0 ||
            additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.TransactionBody].length > 0);
    }
    exports.hasAddittionalCriteriaToFilter = hasAddittionalCriteriaToFilter;
    function getAdditionalCriteriaFieldsMapping(filteredCfopRules) {
        var _a;
        var additionalCriteriaFieldsMapping = (_a = {},
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity] = [],
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item] = [],
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.TransactionBody] = [],
            _a);
        for (var _i = 0, filteredCfopRules_1 = filteredCfopRules; _i < filteredCfopRules_1.length; _i++) {
            var filteredCfopRule = filteredCfopRules_1[_i];
            for (var _b = 0, _c = filteredCfopRule.additionalCriteria; _b < _c.length; _b++) {
                var additionalCriteria = _c[_b];
                var customFieldId = additionalCriteria.customFieldId, customFieldSource = additionalCriteria.customFieldSource;
                if (!additionalCriteriaFieldsMapping[customFieldSource].includes(customFieldId)) {
                    additionalCriteriaFieldsMapping[customFieldSource].push(customFieldId);
                }
            }
        }
        return additionalCriteriaFieldsMapping;
    }
    exports.getAdditionalCriteriaFieldsMapping = getAdditionalCriteriaFieldsMapping;
    function getAdditionalCriteriaValues(additionalCriteriaFieldsMapping, itemIds, transactionDirection, entityId, record) {
        var _a;
        return _a = {},
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity] = transactionDirection === transaction_1.TransactionDirection.Outgoing
                ? (0, customerEntity_1.getCustomerAdditionalFields)(additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity], entityId)
                : (0, vendorEntity_1.getVendorAdditionalFields)(additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity], entityId),
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item] = (0, itemEntity_1.getItemAdditionalFields)(additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item], itemIds),
            _a[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.TransactionBody] = getTransactionBodyFieldValues(additionalCriteriaFieldsMapping[cfopDeterminationRule_1.CfopAdditionalCriteriaSource.TransactionBody], record),
            _a;
    }
    function getTransactionBodyFieldValues(fieldIds, record) {
        var fieldValues = {};
        for (var _i = 0, fieldIds_1 = fieldIds; _i < fieldIds_1.length; _i++) {
            var fieldId = fieldIds_1[_i];
            fieldValues[fieldId] = record.getValue({ fieldId: fieldId });
        }
        return fieldValues;
    }
    function sortFilteredCfopRulesDescByPriority(cfopRules) {
        return cfopRules.sort(function (a, b) {
            if (a.priority < b.priority)
                return 1;
            if (a.priority > b.priority)
                return -1;
            return 0;
        });
    }
    exports.sortFilteredCfopRulesDescByPriority = sortFilteredCfopRulesDescByPriority;
});
