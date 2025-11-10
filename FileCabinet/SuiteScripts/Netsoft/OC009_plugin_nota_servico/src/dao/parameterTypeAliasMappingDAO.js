/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../types/parameterTypeAliasMapping", "../types/taxMapping", "./dao"], function (require, exports, parameterTypeAliasMapping_1, taxMapping_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryParameterTypeAliasMappingByTaxCodes = void 0;
    var queryParameterTypeAliasMappingByTaxCodes = function (taxCodes) {
        var sql = "SELECT \n                     ".concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxAlias, ",\n                     ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.ParameterType, ",\n                     ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.ParameterAlias, ",\n                     ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.Value, ",\n                     ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.TaxAliasMapping, ",\n                     ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.Id, ",\n                     ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxCode, " as taxcode\n                 FROM ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, "\n                 INNER JOIN ").concat(taxMapping_1.TaxAliasTable, " (NOLOCK) ON (\n                    ").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingTable, ".").concat(parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.TaxAliasMapping, " = ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.Id, ")\n                 WHERE ").concat(taxMapping_1.TaxAliasTable, ".").concat(taxMapping_1.TaxAliasFields.TaxCode, " IN (").concat(taxCodes.join(","), ")");
        var searchResult = new dao_1.QueryWrapper().runSuiteQL(sql);
        if (searchResult && searchResult.length > 0) {
            return searchResult.map(function (row) {
                return {
                    parameterType: row[parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.ParameterType],
                    parameterAlias: row[parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.ParameterAlias],
                    value: row[parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.Value],
                    taxAliasMapping: row[parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.TaxAliasMapping],
                    id: row[parameterTypeAliasMapping_1.ParameterTypeAliasMappingFields.Id],
                    taxCode: row["taxcode"],
                    taxAlias: row[taxMapping_1.TaxAliasFields.TaxAlias],
                    lines: []
                };
            });
        }
        return null;
    };
    exports.queryParameterTypeAliasMappingByTaxCodes = queryParameterTypeAliasMappingByTaxCodes;
});
