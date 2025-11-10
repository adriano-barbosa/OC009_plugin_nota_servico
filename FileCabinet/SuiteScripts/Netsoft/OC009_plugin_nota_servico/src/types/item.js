/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DefaultItemSubType = exports.ItemOriginFields = exports.ItemFields = exports.DefaultDiscountItemsExternalIds = exports.DefaultFinanceChargeItemsExternalIds = exports.ItemTypes = exports.OTHER_CHARGES_ITEM_TYPE = exports.SUBTOTAL_ITEM_TYPE = exports.DESCRIPTION_ITEM_TYPE = exports.DISCOUNT_ITEM_TYPE = exports.DiscountItemRecordType = exports.OtherChargeItemRecordType = exports.ItemRecordType = exports.ShippingItemTable = exports.ItemTable = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.ItemTable = "item";
    exports.ShippingItemTable = "shipitem";
    exports.ItemRecordType = "item";
    exports.OtherChargeItemRecordType = "otherchargeitem";
    exports.DiscountItemRecordType = "discountitem";
    exports.DISCOUNT_ITEM_TYPE = "Discount";
    exports.DESCRIPTION_ITEM_TYPE = "Description";
    exports.SUBTOTAL_ITEM_TYPE = "Subtotal";
    exports.OTHER_CHARGES_ITEM_TYPE = "OtherCharg";
    // Stryker restore all
    var ItemTypes;
    (function (ItemTypes) {
        ItemTypes["EndGroup"] = "EndGroup";
    })(ItemTypes = exports.ItemTypes || (exports.ItemTypes = {}));
    var DefaultFinanceChargeItemsExternalIds;
    (function (DefaultFinanceChargeItemsExternalIds) {
        DefaultFinanceChargeItemsExternalIds["FineSale"] = "BRL_FINCHARGE_FINE";
        DefaultFinanceChargeItemsExternalIds["InterestSale"] = "BRL_FINCHARGE_INTEREST";
        DefaultFinanceChargeItemsExternalIds["FinePurchase"] = "BRL_FINCHARGE_FINE_PURCHASE";
        DefaultFinanceChargeItemsExternalIds["InterestPurchase"] = "BRL_FINCHARGE_INTEREST_PURCHASE";
    })(DefaultFinanceChargeItemsExternalIds = exports.DefaultFinanceChargeItemsExternalIds || (exports.DefaultFinanceChargeItemsExternalIds = {}));
    var DefaultDiscountItemsExternalIds;
    (function (DefaultDiscountItemsExternalIds) {
        DefaultDiscountItemsExternalIds["DiscountSale"] = "BRL_DISCOUNT_SALE";
    })(DefaultDiscountItemsExternalIds = exports.DefaultDiscountItemsExternalIds || (exports.DefaultDiscountItemsExternalIds = {}));
    var ItemFields;
    (function (ItemFields) {
        ItemFields["ItemType"] = "itemtype";
        ItemFields["Id"] = "id";
        ItemFields["Description"] = "description";
        ItemFields["SalesDescription"] = "salesdescription";
        ItemFields["PurchaseDescription"] = "purchasedescription";
        ItemFields["ItemName"] = "itemid";
        ItemFields["DisplayName"] = "displayname";
        ItemFields["IncomeAccount"] = "incomeaccount";
        ItemFields["ExpenseAccount"] = "expenseaccount";
        ItemFields["ItemCode"] = "custitem_fte_item_l_itemcode";
        ItemFields["Origin"] = "custitem_brl_l_item_origin";
        ItemFields["CanceledSalesAccount"] = "custitem_brl_l_cancel_sales_acct";
        ItemFields["ReturnedGoodsAccount"] = "custitem_brl_l_return_goods_acct";
        ItemFields["IpiLegalFramingCode"] = "custitem_brl_l_ipi_legal_framing_code";
        ItemFields["CestCode"] = "custitem_brl_l_cest_code";
        ItemFields["ExternalId"] = "externalid";
        ItemFields["Subsidiary"] = "subsidiary";
        ItemFields["IncludeChildren"] = "includechildren";
        ItemFields["SubType"] = "subtype";
        ItemFields["StandardRecord"] = "custitem_brl_f_std_record";
        ItemFields["Rate"] = "rate";
        ItemFields["Account"] = "account";
        ItemFields["NonPosting"] = "nonposting";
        ItemFields["UpcCode"] = "upccode";
        ItemFields["IsLotItem"] = "islotitem";
        ItemFields["IsSerialItem"] = "isserialitem";
    })(ItemFields = exports.ItemFields || (exports.ItemFields = {}));
    var ItemOriginFields;
    (function (ItemOriginFields) {
        ItemOriginFields["Id"] = "id";
        ItemOriginFields["Name"] = "name";
    })(ItemOriginFields = exports.ItemOriginFields || (exports.ItemOriginFields = {}));
    var DefaultItemSubType;
    (function (DefaultItemSubType) {
        DefaultItemSubType["Sale"] = "sale";
        DefaultItemSubType["Purchase"] = "purchase";
    })(DefaultItemSubType = exports.DefaultItemSubType || (exports.DefaultItemSubType = {}));
});
