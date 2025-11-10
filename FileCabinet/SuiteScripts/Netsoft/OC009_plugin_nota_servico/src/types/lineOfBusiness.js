/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LineOfBusinessFields = exports.LineOfBusinessValues = exports.LineOfBusinessRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.LineOfBusinessRecordType = "customrecord_fte_lob";
    exports.LineOfBusinessValues = {
        VendaDeMercadorias: "VENDA_MERC",
        PrestacaoIndividual: "PREST_INDIVID",
        PrestacaoDeServicos: "PREST_SERVICO",
        FabricacaoIndustrial: "FABRI_INDUS",
        PrestacaoDeServicosDespeas: "PREST_SERVICO_DESPESAS"
    };
    // Stryker restore all
    var LineOfBusinessFields;
    (function (LineOfBusinessFields) {
        LineOfBusinessFields["Id"] = "id";
        LineOfBusinessFields["ExternalId"] = "externalid";
    })(LineOfBusinessFields = exports.LineOfBusinessFields || (exports.LineOfBusinessFields = {}));
});
