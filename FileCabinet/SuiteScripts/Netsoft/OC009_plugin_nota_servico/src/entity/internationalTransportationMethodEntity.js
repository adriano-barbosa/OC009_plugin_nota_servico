/**
 * @copyright © 2022, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/internationalTransportationMethodDAO"], function (require, exports, internationalTransportationMethodDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getInternationalTransportationMethodScriptId = void 0;
    var getInternationalTransportationMethodScriptId = function (transportationMethodId) {
        return (0, internationalTransportationMethodDAO_1.queryInternationalTransportationMethodScriptId)(transportationMethodId);
    };
    exports.getInternationalTransportationMethodScriptId = getInternationalTransportationMethodScriptId;
});
