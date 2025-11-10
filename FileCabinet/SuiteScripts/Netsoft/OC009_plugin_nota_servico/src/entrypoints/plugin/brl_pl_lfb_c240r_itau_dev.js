/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "../../classes/cnab/return/Cnab240ReturnPluginTemplate"], function (require, exports, tslib_1, Cnab240ReturnPluginTemplate_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.afterImport = exports.processImportRowFailure = exports.processImportRow = exports.beforeImportFailure = exports.beforeImport = exports.Cnab240ReturnPluginItau = void 0;
    var Cnab240ReturnPluginItau = /** @class */ (function (_super) {
        tslib_1.__extends(Cnab240ReturnPluginItau, _super);
        function Cnab240ReturnPluginItau() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Cnab240ReturnPluginItau.prototype.getBankExternalId = function () {
            return "60701190";
        };
        return Cnab240ReturnPluginItau;
    }(Cnab240ReturnPluginTemplate_1.Cnab240ReturnPluginTemplate));
    exports.Cnab240ReturnPluginItau = Cnab240ReturnPluginItau;
    function beforeImport(importFileRows) {
        new Cnab240ReturnPluginItau().beforeImport(importFileRows);
    }
    exports.beforeImport = beforeImport;
    function beforeImportFailure(context) {
        new Cnab240ReturnPluginItau().beforeImportFailure(context);
    }
    exports.beforeImportFailure = beforeImportFailure;
    function processImportRow(parsedRow, importFileRow) {
        new Cnab240ReturnPluginItau().processImportRow(parsedRow, importFileRow);
    }
    exports.processImportRow = processImportRow;
    function processImportRowFailure(importFileRow, errorMessage) {
        new Cnab240ReturnPluginItau().processImportRowFailure(importFileRow, errorMessage);
    }
    exports.processImportRowFailure = processImportRowFailure;
    function afterImport(requestId) {
        new Cnab240ReturnPluginItau().afterImport(requestId);
    }
    exports.afterImport = afterImport;
});
