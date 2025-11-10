/**
 * Copyright (c) 2023, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/dao", "../lib/clientCacheLib"], function (require, exports, dao_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getNatureIndicationIdByScriptId = exports.ShippingNatureIndicationEnum = exports.ShippingNatureIndicationListId = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ShippingNatureIndicationListId = "customlist_brl_ship_nature_indication";
    var ShippingNatureIndicationEnum;
    (function (ShippingNatureIndicationEnum) {
        ShippingNatureIndicationEnum["VendorPaid"] = "brl_ship_nature_sale_vendor_paid";
        ShippingNatureIndicationEnum["CustomerPaid"] = "brl_ship_nature_sale_customer_paid";
        ShippingNatureIndicationEnum["CreditGenerator"] = "brl_ship_nature_buy_credit_generator";
        ShippingNatureIndicationEnum["NonCreditGenerator"] = "brl_ship_nature_buy_non_cred_generator";
        ShippingNatureIndicationEnum["FinishedAmongLocations"] = "brl_ship_nature_finished_among_loc";
        ShippingNatureIndicationEnum["UnfinishedAmongLocations"] = "brl_ship_nature_unfinished_among_loc";
        ShippingNatureIndicationEnum["Others"] = "brl_ship_nature_others";
    })(ShippingNatureIndicationEnum = exports.ShippingNatureIndicationEnum || (exports.ShippingNatureIndicationEnum = {}));
    var shippingServiceTypeCache = new clientCacheLib_1.ClientCache();
    function getNatureIndicationIdByScriptId(scriptid) {
        return shippingServiceTypeCache.get({
            key: scriptid,
            loader: function () { return new dao_1.CustomListWrapper(exports.ShippingNatureIndicationListId).getCustomListOptionId(scriptid); }
        });
    }
    exports.getNatureIndicationIdByScriptId = getNatureIndicationIdByScriptId;
});
