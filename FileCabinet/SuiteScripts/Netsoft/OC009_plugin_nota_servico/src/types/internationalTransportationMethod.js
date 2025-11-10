/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.InternationalTransportationMethodValues = exports.InternationalTransportationMethodFields = exports.InternationalTransportationMethodListId = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.InternationalTransportationMethodListId = "customlist_brl_transp_method";
    var InternationalTransportationMethodFields;
    (function (InternationalTransportationMethodFields) {
        InternationalTransportationMethodFields["Id"] = "id";
        InternationalTransportationMethodFields["Name"] = "name";
        InternationalTransportationMethodFields["ScriptId"] = "scriptid";
    })(InternationalTransportationMethodFields = exports.InternationalTransportationMethodFields || (exports.InternationalTransportationMethodFields = {}));
    var InternationalTransportationMethodValues;
    (function (InternationalTransportationMethodValues) {
        InternationalTransportationMethodValues["Maritime"] = "TRANSP_METHOD_MARITIME";
        InternationalTransportationMethodValues["River"] = "TRANSP_METHOD_RIVER";
        InternationalTransportationMethodValues["Lake"] = "TRANSP_METHOD_LAKE";
        InternationalTransportationMethodValues["Air"] = "TRANSP_METHOD_AIR";
        InternationalTransportationMethodValues["Postal"] = "TRANSP_METHOD_POSTAL";
        InternationalTransportationMethodValues["Rail"] = "TRANSP_METHOD_RAIL";
        InternationalTransportationMethodValues["Road"] = "TRANSP_METHOD_ROAD";
        InternationalTransportationMethodValues["Conduct"] = "TRANSP_METHOD_CONDUCT";
        InternationalTransportationMethodValues["Own"] = "TRANSP_METHOD_OWN";
        InternationalTransportationMethodValues["Ficta"] = "TRANSP_METHOD_FICTA";
        InternationalTransportationMethodValues["Courier"] = "TRANSP_METHOD_COURIER";
        InternationalTransportationMethodValues["Handcarry"] = "TRANSP_METHOD_HANDCARRY";
        InternationalTransportationMethodValues["Tow"] = "TRANSP_METHOD_TOW";
    })(InternationalTransportationMethodValues = exports.InternationalTransportationMethodValues || (exports.InternationalTransportationMethodValues = {}));
});
