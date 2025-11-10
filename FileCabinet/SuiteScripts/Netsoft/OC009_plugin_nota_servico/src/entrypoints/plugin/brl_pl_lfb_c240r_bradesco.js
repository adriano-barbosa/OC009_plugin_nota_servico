/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "../../classes/cnab/return/Cnab240ReturnPluginTemplate"], function (require, exports, tslib_1, Cnab240ReturnPluginTemplate_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.afterImport = exports.processImportRowFailure = exports.processImportRow = exports.beforeImportFailure = exports.beforeImport = exports.Cnab240ReturnPluginBradesco = void 0;
    var Cnab240ReturnPluginBradesco = /** @class */ (function (_super) {
        tslib_1.__extends(Cnab240ReturnPluginBradesco, _super);
        function Cnab240ReturnPluginBradesco() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Cnab240ReturnPluginBradesco.prototype.getBankExternalId = function () {
            return "60746948";
        };
        return Cnab240ReturnPluginBradesco;
    }(Cnab240ReturnPluginTemplate_1.Cnab240ReturnPluginTemplate));
    exports.Cnab240ReturnPluginBradesco = Cnab240ReturnPluginBradesco;
    function beforeImport(importFileRows) {
        new Cnab240ReturnPluginBradesco().beforeImport(importFileRows);
    }
    exports.beforeImport = beforeImport;
    function beforeImportFailure(context) {
        new Cnab240ReturnPluginBradesco().beforeImportFailure(context);
    }
    exports.beforeImportFailure = beforeImportFailure;
    function processImportRow(parsedRow, importFileRow) {
        new Cnab240ReturnPluginBradesco().processImportRow(parsedRow, importFileRow);
    }
    exports.processImportRow = processImportRow;
    function processImportRowFailure(importFileRow, errorMessage) {
        new Cnab240ReturnPluginBradesco().processImportRowFailure(importFileRow, errorMessage);
    }
    exports.processImportRowFailure = processImportRowFailure;
    function afterImport(requestId) {
        new Cnab240ReturnPluginBradesco().afterImport(requestId);
    }
    exports.afterImport = afterImport;
});
