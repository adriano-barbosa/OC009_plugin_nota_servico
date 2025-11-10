/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/transactionNatureDAO", "../lib/clientCacheLib"], function (require, exports, transactionNatureDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTransactionNaturePurpose = exports.getTransactionNatures = exports.filterTransactionNaturesByEDocumentCategoryId = exports.getTransactionNatureByExternalId = exports.getAllTransactionNatures = exports.getTransactionNaturesByEDocumentCategory = void 0;
    var getTransactionNaturePurposeCache = new clientCacheLib_1.ClientCache();
    var getTransactionNaturesByEDocumentCategory = function (eDocumentCategoryId) {
        return (0, transactionNatureDAO_1.queryTransactionNaturesByEDocumentCategory)(eDocumentCategoryId);
    };
    exports.getTransactionNaturesByEDocumentCategory = getTransactionNaturesByEDocumentCategory;
    var getAllTransactionNatures = function (selectedTransactionNature) {
        return (0, transactionNatureDAO_1.queryAllTransactionNatures)(selectedTransactionNature);
    };
    exports.getAllTransactionNatures = getAllTransactionNatures;
    var getTransactionNatureByExternalId = function (transactionNatureExternalId) {
        if (transactionNatureExternalId == null)
            return null;
        return (0, transactionNatureDAO_1.queryTransactionNatureByExternalId)(transactionNatureExternalId);
    };
    exports.getTransactionNatureByExternalId = getTransactionNatureByExternalId;
    var filterTransactionNaturesByEDocumentCategoryId = function (eDocumentCategoryId, transactionNatures, selectedTransactionNature) {
        var filteredTransactionNatures = [];
        (0, exports.getTransactionNatures)(transactionNatures, selectedTransactionNature).forEach(function (transactionNature) {
            if (!eDocumentCategoryId || transactionNature.eDocumentCategories.indexOf(eDocumentCategoryId) > -1) {
                filteredTransactionNatures.push(transactionNature);
            }
        });
        return filteredTransactionNatures;
    };
    exports.filterTransactionNaturesByEDocumentCategoryId = filterTransactionNaturesByEDocumentCategoryId;
    var getTransactionNatures = function (transactionNatures, selectedTransactionNature) {
        if (transactionNatures.length == 0) {
            transactionNatures = (0, exports.getAllTransactionNatures)(selectedTransactionNature);
        }
        return transactionNatures;
    };
    exports.getTransactionNatures = getTransactionNatures;
    var getTransactionNaturePurpose = function (transactionNatureId) {
        if (!transactionNatureId)
            return [];
        return getTransactionNaturePurposeCache.get({
            key: transactionNatureId.toString(),
            loader: function () { return (0, transactionNatureDAO_1.queryTransactionNaturePurpose)(transactionNatureId); }
        });
    };
    exports.getTransactionNaturePurpose = getTransactionNaturePurpose;
});
