/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/eDocumentCategoryDAO", "../lib/clientCacheLib", "../types/eDocumentCategory"], function (require, exports, eDocumentCategoryDAO_1, clientCacheLib_1, eDocumentCategory_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getEDocumentCategoryExternalIdById = exports.getGnreCategoryInternalId = exports.getEDocumentCategories = exports.getEDocumentCategoryByTransaction = exports.getEDocumentCategoryByExternalId = exports.getInvoiceEDocumentCategoryExternalId = exports.isEDocumentCategoryGoods = exports.isEDocumentCategoryService = exports.getCashSaleEDocumentCategories = exports.getNonBTAEDocumentCategories = void 0;
    var gnreCategoryCache = new clientCacheLib_1.ClientCache();
    var getEDocumentCategoryExternalIdByIdCache = new clientCacheLib_1.ClientCache();
    var servicesEDocCategoryCache = new clientCacheLib_1.ClientCache();
    var getEDocumentCategoryByExternalIdCache = new clientCacheLib_1.ClientCache();
    var getNonBTAEDocumentCategories = function (addTaxExpenseUtility, addBillOfLading) {
        if (addTaxExpenseUtility === void 0) { addTaxExpenseUtility = false; }
        if (addBillOfLading === void 0) { addBillOfLading = false; }
        return (0, eDocumentCategoryDAO_1.getNonBTAAndBRLProvidedEDocumentCategories)(addTaxExpenseUtility, addBillOfLading);
    };
    exports.getNonBTAEDocumentCategories = getNonBTAEDocumentCategories;
    var getCashSaleEDocumentCategories = function () {
        return (0, eDocumentCategoryDAO_1.queryCashSaleEDocumentCategories)();
    };
    exports.getCashSaleEDocumentCategories = getCashSaleEDocumentCategories;
    var isEDocumentCategoryService = function (eDocumentCategoryId) {
        var servicesEDocCategory = servicesEDocCategoryCache.get({
            key: eDocumentCategory_1.EDocumentCategoryExternalId.Services,
            loader: function () { return (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Services); }
        });
        return (servicesEDocCategory === null || servicesEDocCategory === void 0 ? void 0 : servicesEDocCategory.id) == eDocumentCategoryId;
    };
    exports.isEDocumentCategoryService = isEDocumentCategoryService;
    var isEDocumentCategoryGoods = function (eDocumentCategoryId) {
        var _a;
        return ((_a = (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Goods)) === null || _a === void 0 ? void 0 : _a.id) == eDocumentCategoryId;
    };
    exports.isEDocumentCategoryGoods = isEDocumentCategoryGoods;
    var getInvoiceEDocumentCategoryExternalId = function (isServiceCategory) {
        return isServiceCategory ? eDocumentCategory_1.EDocumentCategoryExternalId.Services.toString() : eDocumentCategory_1.EDocumentCategoryExternalId.Goods.toString();
    };
    exports.getInvoiceEDocumentCategoryExternalId = getInvoiceEDocumentCategoryExternalId;
    var getEDocumentCategoryByExternalId = function (eDocumentCategoryExternalId) {
        return getEDocumentCategoryByExternalIdCache.get({
            key: eDocumentCategoryExternalId,
            loader: function () { return (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategoryExternalId); }
        });
    };
    exports.getEDocumentCategoryByExternalId = getEDocumentCategoryByExternalId;
    var getEDocumentCategoryByTransaction = function (transactionId) {
        return (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByTransaction)(transactionId);
    };
    exports.getEDocumentCategoryByTransaction = getEDocumentCategoryByTransaction;
    var getEDocumentCategories = function (eDocumentCategories, addTaxExpenseUtility, addBillOfLading) {
        if (addTaxExpenseUtility === void 0) { addTaxExpenseUtility = false; }
        if (addBillOfLading === void 0) { addBillOfLading = false; }
        if (eDocumentCategories.length == 0) {
            eDocumentCategories = (0, exports.getNonBTAEDocumentCategories)(addTaxExpenseUtility, addBillOfLading);
        }
        return eDocumentCategories;
    };
    exports.getEDocumentCategories = getEDocumentCategories;
    /**
     * Get GNRE e-document category internal ID from cache
     * @returns GNRE e-document category internal ID
     */
    var getGnreCategoryInternalId = function () {
        return gnreCategoryCache.get({
            key: eDocumentCategory_1.EDocumentCategoryExternalId.Gnre,
            loader: function () { var _a; return (_a = (0, eDocumentCategoryDAO_1.queryEDocumentCategoryByExternalId)(eDocumentCategory_1.EDocumentCategoryExternalId.Gnre)) === null || _a === void 0 ? void 0 : _a.id; }
        });
    };
    exports.getGnreCategoryInternalId = getGnreCategoryInternalId;
    var getEDocumentCategoryExternalIdById = function (id) {
        if (!id)
            return null;
        return getEDocumentCategoryExternalIdByIdCache.get({
            key: id.toString(),
            loader: function () { return (0, eDocumentCategoryDAO_1.queryEDocumentCategoryExternalIdById)(id); }
        });
    };
    exports.getEDocumentCategoryExternalIdById = getEDocumentCategoryExternalIdById;
});
