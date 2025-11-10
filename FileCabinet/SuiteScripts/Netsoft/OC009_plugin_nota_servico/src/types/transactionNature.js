/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TransactionNatureExternalId = exports.TransactionNatureFieldGroups = exports.TransactionNatureCustPageFields = exports.TransactionNatureFields = exports.PurposeMapFields = exports.PurposeMapType = exports.TransactionNatureTable = exports.TransactionNatureRecordType = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TransactionNatureRecordType = "customrecord_brl_tran_nature";
    exports.TransactionNatureTable = "customrecord_brl_tran_nature";
    exports.PurposeMapType = "map_customrecord_brl_tran_nature_custrecord_brl_trnat_m_purpose";
    // Stryker restore all
    var PurposeMapFields;
    (function (PurposeMapFields) {
        PurposeMapFields["TransactionNatureId"] = "mapOne";
        PurposeMapFields["PurposeId"] = "maptwo";
    })(PurposeMapFields = exports.PurposeMapFields || (exports.PurposeMapFields = {}));
    var TransactionNatureFields;
    (function (TransactionNatureFields) {
        TransactionNatureFields["Id"] = "id";
        TransactionNatureFields["Name"] = "name";
        TransactionNatureFields["ExternalId"] = "externalid";
        TransactionNatureFields["EDocumentCategory"] = "custrecord_brl_trnat_m_edoc_category";
        TransactionNatureFields["DefaultAdditionalInformationPreset"] = "custrecord_brl_trnat_l_def_addit_info";
        TransactionNatureFields["DefaultAdditionalInformation"] = "custrecord_brl_trnat_lt_def_addit_info";
        TransactionNatureFields["OutgoingIntrastateCfop"] = "custrecord_brl_trnat_l_intrastate_cfop";
        TransactionNatureFields["OutgoingInterstateCfop"] = "custrecord_brl_trnat_l_interstate_cfop";
        TransactionNatureFields["OutgoingInternationalCfop"] = "custrecord_brl_trnat_l_intl_cfop";
        TransactionNatureFields["IncomingIntrastateCfop"] = "custrecord_brl_trnat_l_i_intrastate_cfop";
        TransactionNatureFields["IncomingInterstateCfop"] = "custrecord_brl_trnat_l_i_interstate_cfop";
        TransactionNatureFields["IncomingInternationalCfop"] = "custrecord_brl_trnat_l_i_intl_cfop";
        TransactionNatureFields["Inactive"] = "isinactive";
        TransactionNatureFields["Purpose"] = "custrecord_brl_trnat_m_purpose";
    })(TransactionNatureFields = exports.TransactionNatureFields || (exports.TransactionNatureFields = {}));
    var TransactionNatureCustPageFields;
    (function (TransactionNatureCustPageFields) {
        TransactionNatureCustPageFields["OutgoingIntrastateCfop"] = "custpage_brl_l_intrastate_cfop";
        TransactionNatureCustPageFields["OutgoingInterstateCfop"] = "custpage_brl_l_interstate_cfop";
        TransactionNatureCustPageFields["OutgoingInternationalCfop"] = "custpage_brl_l_international_cfop";
        TransactionNatureCustPageFields["IncomingIntrastateCfop"] = "custpage_brl_l_i_intrastate_cfop";
        TransactionNatureCustPageFields["IncomingInterstateCfop"] = "custpage_brl_l_i_interstate_cfop";
        TransactionNatureCustPageFields["IncomingInternationalCfop"] = "custpage_brl_l_i_international_cfop";
    })(TransactionNatureCustPageFields = exports.TransactionNatureCustPageFields || (exports.TransactionNatureCustPageFields = {}));
    var TransactionNatureFieldGroups;
    (function (TransactionNatureFieldGroups) {
        TransactionNatureFieldGroups["FIELD_GROUP_INCOMING"] = "fldgrp_incoming_cfops";
        TransactionNatureFieldGroups["FIELD_GROUP_OUTGOING"] = "fldgrp_outgoing_cfops";
        TransactionNatureFieldGroups["FIELD_GROUP_PRIMARY_INFO"] = "fldgrp_primary_info";
    })(TransactionNatureFieldGroups = exports.TransactionNatureFieldGroups || (exports.TransactionNatureFieldGroups = {}));
    var TransactionNatureExternalId;
    (function (TransactionNatureExternalId) {
        TransactionNatureExternalId[TransactionNatureExternalId["TributacaoMunicipio"] = 202012000000] = "TributacaoMunicipio";
        TransactionNatureExternalId[TransactionNatureExternalId["TributacaoForaMunicipio"] = 202012000001] = "TributacaoForaMunicipio";
        TransactionNatureExternalId[TransactionNatureExternalId["Isencao"] = 202012000002] = "Isencao";
        TransactionNatureExternalId[TransactionNatureExternalId["Imune"] = 202012000003] = "Imune";
        TransactionNatureExternalId[TransactionNatureExternalId["ExigibilidadeSuspensaDecisaoJudicial"] = 202012000004] = "ExigibilidadeSuspensaDecisaoJudicial";
        TransactionNatureExternalId[TransactionNatureExternalId["ExigibilidadeSuspensaProcessoAdministrativoDecisaoJudicial"] = 202012000005] = "ExigibilidadeSuspensaProcessoAdministrativoDecisaoJudicial";
        TransactionNatureExternalId[TransactionNatureExternalId["NaoIncidencia"] = 202012000006] = "NaoIncidencia";
        TransactionNatureExternalId[TransactionNatureExternalId["Exportacao"] = 202012000007] = "Exportacao";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalVenda"] = 202012000008] = "NotaFiscalVenda";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalComplementar"] = 202012000009] = "NotaFiscalComplementar";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalRemessa"] = 202012000010] = "NotaFiscalRemessa";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalRetorno"] = 202012000011] = "NotaFiscalRetorno";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalDevolucao"] = 202012000012] = "NotaFiscalDevolucao";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalEntregaFutura"] = 202012000013] = "NotaFiscalEntregaFutura";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalVendaConsignada"] = 202012000014] = "NotaFiscalVendaConsignada";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFiscalImportacaoBens"] = 202012000015] = "NotaFiscalImportacaoBens";
        TransactionNatureExternalId[TransactionNatureExternalId["NotaFicalDeCompra"] = 202012000020] = "NotaFicalDeCompra";
    })(TransactionNatureExternalId = exports.TransactionNatureExternalId || (exports.TransactionNatureExternalId = {}));
});
