/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "N/search", "./dao", "../types/taxType"], function (require, exports, search, dao_1, taxType_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.searchTaxTypeParameters = void 0;
    function searchTaxTypeParameters(taxTypeIds) {
        var taxTypeParameters = {};
        var taxTypeSearch = new dao_1.SearchWrapper(taxType_1.TaxTypeTable);
        var filters = search.createFilter({
            name: taxType_1.TaxTypeFields.InternalId,
            operator: search.Operator.ANYOF,
            values: taxTypeIds
        });
        var columns = [{ name: taxType_1.TaxTypeFields.isWithHolding }, { name: taxType_1.TaxTypeFields.SplitTaxAmount }];
        var searchResult = taxTypeSearch.runSearch([filters], columns);
        searchResult.forEach(function (result) {
            taxTypeParameters[result.id] = {
                isWithHolding: result.getValue(taxType_1.TaxTypeFields.isWithHolding),
                splitTaxAmount: result.getValue(taxType_1.TaxTypeFields.SplitTaxAmount)
            };
        });
        return taxTypeParameters;
    }
    exports.searchTaxTypeParameters = searchTaxTypeParameters;
});
