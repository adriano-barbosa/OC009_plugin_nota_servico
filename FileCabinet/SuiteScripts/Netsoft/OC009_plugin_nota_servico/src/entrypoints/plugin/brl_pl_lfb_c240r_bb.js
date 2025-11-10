/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 * @NScriptType plugintypeimpl
 */
define(["require", "exports", "../lib/external/tslib", "../../classes/cnab/return/Cnab240ReturnPluginTemplate"], function (require, exports, tslib_1, Cnab240ReturnPluginTemplate_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.afterImport = exports.processImportRowFailure = exports.processImportRow = exports.beforeImportFailure = exports.beforeImport = exports.Cnab240ReturnPluginBB = void 0;
    var Cnab240ReturnPluginBB = /** @class */ (function (_super) {
        tslib_1.__extends(Cnab240ReturnPluginBB, _super);
        function Cnab240ReturnPluginBB() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Cnab240ReturnPluginBB.prototype.getBankExternalId = function () {
            return "0";
        };
        return Cnab240ReturnPluginBB;
    }(Cnab240ReturnPluginTemplate_1.Cnab240ReturnPluginTemplate));
    exports.Cnab240ReturnPluginBB = Cnab240ReturnPluginBB;
    function beforeImport(importFileRows) {
        new Cnab240ReturnPluginBB().beforeImport(importFileRows);
    }
    exports.beforeImport = beforeImport;
    function beforeImportFailure(context) {
        new Cnab240ReturnPluginBB().beforeImportFailure(context);
    }
    exports.beforeImportFailure = beforeImportFailure;
    function processImportRow(parsedRow, importFileRow) {
        new Cnab240ReturnPluginBB().processImportRow(parsedRow, importFileRow);
    }
    exports.processImportRow = processImportRow;
    function processImportRowFailure(importFileRow, errorMessage) {
        new Cnab240ReturnPluginBB().processImportRowFailure(importFileRow, errorMessage);
    }
    exports.processImportRowFailure = processImportRowFailure;
    function afterImport(requestId) {
        new Cnab240ReturnPluginBB().afterImport(requestId);
    }
    exports.afterImport = afterImport;
});
