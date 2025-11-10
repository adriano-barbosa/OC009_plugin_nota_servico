/**
 * @copyright © 2025, Oracle and/or its affiliates. All rights reserved.
 *
 */
define(["require", "exports", "../lib/external/tslib", "../entity/fieldMappingForCfopDeterminationEntity", "../types/cfopDeterminationRule", "../types/cfopRuleAdditionalCriteria", "../types/fieldMappingForCfopDetermination", "../types/icmsTaxPayerStatusForCfop", "./dao"], function (require, exports, tslib_1, fieldMappingForCfopDeterminationEntity_1, cfopDeterminationRule_1, cfopRuleAdditionalCriteria_1, fieldMappingForCfopDetermination_1, icmsTaxPayerStatusForCfop_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.queryCfopDeterminationRuleByTransactionNature = void 0;
    var queryCfopDeterminationRuleByTransactionNature = function (transactionNatureId) {
        var cfopDeterminationRules = [];
        if (!transactionNatureId) {
            return cfopDeterminationRules;
        }
        var hasNext = true;
        var from = 0;
        var to = 5000;
        var pageSize = 5000;
        var sql = "\n        WITH cfop_rules AS (\n            SELECT\n                ROW_NUMBER() OVER(ORDER BY ".concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Id, " ASC) rownumber,\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Id, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Name, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.TransactionNature, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor, ",\n                ").concat(icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopTypeListId, ".").concat(icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopFields.ScriptId, " as icmstaxpayerstatus,\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheIssuer, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheReceiver, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Item, ",\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode, ",\n                ").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationType, ".").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.CustomFieldId, ",\n                ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, ".").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.CustomFieldValue, "\n            FROM\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, "\n            JOIN\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleTransactioNatureMap, " ON \n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleTransactioNatureMap, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleTransactioNatureMapFields.CfopDeterminationRule, " = ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Id, "\n            LEFT JOIN\n                ").concat(icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopTypeListId, " ON\n                ").concat(icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopTypeListId, ".").concat(icmsTaxPayerStatusForCfop_1.ICMSTaxpayerStatusForCfopFields.Id, " = ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.IcmsTaxpayerStatus, "\n            LEFT JOIN\n                ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, " ON \n                ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, ".").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.CfopDeterminationRule, " = ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Id, " AND\n                ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, ".").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.Inactive, " = 'F'\n            LEFT JOIN \n                ").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationType, " ON\n                ").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationType, ".").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.Id, " = ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, ".").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.CustomField, " AND\n                ").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationType, ".").concat(fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.Inactive, " = 'F'\n            WHERE\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleTransactioNatureMap, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleTransactioNatureMapFields.TransactionNature, " = ").concat(transactionNatureId, " AND\n                ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Inactive, " = 'F'\n            ORDER BY ").concat(cfopDeterminationRule_1.CfopDeterminationRuleRecordType, ".").concat(cfopDeterminationRule_1.CfopDeterminationRuleFields.Id, ", \n                    ").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteria, ".").concat(cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.Id, "\n\n        )\n        SELECT * FROM cfop_rules WHERE rownumber > ? and rownumber <= ?\n    ");
        while (hasNext) {
            var queryWrapper = new dao_1.QueryWrapper();
            var results = queryWrapper.runSuiteQL(sql, [from.toString(), to.toString()]);
            var _loop_1 = function (result) {
                var _a;
                var ruleId = result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Id];
                var index = cfopDeterminationRules.findIndex(function (rule) { return rule.id == ruleId; });
                if (index === -1) {
                    var vendors = formatMultiselectValueToArray(result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Vendor]);
                    var customers = formatMultiselectValueToArray(result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Customer]);
                    var cfopDeterminationRule = {
                        id: ruleId,
                        name: result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Name],
                        cfopId: result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Cfop],
                        entities: vendors.length > 0 ? vendors : customers,
                        itemCodes: formatMultiselectValueToArray(result[cfopDeterminationRule_1.CfopDeterminationRuleFields.ItemCode]),
                        items: formatMultiselectValueToArray(result[cfopDeterminationRule_1.CfopDeterminationRuleFields.Item]),
                        icmsTaxPayerStatusScriptId: result["icmstaxpayerstatus"],
                        stateOfTheIssuer: result[cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheIssuer],
                        stateOfTheReceiver: result[cfopDeterminationRule_1.CfopDeterminationRuleFields.StateOfTheReceiver],
                        transactionNatureId: transactionNatureId,
                        additionalCriteria: buildAdditionalCriteria(result)
                    };
                    cfopDeterminationRules.push(tslib_1.__assign(tslib_1.__assign({}, cfopDeterminationRule), { priority: calculateCfopDeterminationRulePriority(cfopDeterminationRule) }));
                }
                else {
                    (_a = cfopDeterminationRules[index].additionalCriteria).push.apply(_a, buildAdditionalCriteria(result));
                    cfopDeterminationRules[index].priority++;
                }
            };
            for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
                var result = results_1[_i];
                _loop_1(result);
            }
            from += pageSize;
            to += pageSize;
            hasNext = results.length === pageSize;
        }
        return cfopDeterminationRules;
    };
    exports.queryCfopDeterminationRuleByTransactionNature = queryCfopDeterminationRuleByTransactionNature;
    function calculateCfopDeterminationRulePriority(cfopDeterminationRule) {
        return Object.values(cfopDeterminationRule).filter(function (value) { return (!Array.isArray(value) && !!value) || (Array.isArray(value) && value.length > 0); }).length;
    }
    function buildAdditionalCriteria(result) {
        var customFieldId = result[fieldMappingForCfopDetermination_1.FieldMappingForCfopDeterminationFields.CustomFieldId];
        var customFieldValue = result[cfopRuleAdditionalCriteria_1.CfopRuleAdditionalCriteriaFields.CustomFieldValue];
        if (customFieldId && customFieldValue) {
            var customFieldSource = getFieldSource(customFieldId);
            return [
                {
                    customFieldId: customFieldId,
                    customFieldValue: customFieldValue,
                    customFieldSource: customFieldSource
                }
            ];
        }
        else {
            return [];
        }
    }
    function getFieldSource(customFieldId) {
        var customFieldIdLowerCase = customFieldId.toLowerCase();
        if (customFieldIdLowerCase.startsWith(fieldMappingForCfopDeterminationEntity_1.CustomFieldPrefixes.EntityField)) {
            return cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Entity;
        }
        if (customFieldIdLowerCase.startsWith(fieldMappingForCfopDeterminationEntity_1.CustomFieldPrefixes.ItemField)) {
            return cfopDeterminationRule_1.CfopAdditionalCriteriaSource.Item;
        }
        return cfopDeterminationRule_1.CfopAdditionalCriteriaSource.TransactionBody;
    }
    function formatMultiselectValueToArray(multiselectValue) {
        if (!multiselectValue) {
            return [];
        }
        return multiselectValue.split(",").map(function (value) { return (value ? Number(value) : null); });
    }
});
