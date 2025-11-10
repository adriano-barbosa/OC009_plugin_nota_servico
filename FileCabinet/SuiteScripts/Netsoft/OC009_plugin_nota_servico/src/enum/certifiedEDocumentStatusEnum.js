/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../translator/translator", "../lib/clientCacheLib", "../dao/dao"], function (require, exports, translationKeys_1, translator_1, clientCacheLib_1, dao_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCertifiedEDocumentStatusDescriptionMap = exports.BrlApiCertifiedEDocumentStatusMap = exports.getEDocumentStatusOptionId = exports.getEDocumentStatusOptionScriptId = exports.CertifiedEDocumentStatusFields = exports.CertifiedEDocumentStatusEnum = exports.EDocumentStatusScriptIdAlias = exports.CertifiedEDocumentStatusListId = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.CertifiedEDocumentStatusListId = "customlist_brl_tran_edoc_status";
    exports.EDocumentStatusScriptIdAlias = "edocstatusscriptid";
    // Stryker restore all
    var CertifiedEDocumentStatusEnum;
    (function (CertifiedEDocumentStatusEnum) {
        CertifiedEDocumentStatusEnum["NotStarted"] = "VAL_266845_6804292_395";
        CertifiedEDocumentStatusEnum["SentForCertification"] = "VAL_266845_6804292_396";
        CertifiedEDocumentStatusEnum["Certified"] = "VAL_266845_6804292_397";
        CertifiedEDocumentStatusEnum["Rejected"] = "VAL_266846_6804292_164";
        CertifiedEDocumentStatusEnum["Canceled"] = "VAL_266847_6804292_835";
        CertifiedEDocumentStatusEnum["Voided"] = "VAL_266848_6804292_335";
        // Virtual status: used when the import bill is created from a purchase order
        CertifiedEDocumentStatusEnum["CertifiedWithoutPosting"] = "CERTIFIED_NO_POSTING";
    })(CertifiedEDocumentStatusEnum = exports.CertifiedEDocumentStatusEnum || (exports.CertifiedEDocumentStatusEnum = {}));
    var CertifiedEDocumentStatusFields;
    (function (CertifiedEDocumentStatusFields) {
        CertifiedEDocumentStatusFields["Id"] = "id";
        CertifiedEDocumentStatusFields["ScriptId"] = "scriptid";
    })(CertifiedEDocumentStatusFields = exports.CertifiedEDocumentStatusFields || (exports.CertifiedEDocumentStatusFields = {}));
    var eDocumentStatusCache = new clientCacheLib_1.ClientCache();
    function getEDocumentStatusOptionScriptId(eDocumentStatusId) {
        if (!eDocumentStatusId) {
            return null;
        }
        return eDocumentStatusCache.get({
            key: eDocumentStatusId.toString(),
            loader: function () { return new dao_1.CustomListWrapper(exports.CertifiedEDocumentStatusListId).getCustomListOptionScriptId(eDocumentStatusId); }
        });
    }
    exports.getEDocumentStatusOptionScriptId = getEDocumentStatusOptionScriptId;
    function getEDocumentStatusOptionId(externalId) {
        if (!externalId) {
            return null;
        }
        return eDocumentStatusCache.get({
            key: externalId.toString(),
            loader: function () { return new dao_1.CustomListWrapper(exports.CertifiedEDocumentStatusListId).getCustomListOptionId(externalId); }
        });
    }
    exports.getEDocumentStatusOptionId = getEDocumentStatusOptionId;
    exports.BrlApiCertifiedEDocumentStatusMap = {
        1: CertifiedEDocumentStatusEnum.NotStarted,
        2: CertifiedEDocumentStatusEnum.SentForCertification,
        3: CertifiedEDocumentStatusEnum.Certified,
        4: CertifiedEDocumentStatusEnum.Rejected,
        5: CertifiedEDocumentStatusEnum.Canceled,
        6: CertifiedEDocumentStatusEnum.Voided
    };
    var getCertifiedEDocumentStatusDescriptionMap = function () {
        var _a;
        return _a = {},
            _a[CertifiedEDocumentStatusEnum.NotStarted] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_NOT_STARTED),
            _a[CertifiedEDocumentStatusEnum.SentForCertification] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_SENT_FOR_CERTIFICATION),
            _a[CertifiedEDocumentStatusEnum.Certified] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_CERTIFIED),
            _a[CertifiedEDocumentStatusEnum.Rejected] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_REJECTED),
            _a[CertifiedEDocumentStatusEnum.Canceled] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_CANCELED),
            _a[CertifiedEDocumentStatusEnum.Voided] = (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_TRAN_EDOC_STATUS_VOIDED),
            _a;
    };
    exports.getCertifiedEDocumentStatusDescriptionMap = getCertifiedEDocumentStatusDescriptionMap;
});
