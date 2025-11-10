/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "../../classes/cnab/return/Cnab240ReturnPluginTemplate"], function (require, exports, tslib_1, Cnab240ReturnPluginTemplate_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.afterImport = exports.processImportRowFailure = exports.processImportRow = exports.beforeImportFailure = exports.beforeImport = exports.Cnab240ReturnPluginSantander = void 0;
    var Cnab240ReturnPluginSantander = /** @class */ (function (_super) {
        tslib_1.__extends(Cnab240ReturnPluginSantander, _super);
        function Cnab240ReturnPluginSantander() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Cnab240ReturnPluginSantander.prototype.getBankExternalId = function () {
            return "90400888";
        };
        return Cnab240ReturnPluginSantander;
    }(Cnab240ReturnPluginTemplate_1.Cnab240ReturnPluginTemplate));
    exports.Cnab240ReturnPluginSantander = Cnab240ReturnPluginSantander;
    function beforeImport(importFileRows) {
        new Cnab240ReturnPluginSantander().beforeImport(importFileRows);
    }
    exports.beforeImport = beforeImport;
    function beforeImportFailure(context) {
        new Cnab240ReturnPluginSantander().beforeImportFailure(context);
    }
    exports.beforeImportFailure = beforeImportFailure;
    function processImportRow(parsedRow, importFileRow) {
        new Cnab240ReturnPluginSantander().processImportRow(parsedRow, importFileRow);
    }
    exports.processImportRow = processImportRow;
    function processImportRowFailure(importFileRow, errorMessage) {
        new Cnab240ReturnPluginSantander().processImportRowFailure(importFileRow, errorMessage);
    }
    exports.processImportRowFailure = processImportRowFailure;
    function afterImport(requestId) {
        new Cnab240ReturnPluginSantander().afterImport(requestId);
    }
    exports.afterImport = afterImport;
});
