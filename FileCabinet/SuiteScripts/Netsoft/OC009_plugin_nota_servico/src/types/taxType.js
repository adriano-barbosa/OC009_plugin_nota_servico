/**
 * @copyright © 2024, Oracle and/or its affiliates. All rights reserved.
 *
 * @NModuleScope Public
 */
define(["require", "exports"], function (require, exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TaxTypeFields = exports.TaxTypeTable = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.TaxTypeTable = "taxtype";
    var TaxTypeFields;
    (function (TaxTypeFields) {
        TaxTypeFields["Id"] = "id";
        TaxTypeFields["InternalId"] = "internalid";
        TaxTypeFields["Name"] = "name";
        TaxTypeFields["isWithHolding"] = "doesnotaddtototal";
        TaxTypeFields["isInactive"] = "isinactive";
        TaxTypeFields["Country"] = "country";
        TaxTypeFields["SplitTaxAmount"] = "custrecord_brl_taxtp_f_split_tax_amounts";
        TaxTypeFields["TaxInNetAmount"] = "taxinnetamount";
    })(TaxTypeFields = exports.TaxTypeFields || (exports.TaxTypeFields = {}));
});
