/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 *
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UnitsOfMeasureFields = exports.UnitsOfMeasureTable = void 0;
    exports.UnitsOfMeasureTable = "unitstypeuom";
    var UnitsOfMeasureFields;
    (function (UnitsOfMeasureFields) {
        UnitsOfMeasureFields["InternalId"] = "internalId";
        UnitsOfMeasureFields["BaseUnit"] = "baseunit";
        UnitsOfMeasureFields["UnitName"] = "unitname";
        UnitsOfMeasureFields["PluralName"] = "pluralname";
        UnitsOfMeasureFields["Abbreviation"] = "abbreviation";
        UnitsOfMeasureFields["PluralAbbreviation"] = "pluralabbreviation";
        UnitsOfMeasureFields["ConversionRate"] = "conversionrate";
        UnitsOfMeasureFields["UnitsType"] = "unitstype";
    })(UnitsOfMeasureFields = exports.UnitsOfMeasureFields || (exports.UnitsOfMeasureFields = {}));
});
