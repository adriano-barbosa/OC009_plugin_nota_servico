/**
 * @copyright © 2021, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/customTransactionDAO", "../lib/clientCacheLib"], function (require, exports, customTransactionDAO_1, clientCacheLib_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCustomTransactionStyleFromTransactionId = exports.getCustomTransactionName = exports.getCustomTransactionInternalId = exports.changeCustomTransactionBodyFields = exports.addCustomTransactionColumnFields = void 0;
    var getCustomFieldInternalIdCache = new clientCacheLib_1.ClientCache();
    var getCustomFieldNameCache = new clientCacheLib_1.ClientCache();
    var addCustomTransactionColumnFields = function (transactionId, customColumnFieldIds) {
        if (!transactionId)
            return null;
        if (!customColumnFieldIds || customColumnFieldIds.length == 0)
            return null;
        for (var _i = 0, customColumnFieldIds_1 = customColumnFieldIds; _i < customColumnFieldIds_1.length; _i++) {
            var customFieldId = customColumnFieldIds_1[_i];
            (0, customTransactionDAO_1.addColumnFieldToCustomTransaction)(transactionId, customFieldId);
        }
    };
    exports.addCustomTransactionColumnFields = addCustomTransactionColumnFields;
    var changeCustomTransactionBodyFields = function (transactionTypeId, customBodyFieldIds, isAdd) {
        if (!transactionTypeId)
            return null;
        if (!customBodyFieldIds || customBodyFieldIds.length == 0)
            return null;
        for (var _i = 0, customBodyFieldIds_1 = customBodyFieldIds; _i < customBodyFieldIds_1.length; _i++) {
            var customFieldId = customBodyFieldIds_1[_i];
            (0, customTransactionDAO_1.changeBodyFieldInCustomTransaction)(transactionTypeId, customFieldId, isAdd);
        }
    };
    exports.changeCustomTransactionBodyFields = changeCustomTransactionBodyFields;
    var getCustomTransactionInternalId = function (transactionScriptId) {
        return getCustomFieldInternalIdCache.get({
            key: transactionScriptId,
            loader: function () { return (0, customTransactionDAO_1.queryCustomTransactionInternalId)(transactionScriptId); }
        });
    };
    exports.getCustomTransactionInternalId = getCustomTransactionInternalId;
    var getCustomTransactionName = function (transactionScriptId) {
        return getCustomFieldNameCache.get({
            key: transactionScriptId,
            loader: function () { return (0, customTransactionDAO_1.queryCustomTransactionName)(transactionScriptId); }
        });
    };
    exports.getCustomTransactionName = getCustomTransactionName;
    var getCustomTransactionStyleFromTransactionId = function (transactionId) {
        return (0, customTransactionDAO_1.queryCustomTransactionStyleFromTransactionId)(transactionId);
    };
    exports.getCustomTransactionStyleFromTransactionId = getCustomTransactionStyleFromTransactionId;
});
