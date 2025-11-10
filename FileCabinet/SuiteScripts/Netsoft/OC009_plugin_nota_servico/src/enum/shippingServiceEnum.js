/**
 * Copyright (c) 2021, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/dao", "../lib/clientCacheLib"], function (require, exports, dao_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getShippingServiceTypeIdByScriptId = exports.ShippingServiceTypeEnum = exports.ShippingServiceTypeListId = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ShippingServiceTypeListId = "customlist_brl_shipping_service_type";
    var ShippingServiceTypeEnum;
    (function (ShippingServiceTypeEnum) {
        ShippingServiceTypeEnum["ContratacaoFreteRemetente"] = "VAL_32407_7379426_376";
        ShippingServiceTypeEnum["ContratacaoFreteDestinatario"] = "VAL_32408_7379426_128";
        ShippingServiceTypeEnum["ContratacaoFreteTerceiros"] = "VAL_32409_7379426_391";
        ShippingServiceTypeEnum["TransporteProprioContaRemetente"] = "VAL_32410_7379426_460";
        ShippingServiceTypeEnum["TransporteProprioContaDestinatario"] = "VAL_32411_7379426_752";
        ShippingServiceTypeEnum["SemOcorrenciaTransporte"] = "VAL_32412_7379426_609";
    })(ShippingServiceTypeEnum = exports.ShippingServiceTypeEnum || (exports.ShippingServiceTypeEnum = {}));
    var shippingServiceTypeCache = new clientCacheLib_1.ClientCache();
    function getShippingServiceTypeIdByScriptId(scriptid) {
        return shippingServiceTypeCache.get({
            key: scriptid,
            loader: function () { return new dao_1.CustomListWrapper(exports.ShippingServiceTypeListId).getCustomListOptionId(scriptid); }
        });
    }
    exports.getShippingServiceTypeIdByScriptId = getShippingServiceTypeIdByScriptId;
});
