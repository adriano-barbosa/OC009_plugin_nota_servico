/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "./dao", "N/query", "../lib/sleAPILib", "../types/taxCode"], function (require, exports, tslib_1, dao_1, query, sleAPILib_1, taxCode_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryTaxCodesIdByNames = exports.queryTaxCodeIdByName = exports.queryCsrfIrrjPjTaxCodeMap = exports.queryStandardTaxCodes = void 0;
    function queryStandardTaxCodes() {
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SALES_TAX_ITEM);
        var columns = [
            queryWrapper.query.createColumn({ fieldId: taxCode_1.TaxCodeRecordFields.Id }),
            queryWrapper.query.createColumn({ fieldId: taxCode_1.TaxCodeRecordFields.Name }),
            queryWrapper.query.createColumn({ fieldId: taxCode_1.TaxCodeRecordFields.TaxType })
        ];
        var condition = queryWrapper.query.createCondition({
            fieldId: taxCode_1.TaxCodeRecordFields.StandardRecord,
            operator: query.Operator.IS,
            values: true
        });
        var standardTaxCodes = [];
        var taxCodes = queryWrapper.run(condition, columns);
        taxCodes.forEach(function (value) {
            standardTaxCodes.push({
                id: value[taxCode_1.TaxCodeRecordFields.Id],
                name: value[taxCode_1.TaxCodeRecordFields.Name],
                taxType: value[taxCode_1.TaxCodeRecordFields.TaxType]
            });
        });
        return standardTaxCodes;
    }
    exports.queryStandardTaxCodes = queryStandardTaxCodes;
    function queryCsrfIrrjPjTaxCodeMap() {
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SALES_TAX_ITEM);
        var sqlQuery = "\n        SELECT \n            ".concat(taxCode_1.TaxCodeRecordFields.Id, ",\n            NVL(").concat(taxCode_1.TaxCodeRecordFields.InternalName, ", ").concat(taxCode_1.TaxCodeRecordFields.Name, ") as name\n        FROM\n            ").concat(query.Type.SALES_TAX_ITEM, "\n        WHERE\n            ").concat(taxCode_1.TaxCodeRecordFields.Name, " IN ('").concat(sleAPILib_1.TAX_CODES.CSRF_RETIDO_BR, "', '").concat(sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_BR, "', '").concat(sleAPILib_1.TAX_CODES.CSRF_RETIDO_COMPRA_BR, "', '").concat(sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR, "') OR\n            ").concat(taxCode_1.TaxCodeRecordFields.InternalName, " IN ('").concat(sleAPILib_1.TAX_CODES.CSRF_RETIDO_BR, "', '").concat(sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_BR, "', '").concat(sleAPILib_1.TAX_CODES.CSRF_RETIDO_COMPRA_BR, "', '").concat(sleAPILib_1.TAX_CODES.IRRF_PJ_RETIDO_COMPRA_BR, "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        return queryResult.reduce(function (previous, current) {
            var _a;
            return tslib_1.__assign(tslib_1.__assign({}, previous), (_a = {}, _a[current.id] = current.name, _a));
        }, {});
    }
    exports.queryCsrfIrrjPjTaxCodeMap = queryCsrfIrrjPjTaxCodeMap;
    function queryTaxCodeIdByName(taxCodeName) {
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SALES_TAX_ITEM);
        var sqlQuery = "\n        SELECT \n            ".concat(taxCode_1.TaxCodeRecordFields.Id, ",\n        FROM\n            ").concat(query.Type.SALES_TAX_ITEM, "\n        WHERE\n            ").concat(taxCode_1.TaxCodeRecordFields.Name, " IN ('").concat(taxCodeName, "') OR\n            ").concat(taxCode_1.TaxCodeRecordFields.InternalName, " IN ('").concat(taxCodeName, "')\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        var taxCodeId = null;
        if (queryResult && queryResult.length > 0) {
            taxCodeId = Number(queryResult[0][taxCode_1.TaxCodeRecordFields.Id]);
        }
        return taxCodeId;
    }
    exports.queryTaxCodeIdByName = queryTaxCodeIdByName;
    function queryTaxCodesIdByNames(taxCodeNames) {
        var taxCodesMap = {};
        var queryWrapper = new dao_1.QueryWrapper(query.Type.SALES_TAX_ITEM);
        var taxCodesInClause = taxCodeNames.map(function (taxCode) { return "'".concat(taxCode, "'"); }).toString();
        var sqlQuery = "\n        SELECT \n            ".concat(taxCode_1.TaxCodeRecordFields.Id, ",\n            ").concat(taxCode_1.TaxCodeRecordFields.Name, "\n        FROM\n            ").concat(query.Type.SALES_TAX_ITEM, "\n        WHERE\n            ").concat(taxCode_1.TaxCodeRecordFields.Name, " IN (").concat(taxCodesInClause, ") OR\n            ").concat(taxCode_1.TaxCodeRecordFields.InternalName, " IN (").concat(taxCodesInClause, ")\n    ");
        var queryResult = queryWrapper.runSuiteQL(sqlQuery);
        queryResult.forEach(function (result) {
            taxCodesMap[result[taxCode_1.TaxCodeRecordFields.Name]] = result[taxCode_1.TaxCodeRecordFields.Id];
        });
        return taxCodesMap;
    }
    exports.queryTaxCodesIdByNames = queryTaxCodesIdByNames;
});
