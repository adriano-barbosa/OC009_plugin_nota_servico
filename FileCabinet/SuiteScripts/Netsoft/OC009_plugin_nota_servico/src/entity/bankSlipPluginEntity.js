/**
 * Copyright (c) 2022, Oracle NetSuite and/or its affiliates. All rights reserved.
 *
 * @NApiVersion 2.1
 * @NModuleScope Public
 */
define(["require", "exports", "../dao/pluginDAO"], function (require, exports, pluginDAO_1) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BankSlipPluginImplementation = exports.BANK_SLIP_PLUGIN_TYPE = void 0;
    // Stryker disable next-line all: Disabled due to bug in ignoreStatic (https://github.com/stryker-mutator/stryker-js/issues/3774)
    exports.BANK_SLIP_PLUGIN_TYPE = "customscript_brl_pl_type_bank_slip";
    var BankSlipPluginImplementation = /** @class */ (function () {
        function BankSlipPluginImplementation(pluginImplId) {
            this.pluginImpl = (0, pluginDAO_1.getPluginImplementationWithoutPluginType)(pluginImplId);
        }
        BankSlipPluginImplementation.prototype.generateBarcode = function (generateBarcodeContext) {
            return this.pluginImpl.generateBarcode(generateBarcodeContext);
        };
        BankSlipPluginImplementation.prototype.generateNumericIdentification = function (generateBarcodeContext) {
            return this.pluginImpl.generateNumericIdentification(generateBarcodeContext);
        };
        BankSlipPluginImplementation.prototype.generateNossoNumero = function (baseCnabPluginContext) {
            return this.pluginImpl.generateNossoNumero(baseCnabPluginContext);
        };
        BankSlipPluginImplementation.prototype.generateBeneficiaryCode = function (bankingInformation) {
            return this.pluginImpl.generateBeneficiaryCode(bankingInformation);
        };
        return BankSlipPluginImplementation;
    }());
    exports.BankSlipPluginImplementation = BankSlipPluginImplementation;
});
