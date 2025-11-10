/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TaxAssessmentRecordType = exports.TaxAssessmentFields = void 0;
    var TaxAssessmentFields;
    (function (TaxAssessmentFields) {
        TaxAssessmentFields["Id"] = "id";
        TaxAssessmentFields["Name"] = "name";
        TaxAssessmentFields["Code"] = "custrecord_ftebr_txas_t_code";
        TaxAssessmentFields["StandardRecord"] = "custrecord_ftebr_txas_f_std_record";
        TaxAssessmentFields["ExternalId"] = "externalid";
    })(TaxAssessmentFields = exports.TaxAssessmentFields || (exports.TaxAssessmentFields = {}));
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TaxAssessmentRecordType = "customrecord_ftebr_tax_assessment";
});
// Stryker restore all
