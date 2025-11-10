/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType ClientScript
 */
define(["require", "exports", "../../types/address", "../../types/city"], function (require, exports, address_1, city_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.fieldChanged = exports.saveRecord = void 0;
    function saveRecord(context) {
        var _a = context.currentRecord.getText({ fieldId: address_1.AddressFields.CityBRL }).split(city_1.CITY_STATE_SEPARATOR), cityName = _a[0], state = _a[1];
        if (cityName) {
            context.currentRecord.setText({ fieldId: address_1.AddressFields.City, text: cityName.trim() });
        }
        if (state) {
            context.currentRecord.setText({ fieldId: address_1.AddressFields.StateFormField, text: state.trim() });
        }
        return true;
    }
    exports.saveRecord = saveRecord;
    function fieldChanged(context) {
        if (context.fieldId === address_1.AddressFields.CityBRL) {
            setStateFieldValue(context);
        }
    }
    exports.fieldChanged = fieldChanged;
    function setStateFieldValue(context) {
        var state = context.currentRecord.getText({ fieldId: address_1.AddressFields.CityBRL }).split(city_1.CITY_STATE_SEPARATOR)[1];
        if (state) {
            context.currentRecord.setText({ fieldId: address_1.AddressFields.StateFormField, text: state.trim() });
        }
    }
});
