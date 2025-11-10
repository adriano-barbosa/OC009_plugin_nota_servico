/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../lib/external/tslib", "../const/translationKeys", "../entity/employeeEntity", "../dao/entityDAO", "../entrypoints/spa/constants", "../translator/translator", "./vendorPaymentPreferencesEntity", "../types/employee", "../types/vendorPaymentPreferences"], function (require, exports, tslib_1, translationKeys_1, employeeEntity_1, entityDAO_1, constants_1, translator_1, vendorPaymentPreferencesEntity_1, employee_1, vendorPaymentPreferences_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCnabPayeePaymentPreferencesMap = exports.getActiveEntitiesBySubsidiaryIdAndName = exports.checkTemplatesAndSendingMethodsFromEntity = void 0;
    function checkTemplatesAndSendingMethodsFromEntity(entityId, templateId, sendingMethodId, isPurchase) {
        if (entityId == null)
            return null;
        if (templateId == null)
            return null;
        if (sendingMethodId == null)
            return null;
        return (0, entityDAO_1.queryCheckTemplatesAndSendingMethodsFromEntity)(entityId, templateId, sendingMethodId, isPurchase);
    }
    exports.checkTemplatesAndSendingMethodsFromEntity = checkTemplatesAndSendingMethodsFromEntity;
    function getActiveEntitiesBySubsidiaryIdAndName(subsidiaries, name, entityTypes) {
        var entities = (0, entityDAO_1.queryActiveEntitiesBySubsidiaryIdAndName)(subsidiaries, name, entityTypes);
        if ((entities === null || entities === void 0 ? void 0 : entities.length) === 101) {
            // If there are more than 100 the last line is updated to inform user on SPA
            entities[100] = {
                id: constants_1.MoreRecordsId,
                name: (0, translator_1.translate)(translationKeys_1.TranslationKeys.SPA_DROPDOWN_MORE_RECORDS)
            };
        }
        return entities;
    }
    exports.getActiveEntitiesBySubsidiaryIdAndName = getActiveEntitiesBySubsidiaryIdAndName;
    function getCnabPayeePaymentPreferencesMap(ids) {
        var vendorPaymentPreferences = {};
        var employeePaymentPreferences = {};
        var vendorPaymentPreferenceIds = getPayeePaymentPreferenceIds(ids, vendorPaymentPreferences_1.VendorPaymentPreferencesRecordType);
        var employeeIds = getPayeePaymentPreferenceIds(ids, employee_1.EmployeeTable);
        if (vendorPaymentPreferenceIds.length > 0) {
            vendorPaymentPreferences = (0, vendorPaymentPreferencesEntity_1.getCnabVendorPaymentPreferencesMap)(vendorPaymentPreferenceIds);
        }
        if (employeeIds.length > 0) {
            employeePaymentPreferences = (0, employeeEntity_1.getCnabEmployeePaymentPreferencesMap)(employeeIds);
        }
        return tslib_1.__assign(tslib_1.__assign({}, vendorPaymentPreferences), employeePaymentPreferences);
    }
    exports.getCnabPayeePaymentPreferencesMap = getCnabPayeePaymentPreferencesMap;
    var getPayeePaymentPreferenceIds = function (ids, type) {
        var payeePaymentPreferenceIds = [];
        Object.keys(ids).forEach(function (index) {
            if (ids[index].type === type) {
                payeePaymentPreferenceIds.push(ids[index].id);
            }
        });
        return payeePaymentPreferenceIds;
    };
});
