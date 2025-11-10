/**
 * @copyright © 2023, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "./transactionClientLib", "../entity/vendorEntity", "./fieldUtilsLib", "../enum/shippingServiceEnum", "../types/transaction"], function (require, exports, transactionClientLib_1, vendorEntity_1, fieldUtilsLib_1, shippingServiceEnum_1, transaction_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.clearShippingFields = exports.disableFilledInVendorCarrierInformation = exports.fillInVendorCarrierInformation = exports.shippingVendorFieldChanged = void 0;
    var shippingVendorFieldChanged = function (context) {
        if (context.fieldId === transaction_1.TransactionCarrierInformationFields.ShippingVendor) {
            var vendorId = context.currentRecord.getValue(transaction_1.TransactionCarrierInformationFields.ShippingVendor);
            var isDisabled = false;
            var shippingVendorFields = [
                transaction_1.TransactionCarrierInformationFields.Name,
                transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
                transaction_1.TransactionCarrierInformationFields.Address,
                transaction_1.TransactionCarrierInformationFields.State,
                transaction_1.TransactionCarrierInformationFields.City,
                transaction_1.TransactionCarrierInformationFields.StateTaxRegistration
            ];
            if (vendorId) {
                (0, exports.fillInVendorCarrierInformation)(vendorId, context.currentRecord);
                isDisabled = true;
            }
            else {
                (0, fieldUtilsLib_1.setFieldsBlank)(context.currentRecord, shippingVendorFields);
            }
            (0, transactionClientLib_1.updateFieldsDisabledProperty)(context.currentRecord, shippingVendorFields, isDisabled);
        }
    };
    exports.shippingVendorFieldChanged = shippingVendorFieldChanged;
    var fillInVendorCarrierInformation = function (vendorId, currentRecord) {
        var vendorCarrierInformation = (0, vendorEntity_1.getVendorCarrierInformationByVendorId)(vendorId);
        if (vendorCarrierInformation === null)
            return;
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.Name, vendorCarrierInformation.name);
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration, vendorCarrierInformation.federalTaxRegistration);
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.Address, vendorCarrierInformation.address);
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.State, vendorCarrierInformation.state);
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.City, vendorCarrierInformation.cityBrl);
        currentRecord.setValue(transaction_1.TransactionCarrierInformationFields.StateTaxRegistration, vendorCarrierInformation.stateTaxRegistration);
    };
    exports.fillInVendorCarrierInformation = fillInVendorCarrierInformation;
    var disableFilledInVendorCarrierInformation = function (currentRecord) {
        if (!currentRecord.getValue(transaction_1.TransactionCarrierInformationFields.ShippingVendor))
            return;
        var shippingVendorFields = [
            transaction_1.TransactionCarrierInformationFields.Name,
            transaction_1.TransactionCarrierInformationFields.FederalTaxRegistration,
            transaction_1.TransactionCarrierInformationFields.Address,
            transaction_1.TransactionCarrierInformationFields.State,
            transaction_1.TransactionCarrierInformationFields.City,
            transaction_1.TransactionCarrierInformationFields.StateTaxRegistration
        ];
        (0, transactionClientLib_1.updateFieldsDisabledProperty)(currentRecord, shippingVendorFields, true);
    };
    exports.disableFilledInVendorCarrierInformation = disableFilledInVendorCarrierInformation;
    var clearShippingFields = function (record) {
        var fieldIds = [
            transaction_1.TransactionCarrierInformationFields.Name,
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
        record.setValue({
            fieldId: transaction_1.TransactionCarrierInformationFields.ShippingVendor,
            value: "",
            ignoreFieldChange: true
        });
        record.setValue({
            fieldId: transaction_1.TransactionCarrierInformationFields.ShippingServiceType,
            value: (0, shippingServiceEnum_1.getShippingServiceTypeIdByScriptId)(shippingServiceEnum_1.ShippingServiceTypeEnum.SemOcorrenciaTransporte),
            ignoreFieldChange: true
        });
        (0, fieldUtilsLib_1.setFieldsBlank)(record, fieldIds);
    };
    exports.clearShippingFields = clearShippingFields;
});
