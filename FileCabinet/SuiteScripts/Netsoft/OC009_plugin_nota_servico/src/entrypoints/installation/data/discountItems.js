/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../../../const/translationKeys", "../../../types/item"], function (require, exports, translationKeys_1, item_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DiscountItems = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.DiscountItems = [
        {
            externalId: "BRL_DISCOUNT_SALE",
            itemName: "SalesDiscount",
            displayName: translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_ITEM_DISPLAYNAME,
            description: translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_ITEM_DESCRIPTION,
            includeChildren: true,
            nonPosting: "F",
            rate: 0,
            translations: [
                { fieldId: item_1.ItemFields.DisplayName, translationKey: translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_ITEM_DISPLAYNAME },
                { fieldId: item_1.ItemFields.Description, translationKey: translationKeys_1.TranslationKeys.BRL_SALES_DISCOUNT_ITEM_DESCRIPTION }
            ]
        }
    ];
});
