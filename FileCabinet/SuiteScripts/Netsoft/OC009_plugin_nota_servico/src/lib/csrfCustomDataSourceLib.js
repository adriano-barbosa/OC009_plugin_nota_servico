/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 */
define(["require", "exports", "./sleAPILib", "./customDataSourceDataLib", "../entity/parameterTypeAliasMappingEntity", "./roundingLib", "./arrayLib"], function (require, exports, sleAPILib_1, customDataSourceDataLib_1, parameterTypeAliasMappingEntity_1, roundingLib_1, arrayLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.summarizeCsrfTaxes = exports.splitCsrfAdditionalTaxDetails = void 0;
    function splitCsrfAdditionalTaxDetails(items, additionalTaxDetails) {
        var parametersAliasArray = [];
        if (items && hasCsrfTax(additionalTaxDetails)) {
            var parameters_1 = (0, parameterTypeAliasMappingEntity_1.getParameterTypeAliasMapping)(additionalTaxDetails);
            items.forEach(function (item) {
                additionalTaxDetails.lines
                    .filter(function (taxDetailLine) { return taxDetailLine.lineNumber == item.line; })
                    .forEach(function (taxDetailLine) {
                    var splitedParametersAlias = addSplittedItemTax(taxDetailLine, parameters_1, item);
                    (0, arrayLib_1.mergeStringArrays)(splitedParametersAlias, parametersAliasArray);
                });
            });
        }
        return parametersAliasArray;
    }
    exports.splitCsrfAdditionalTaxDetails = splitCsrfAdditionalTaxDetails;
    function summarizeCsrfTaxes(items, taxSummary, parametersAliases) {
        if (items && parametersAliases && parametersAliases.length > 0) {
            items.forEach(function (item) {
                parametersAliases.forEach(function (alias) {
                    if (taxSummary.hasOwnProperty(alias)) {
                        taxSummary[alias].totalAmount = (0, roundingLib_1.sum)(taxSummary[alias].totalAmount, item.tax[alias].taxAmount);
                        taxSummary[alias].taxBasis = (0, roundingLib_1.sum)(taxSummary[alias].taxBasis, item.tax[alias].taxBasis);
                    }
                    else {
                        taxSummary[alias] = {
                            totalAmount: item.tax[alias].taxAmount,
                            taxRate: item.tax[alias].taxRate,
                            isWithHolding: item.tax[alias].isWithHolding,
                            taxBasis: item.tax[alias].taxBasis
                        };
                    }
                });
            });
        }
    }
    exports.summarizeCsrfTaxes = summarizeCsrfTaxes;
    function hasCsrfTax(additionalTaxDetails) {
        var result = false;
        if (additionalTaxDetails && additionalTaxDetails.lines.length > 0) {
            result = additionalTaxDetails.lines.some(function (item) { return item.taxesLineInformation.some(function (t) { return t.taxCodeName == sleAPILib_1.TAX_CODES.CSRF_RETIDO_BR; }); });
        }
        return result;
    }
    function addSplittedItemTax(taxDetailLine, parameters, item) {
        var splitParameterAlias = [];
        var additionalFilter = taxDetailLine.taxesLineInformation.filter(function (taxLine) { return taxLine.taxCodeName == sleAPILib_1.TAX_CODES.CSRF_RETIDO_BR; });
        if (additionalFilter && additionalFilter.length > 0) {
            additionalFilter.forEach(function (taxLine) {
                var taxAlias = addItemTax(parameters, taxLine, item);
                if (taxAlias) {
                    splitParameterAlias.push(taxAlias);
                }
            });
        }
        return splitParameterAlias;
    }
    function filterParameterTypeAliasMap(parameters, taxLine) {
        return parameters.filter(function (p) { return p.taxCode == taxLine.taxCodeId && p.parameterType == taxLine.taxRateParameterType; });
    }
    function addItemTax(parameters, taxLine, item) {
        var parameterTypeAliasMap = filterParameterTypeAliasMap(parameters, taxLine);
        if (parameterTypeAliasMap && parameterTypeAliasMap.length > 0 && parameterTypeAliasMap[0].parameterAlias) {
            item.tax[parameterTypeAliasMap[0].parameterAlias] = {
                cst: "",
                csosn: "",
                reductionRate: "",
                mva: "",
                taxBasisDeterminationMode: "",
                isWithHolding: true,
                isTaxInNetAmount: false,
                taxAmount: (0, customDataSourceDataLib_1.replaceNumberWhenNull)(taxLine.taxAmount, 0),
                taxBasis: (0, customDataSourceDataLib_1.replaceNumberWhenNull)(taxLine.taxBasis, 0),
                taxRate: (0, customDataSourceDataLib_1.replaceNumberWhenNull)(taxLine.taxRate, 0),
                taxCode: taxLine.taxCodeId,
                taxType: 0
            };
            return parameterTypeAliasMap[0].parameterAlias;
        }
        return null;
    }
});
