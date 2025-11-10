/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType UserEventScript
 */
define(["require", "exports", "../../translator/translator", "../../entity/taxMappingEntity", "../../const/translationKeys", "../../types/taxMapping"], function (require, exports, translator_1, taxMappingEntity_1, translationKeys_1, taxMapping_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateTaxCode = exports.beforeSubmit = void 0;
    function beforeSubmit(context) {
        (0, exports.validateTaxCode)(context.newRecord);
    }
    exports.beforeSubmit = beforeSubmit;
    var validateTaxCode = function (record) {
        var taxCode = record.getValue({ fieldId: taxMapping_1.TaxAliasFields.TaxCode });
        if (taxCode) {
            var taxCodeSearchResult = (0, taxMappingEntity_1.getTaxMappingByTaxCode)(taxCode, record.id || null);
            if (taxCodeSearchResult && taxCodeSearchResult.length > 0) {
                var taxCodeName = (0, taxMappingEntity_1.getTaxCodeNameByTaxCode)(taxCode);
                if (taxCodeName) {
                    throw (0, translator_1.translate)(translationKeys_1.TranslationKeys.DUPLICATE_TAX_ALIAS_MAPPING_MSG, [taxCodeName]);
                }
            }
        }
    };
    exports.validateTaxCode = validateTaxCode;
});
