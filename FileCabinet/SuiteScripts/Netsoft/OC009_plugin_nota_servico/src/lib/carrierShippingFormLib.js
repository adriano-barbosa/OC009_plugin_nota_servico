/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../const/translationKeys", "../entity/eDocumentCategoryEntity", "../translator/translator", "./eDocumentFormLib", "./fieldUtilsLib", "./formUtilsLib", "./carrierShippingFormClientLib", "./centerLib", "../types/transaction"], function (require, exports, translationKeys_1, eDocumentCategoryEntity_1, translator_1, eDocumentFormLib_1, fieldUtilsLib_1, formUtilsLib_1, carrierShippingFormClientLib_1, centerLib_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fillInVendorCarrierInformationWhenEmpty = exports.clearShippingFieldsWhenServiceCategory = exports.setupShippingFields = exports.createShippingFieldGroups = void 0;
    // Stryker disable all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    var CARRIER_INFORMATION_HIDDEN_FIELD = "custpage_brl_carr_info_hidden_field";
    var SHIPPING_INFORMATION_HIDDEN_FIELD = "custpage_brl_ship_info_hidden_field";
    // Stryker restore all
    /**
     * Creates the shipping custom field groups and reorganizes the shipping related fields
     *
     *  @param {Form} form The form to be manipulated
     *  @param {string} tabId The ID of the tab where the field groups will be created. If empty, field groups will be created in shipping tab.
     */
    var createShippingFieldGroups = function (form, tabId) {
        if (!tabId) {
            tabId = "shipping";
        }
        (0, formUtilsLib_1.createFieldGroup)(form, transaction_1.TransactionFieldGroups.FIELD_GROUP_CARRIER_INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_CARRIER_INFORMATION), tabId);
        (0, formUtilsLib_1.createFieldGroup)(form, transaction_1.TransactionFieldGroups.FIELD_GROUP_SHIPMENT_INFORMATION, (0, translator_1.translate)(translationKeys_1.TranslationKeys.BRL_FIELDGROUP_SHIPMENT_INFORMATION), tabId);
        (0, formUtilsLib_1.createHiddenField)(form, CARRIER_INFORMATION_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_CARRIER_INFORMATION);
        (0, formUtilsLib_1.createHiddenField)(form, SHIPPING_INFORMATION_HIDDEN_FIELD, "Hidden Field", transaction_1.TransactionFieldGroups.FIELD_GROUP_SHIPMENT_INFORMATION);
        var carrierInfoFieldIds = [
            transaction_1.TransactionCarrierInformationFields.ShippingVendor,
            transaction_1.TransactionCarrierInformationFields.Name,
            transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
            transaction_1.TransactionCarrierInformationFields.ANTTCode,
            transaction_1.TransactionCarrierInformationFields.LicensePlate,
            transaction_1.TransactionCarrierInformationFields.LicensePlateState,
            transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            transaction_1.TransactionCarrierInformationFields.Address,
            transaction_1.TransactionCarrierInformationFields.City,
            transaction_1.TransactionCarrierInformationFields.State,
            transaction_1.TransactionCarrierInformationFields.StateTaxRegistration
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, CARRIER_INFORMATION_HIDDEN_FIELD, carrierInfoFieldIds);
        var shippingInfoFieldIds = [
            transaction_1.TransactionShipmentInformationFields.Quantity,
            transaction_1.TransactionShipmentInformationFields.Species,
            transaction_1.TransactionShipmentInformationFields.Brand,
            transaction_1.TransactionShipmentInformationFields.Numbering,
            transaction_1.TransactionShipmentInformationFields.GrossWeight,
            transaction_1.TransactionShipmentInformationFields.NetWeight
        ];
        (0, formUtilsLib_1.positionFieldsInOrder)(form, SHIPPING_INFORMATION_HIDDEN_FIELD, shippingInfoFieldIds);
    };
    exports.createShippingFieldGroups = createShippingFieldGroups;
    /**
     * Creates the shipping fields groups when the E-Document Category is of type 'Goods' and hides the custom shipping fields otherwise
     *
     *  @param {beforeLoadContext} context the context to be manipulated
     */
    var setupShippingFields = function (context) {
        if ((0, centerLib_1.isUnsupportedRole)()) {
            (0, exports.createShippingFieldGroups)(context.form);
            return;
        }
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(context.newRecord);
        if (eDocumentCategoryId) {
            var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
            if (isServicesCategory) {
                var fieldIds = [
                    transaction_1.TransactionCarrierInformationFields.ShippingVendor,
                    transaction_1.TransactionCarrierInformationFields.Name,
                    transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
                    transaction_1.TransactionCarrierInformationFields.ANTTCode,
                    transaction_1.TransactionCarrierInformationFields.LicensePlate,
                    transaction_1.TransactionCarrierInformationFields.LicensePlateState,
                    transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                    transaction_1.TransactionCarrierInformationFields.Address,
                    transaction_1.TransactionCarrierInformationFields.City,
                    transaction_1.TransactionCarrierInformationFields.State,
                    transaction_1.TransactionCarrierInformationFields.StateTaxRegistration,
                    transaction_1.TransactionShipmentInformationFields.Quantity,
                    transaction_1.TransactionShipmentInformationFields.Species,
                    transaction_1.TransactionShipmentInformationFields.Brand,
                    transaction_1.TransactionShipmentInformationFields.Numbering,
                    transaction_1.TransactionShipmentInformationFields.GrossWeight,
                    transaction_1.TransactionShipmentInformationFields.NetWeight
                ];
                (0, formUtilsLib_1.hideFieldsIfExist)(context.form, fieldIds);
            }
            else {
                (0, exports.createShippingFieldGroups)(context.form);
            }
        }
    };
    exports.setupShippingFields = setupShippingFields;
    /**
     * Sets the custom shipping fields as blank when the E-Document Category is of type 'Service'
     *
     *  @param {Record} record the form to be manipulated
     */
    var clearShippingFieldsWhenServiceCategory = function (record) {
        var eDocumentCategoryId = (0, eDocumentFormLib_1.getEDocumentCategoryValue)(record);
        if (eDocumentCategoryId) {
            var isServicesCategory = (0, eDocumentCategoryEntity_1.isEDocumentCategoryService)(eDocumentCategoryId);
            if (isServicesCategory) {
                var fieldIds = [
                    transaction_1.TransactionCarrierInformationFields.ShippingVendor,
                    transaction_1.TransactionCarrierInformationFields.Name,
                    transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
                    transaction_1.TransactionCarrierInformationFields.ANTTCode,
                    transaction_1.TransactionCarrierInformationFields.LicensePlate,
                    transaction_1.TransactionCarrierInformationFields.LicensePlateState,
                    transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                    transaction_1.TransactionCarrierInformationFields.Address,
                    transaction_1.TransactionCarrierInformationFields.City,
                    transaction_1.TransactionCarrierInformationFields.State,
                    transaction_1.TransactionCarrierInformationFields.StateTaxRegistration,
                    transaction_1.TransactionShipmentInformationFields.Quantity,
                    transaction_1.TransactionShipmentInformationFields.Species,
                    transaction_1.TransactionShipmentInformationFields.Brand,
                    transaction_1.TransactionShipmentInformationFields.Numbering,
                    transaction_1.TransactionShipmentInformationFields.GrossWeight,
                    transaction_1.TransactionShipmentInformationFields.NetWeight
                ];
                (0, fieldUtilsLib_1.setFieldsBlank)(record, fieldIds);
            }
        }
    };
    exports.clearShippingFieldsWhenServiceCategory = clearShippingFieldsWhenServiceCategory;
    var fillInVendorCarrierInformationWhenEmpty = function (context) {
        if (context.type === context.UserEventType.CREATE || context.type === context.UserEventType.EDIT) {
            var shippingVendorId = context.newRecord.getValue(transaction_1.TransactionCarrierInformationFields.ShippingVendor);
            var shippingVendorName = context.newRecord.getValue(transaction_1.TransactionCarrierInformationFields.Name);
            if (shippingVendorId && !shippingVendorName) {
                (0, carrierShippingFormClientLib_1.fillInVendorCarrierInformation)(shippingVendorId, context.newRecord);
            }
        }
    };
    exports.fillInVendorCarrierInformationWhenEmpty = fillInVendorCarrierInformationWhenEmpty;
});
