/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/error", "N/log", "../const/constants", "../const/translationKeys", "../dao/parameterTypeAliasMappingDAO", "../translator/translator", "./eDocumentCategoryEntity", "./transactionEntity"], function (require, exports, error, log, constants_1, translationKeys_1, parameterTypeAliasMappingDAO_1, translator_1, eDocumentCategoryEntity_1, transactionEntity_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateMissingTaxTypes = exports.getParametersFromTaxLineInfo = exports.filterParameterAliasMappings = exports.getParameterAliasMappingValue = exports.getItemLinesByParameterMapping = exports.fillParameterMappingWithLineInformation = exports.getTaxCodeIdsFromLineInformation = exports.getParameterTypeAliasMapping = exports.getParameterTypeAliasMappingByTransactionId = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var WILDCARD_CHARACTER = "*";
    /**
     * Queries for the parameter type alias mappings that are related to the returned tax codes, returns null if transaction category is SERVICE
     * @param {number} transactionId - Transaction Id number
     * @param {AdditionalTaxDetails} additionalTaxDetails - Additional tax details data
     * @returns {ParameterTypeAliasMapping[]} Parameter type alias mapping
     */
    var getParameterTypeAliasMappingByTransactionId = function (transactionId, additionalTaxDetails) {
        var statusAndCategory = (0, transactionEntity_1.getEDocumentStatusAndCategory)(transactionId);
        if ((0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(statusAndCategory.categoryId)) {
            return null;
        }
        return (0, exports.getParameterTypeAliasMapping)(additionalTaxDetails);
    };
    exports.getParameterTypeAliasMappingByTransactionId = getParameterTypeAliasMappingByTransactionId;
    /**
     * Queries for the parameter type alias mappings that are related to the returned tax codes
     * @param {AdditionalTaxDetails} additionalTaxDetails - Additional tax details data
     * @returns {ParameterTypeAliasMapping[]} Parameter type alias mapping
     */
    var getParameterTypeAliasMapping = function (additionalTaxDetails) {
        if (additionalTaxDetails) {
            var taxCodeIds = (0, exports.getTaxCodeIdsFromLineInformation)(additionalTaxDetails.lines);
            if (taxCodeIds.length > 0) {
                var parameterMapping = (0, parameterTypeAliasMappingDAO_1.queryParameterTypeAliasMappingByTaxCodes)(taxCodeIds);
                var taxesLinesInformation_1 = [];
                additionalTaxDetails.lines.forEach(function (lineInfo) {
                    taxesLinesInformation_1 = taxesLinesInformation_1.concat(lineInfo.taxesLineInformation.filter(function (lineInformation) { return lineInformation.taxRateParameterType !== constants_1.Constants.TAX_DETAILS_PARAMETER_TYPE; }));
                });
                parameterMapping = (0, exports.filterParameterAliasMappings)(parameterMapping, taxesLinesInformation_1);
                return (0, exports.fillParameterMappingWithLineInformation)(parameterMapping, additionalTaxDetails.lines);
            }
        }
        return null;
    };
    exports.getParameterTypeAliasMapping = getParameterTypeAliasMapping;
    /**
     *  Given an array of AdditionalTaxDetailsLine, this function maps and returns an array of unrepeated tax codes ids
     */
    var getTaxCodeIdsFromLineInformation = function (taxDetailsLines) {
        var taxCodeIds = [];
        taxDetailsLines.forEach(function (taxDetailLine) {
            taxDetailLine.taxesLineInformation.forEach(function (lineInfo) {
                if (taxCodeIds.indexOf(lineInfo.taxCodeId) === -1) {
                    taxCodeIds.push(lineInfo.taxCodeId);
                }
            });
        });
        return taxCodeIds;
    };
    exports.getTaxCodeIdsFromLineInformation = getTaxCodeIdsFromLineInformation;
    /**
     * Fills a ParameterTypeAliasMapping array's item line array, according to the AdditionalTaxDetailsLines. Also sets the parameter mapping's value from the SLE returned data
     */
    var fillParameterMappingWithLineInformation = function (parameterMappings, additionalTaxDetailsLines) {
        if (parameterMappings && parameterMappings.length > 0) {
            additionalTaxDetailsLines.forEach(function (taxDetailLine) {
                taxDetailLine.taxesLineInformation.forEach(function (lineInfo) {
                    for (var _i = 0, parameterMappings_1 = parameterMappings; _i < parameterMappings_1.length; _i++) {
                        var parameter = parameterMappings_1[_i];
                        parameter.lines = (0, exports.getItemLinesByParameterMapping)(parameter, taxDetailLine);
                        parameter.value = (0, exports.getParameterAliasMappingValue)(parameter, lineInfo);
                    }
                });
            });
            return parameterMappings;
        }
    };
    exports.fillParameterMappingWithLineInformation = fillParameterMappingWithLineInformation;
    /**
     * Adds the additional tax details line to the parameter mapping lines list if it contains the parameter type of the current parameter mapping
     * @param {ParameterTypeAliasMapping} parameterMapping The parameter mapping
     * @param {AdditionalTaxDetailsLine} additionalTaxDetailLine The additional tax detail line
     * @returns {number[]} The line array with unrepeated values
     */
    var getItemLinesByParameterMapping = function (parameterMapping, additionalTaxDetailLine) {
        for (var _i = 0, _a = additionalTaxDetailLine.taxesLineInformation; _i < _a.length; _i++) {
            var lineInformation = _a[_i];
            if (parameterMapping.parameterType === lineInformation.taxRateParameterType) {
                if (!parameterMapping.lines.some(function (line) { return line === additionalTaxDetailLine.lineNumber; })) {
                    parameterMapping.lines.push(additionalTaxDetailLine.lineNumber);
                }
                break;
            }
        }
        return parameterMapping.lines;
    };
    exports.getItemLinesByParameterMapping = getItemLinesByParameterMapping;
    /**
     * Replaces a parameter mapping value if it's an asterisk if the Line Information Parameter Type and Tax Code matches the given parameter type alias mapping's
     */
    var getParameterAliasMappingValue = function (parameterMapping, lineInfo) {
        if (parameterMapping.parameterType == lineInfo.taxRateParameterType && parameterMapping.taxCode == lineInfo.taxCodeId) {
            if (parameterMapping.value == WILDCARD_CHARACTER) {
                return lineInfo.taxRateParameterValue;
            }
        }
        return parameterMapping.value;
    };
    exports.getParameterAliasMappingValue = getParameterAliasMappingValue;
    /**
     * Filters the parameter type alias mapping array by tax code and parameter type, depending on the SLE returned values. This removes parameters that won't be used in the datasource.
     */
    var filterParameterAliasMappings = function (parameterMappings, taxesLinesInformation) {
        var _a;
        var filteredParameters = [];
        var missingTaxCodes = [];
        for (var _i = 0, taxesLinesInformation_2 = taxesLinesInformation; _i < taxesLinesInformation_2.length; _i++) {
            var lineInfo = taxesLinesInformation_2[_i];
            var parameterFound = (0, exports.getParametersFromTaxLineInfo)(parameterMappings, lineInfo, filteredParameters);
            if (((_a = lineInfo.expenses) === null || _a === void 0 ? void 0 : _a.length) > 0) {
                parameterFound = true;
            }
            if (!parameterFound) {
                missingTaxCodes.push(lineInfo.taxCodeName);
            }
        }
        (0, exports.validateMissingTaxTypes)(missingTaxCodes);
        return filteredParameters;
    };
    exports.filterParameterAliasMappings = filterParameterAliasMappings;
    var getParametersFromTaxLineInfo = function (parameterMappings, lineInfo, filteredParameters) {
        var parameterFound = false;
        if (parameterMappings && parameterMappings.length > 0) {
            for (var _i = 0, parameterMappings_2 = parameterMappings; _i < parameterMappings_2.length; _i++) {
                var parameter = parameterMappings_2[_i];
                if (parameter.parameterType == lineInfo.taxRateParameterType && parameter.taxCode == lineInfo.taxCodeId) {
                    parameter.taxAmount = lineInfo.taxAmount;
                    parameter.taxBasis = lineInfo.taxBasis;
                    parameter.taxRate = lineInfo.taxRate;
                    filteredParameters.push(parameter);
                    parameterFound = true;
                }
            }
        }
        return parameterFound;
    };
    exports.getParametersFromTaxLineInfo = getParametersFromTaxLineInfo;
    var validateMissingTaxTypes = function (taxTypes) {
        if (taxTypes.length > 0) {
            var taxTypeString = taxTypes.join(", ");
            var errorTitle = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_PARAM_TYPE_ALIAS_MAPPING_NOT_FOUND_TITLE);
            var errorMessage = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_PARAM_TYPE_ALIAS_MAPPING_NOT_FOUND_MSG, [taxTypeString]);
            log.error(errorTitle, errorMessage);
            throw error.create({
                name: errorTitle,
                message: errorMessage,
                notifyOff: true
            });
        }
    };
    exports.validateMissingTaxTypes = validateMissingTaxTypes;
});
