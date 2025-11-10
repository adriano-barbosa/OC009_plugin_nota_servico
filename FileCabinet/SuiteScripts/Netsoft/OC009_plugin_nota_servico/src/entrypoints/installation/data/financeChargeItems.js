/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../const/translationKeys", "../../../types/item"], function (require, exports, translationKeys_1, item_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FinanceChargeItems = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.FinanceChargeItems = [
        {
            externalId: "BRL_FINCHARGE_FINE",
            itemName: "FineCharge",
            displayName: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_DISPLAYNAME,
            salesDescription: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_SALESDESCRIPTION,
            includeChildren: true,
            standardRecord: true,
            subtype: item_1.DefaultItemSubType.Sale,
            translations: [
                { fieldId: item_1.ItemFields.DisplayName, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_DISPLAYNAME },
                { fieldId: item_1.ItemFields.SalesDescription, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_SALESDESCRIPTION }
            ]
        },
        {
            externalId: "BRL_FINCHARGE_INTEREST",
            itemName: "InterestCharge",
            displayName: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_DISPLAYNAME,
            salesDescription: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_SALESDESCRIPTION,
            includeChildren: true,
            standardRecord: true,
            subtype: item_1.DefaultItemSubType.Sale,
            translations: [
                { fieldId: item_1.ItemFields.DisplayName, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_DISPLAYNAME },
                { fieldId: item_1.ItemFields.SalesDescription, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_SALESDESCRIPTION }
            ]
        },
        {
            externalId: "BRL_FINCHARGE_FINE_PURCHASE",
            itemName: "FineChargePurchase",
            displayName: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_PURCHASE_DISPLAYNAME,
            purchaseDescription: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_PURCHASE_DESCRIPTION,
            includeChildren: true,
            standardRecord: true,
            subtype: item_1.DefaultItemSubType.Purchase,
            translations: [
                { fieldId: item_1.ItemFields.DisplayName, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_PURCHASE_DISPLAYNAME },
                { fieldId: item_1.ItemFields.PurchaseDescription, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_FINE_PURCHASE_DESCRIPTION }
            ]
        },
        {
            externalId: "BRL_FINCHARGE_INTEREST_PURCHASE",
            itemName: "InterestChargePurchase",
            displayName: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_PURCHASE_DISPLAYNAME,
            purchaseDescription: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_PURCHASE_DESCRIPTION,
            includeChildren: true,
            standardRecord: true,
            subtype: item_1.DefaultItemSubType.Purchase,
            translations: [
                { fieldId: item_1.ItemFields.DisplayName, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_PURCHASE_DISPLAYNAME },
                { fieldId: item_1.ItemFields.PurchaseDescription, translationKey: translationKeys_1.TranslationKeys.BRL_FINCHARGE_INTEREST_PURCHASE_DESCRIPTION }
            ]
        }
    ];
});
// Stryker restore all
